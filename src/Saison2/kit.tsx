import React from "react";
import { AbsoluteFill, Audio, Easing, Img, interpolate, Sequence, spring } from "remotion";
import { C, EndCard, fadeUp, img, IO, MaskLine, Note, PatternBg, PlumBg, RealLogo, SANS, SERIF, tw, useFmt } from "../Series/common";
import { useT } from "../LoveInfinity/helpers";
import plan from "./plan.json";

export { C, fadeUp, img, IO, MaskLine, Note, SANS, SERIF, tw, useFmt };

export const OVERLAP = plan.overlap;
export const FPS = 60;
export const planOf = (id: string) => {
  const e = plan.episodes.find((x) => x.id === id);
  if (!e) throw new Error(id);
  return e;
};
export const durationOf = (id: string) => Math.round(planOf(id).beats.reduce((a, b) => a + b, 0) * FPS);

/* ---------- Fonds ---------- */
export type BgKind = "plum" | "cream" | { pattern: string; light?: boolean };
const DARK_VEIL = "linear-gradient(180deg, rgba(42,13,30,0.80) 0%, rgba(42,13,30,0.90) 100%)";
const LIGHT_VEIL = "linear-gradient(180deg, rgba(251,246,238,0.88) 0%, rgba(251,246,238,0.93) 100%)";
export const isDark = (bg: BgKind) => bg === "plum" || (typeof bg === "object" && !bg.light);

export const Bg: React.FC<{ kind: BgKind; t: number }> = ({ kind, t }) => {
  if (kind === "plum") return <PlumBg />;
  if (kind === "cream")
    return (
      <AbsoluteFill
        style={{
          background: `radial-gradient(circle at 80% 10%, rgba(247,176,66,0.22) 0%, transparent 45%), radial-gradient(circle at 10% 95%, rgba(232,135,58,0.16) 0%, transparent 45%), ${C.cream}`,
        }}
      />
    );
  return (
    <PatternBg src={`series/${kind.pattern}.jpg`} veil={kind.light ? LIGHT_VEIL : DARK_VEIL} tile={420} drift={-t * 14} />
  );
};

/* ---------- Habillage de série : signature + étiquette + barre d'épisode ---------- */
export const Chrome: React.FC<{ label: string; beats: number[]; dark: boolean[] }> = ({ label, beats, dark }) => {
  const t = useT();
  const { v, W } = useFmt();
  const content = beats.length - 1; // la carte de fin n'a pas de segment
  let acc = 0;
  const starts = beats.map((d) => ((acc += d), acc - d));
  const idx = Math.max(0, starts.findIndex((s, i) => t >= s && t < s + beats[i]));
  if (idx >= content) return null;
  const onDark = dark[idx];
  const ink = onDark ? C.cream : C.plum;
  const top = v(170, 44);
  const pad = v(70, 56);
  const o = tw(t, 0.1, 0.5, 0, 1);
  return (
    <>
      <div style={{ position: "absolute", left: pad, right: pad, top, display: "flex", gap: 8, opacity: o }}>
        {Array.from({ length: content }).map((_, i) => {
          const p = i < idx ? 1 : i > idx ? 0 : Math.min(1, (t - starts[i]) / beats[i]);
          return (
            <div key={i} style={{ flex: 1, height: 6, borderRadius: 6, background: onDark ? "rgba(251,246,238,0.22)" : "rgba(74,18,56,0.15)" }}>
              <div style={{ width: `${p * 100}%`, height: "100%", borderRadius: 6, background: C.gold }} />
            </div>
          );
        })}
      </div>
      <div
        style={{
          position: "absolute",
          left: pad,
          right: pad,
          top: top + 26,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          opacity: o,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
          <Img src={img(onDark ? "li/mark-blanc.png" : "li/mark.png")} style={{ width: v(58, 50), height: v(51, 44) }} />
          <div style={{ fontFamily: SANS, fontWeight: 800, fontSize: v(32, 28), color: ink, letterSpacing: "-0.02em" }}>loveinfinity</div>
        </div>
        <div
          style={{
            fontFamily: SANS,
            fontWeight: 800,
            fontSize: v(22, 19),
            letterSpacing: "0.22em",
            textTransform: "uppercase",
            color: onDark ? C.night : C.cream,
            background: onDark ? C.gold : C.plum,
            padding: "10px 18px 10px 22px",
            borderRadius: 40,
            maxWidth: W * 0.5,
          }}
        >
          {label}
        </div>
      </div>
    </>
  );
};

/* ---------- Épisode : enchaîne les plans avec un volet diagonal ---------- */
export type Beat = { bg: BgKind; node: (t: number) => React.ReactNode; note?: string };

const Wipe: React.FC<{ first: boolean; children: React.ReactNode }> = ({ first, children }) => {
  const t = useT();
  if (first) return <AbsoluteFill>{children}</AbsoluteFill>;
  const p = tw(t, 0, OVERLAP + 0.05, 0, 1, IO);
  // volet diagonal : polygone qui balaie de la gauche vers la droite
  const x = p * 140;
  return (
    <AbsoluteFill style={{ clipPath: p >= 1 ? undefined : `polygon(0 0, ${x}% 0, ${x - 40}% 100%, 0 100%)` }}>
      {children}
    </AbsoluteFill>
  );
};

const BeatView: React.FC<{ beat: Beat }> = ({ beat }) => {
  const t = useT();
  const dark = isDark(beat.bg);
  return (
    <AbsoluteFill>
      <Bg kind={beat.bg} t={t} />
      {beat.node(t)}
      {beat.note && <Note text={beat.note} color={dark ? C.cream : C.ink} opacity={0.6} />}
    </AbsoluteFill>
  );
};

export const Episode: React.FC<{
  id: string;
  label: string;
  beats: Beat[];
  end: { lines: string[] };
}> = ({ id, label, beats, end }) => {
  const p = planOf(id);
  if (p.beats.length !== beats.length + 1) throw new Error(`${id}: ${p.beats.length} durées pour ${beats.length + 1} plans`);
  let acc = 0;
  const starts = p.beats.map((d) => ((acc += d), acc - d));
  const total = acc;
  const endStart = starts[starts.length - 1];
  return (
    <AbsoluteFill style={{ background: C.night }}>
      {beats.map((b, i) => (
        <Sequence key={i} from={Math.round(starts[i] * FPS)} durationInFrames={Math.round((p.beats[i] + OVERLAP + 0.1) * FPS)}>
          <Wipe first={i === 0}>
            <BeatView beat={b} />
          </Wipe>
        </Sequence>
      ))}
      <Sequence from={Math.round(endStart * FPS)}>
        <EndScene lines={end.lines} />
      </Sequence>
      <Chrome label={label} beats={p.beats} dark={beats.map((b) => isDark(b.bg))} />
      <Audio src={img(`saison2/music-${id}.wav`)} endAt={Math.round(total * FPS)} />
    </AbsoluteFill>
  );
};

const EndScene: React.FC<{ lines: string[] }> = ({ lines }) => {
  const t = useT();
  return <EndCard t={t} kicker="Des gens vrais. Des intentions claires." lines={lines} pressAt={2.6} />;
};

/* ---------- Typographie : énoncé en grandes lignes ---------- */
export type Line = string | { text: string; gold?: boolean; strike?: boolean; small?: boolean; color?: string };

export const Statement: React.FC<{
  t: number;
  dark: boolean;
  kicker?: string;
  lines: Line[];
  size?: number;
  sizeSq?: number;
  step?: number;
  at?: number;
  sub?: string;
  align?: "left" | "center";
}> = ({ t, dark, kicker, lines, size = 96, sizeSq, step = 0.28, at = 0.35, sub, align = "left" }) => {
  const { v } = useFmt();
  const fs = v(size, sizeSq ?? Math.round(size * 0.8));
  const ink = dark ? C.cream : C.plum;
  return (
    <AbsoluteFill
      style={{
        padding: v("0 90px", "0 90px"),
        justifyContent: "center",
        alignItems: align === "center" ? "center" : "flex-start",
        textAlign: align,
        paddingTop: v(60, 60),
      }}
    >
      {kicker && (
        <div
          style={{
            ...fadeUp(t, at - 0.2, 0.5, 14),
            fontFamily: SANS,
            fontWeight: 800,
            fontSize: v(34, 28),
            letterSpacing: "0.18em",
            textTransform: "uppercase",
            color: dark ? C.gold : C.orange,
            marginBottom: v(28, 18),
          }}
        >
          {kicker}
        </div>
      )}
      {lines.map((ln, i) => {
        const L = typeof ln === "string" ? { text: ln } : ln;
        const a = at + i * step;
        const strike = L.strike ? tw(t, a + 0.55, 0.4, 0, 1) : 0;
        return (
          <MaskLine key={i} t={t} at={a}>
            <div
              style={{
                position: "relative",
                display: "inline-block",
                fontFamily: SERIF, fontVariantNumeric: "lining-nums",
                fontWeight: 700,
                fontSize: L.small ? fs * 0.62 : fs,
                lineHeight: 1.14,
                color: L.color ?? (L.gold ? (dark ? C.gold : C.orange) : ink),
                opacity: L.strike ? 1 - strike * 0.45 : 1,
              }}
            >
              {L.text}
              {L.strike && (
                <div
                  style={{
                    position: "absolute",
                    left: -6,
                    top: "54%",
                    height: Math.max(6, fs * 0.09),
                    width: `calc(${strike * 100}% + 12px)`,
                    background: C.orange,
                    borderRadius: 6,
                    transform: "rotate(-2deg)",
                  }}
                />
              )}
            </div>
          </MaskLine>
        );
      })}
      {sub && (
        <div
          style={{
            ...fadeUp(t, at + lines.length * step + 0.25, 0.6, 16),
            fontFamily: SANS,
            fontWeight: 700,
            fontSize: v(38, 30),
            lineHeight: 1.35,
            color: dark ? "rgba(251,246,238,0.85)" : C.ink,
            marginTop: v(34, 20),
            maxWidth: 880,
          }}
        >
          {sub}
        </div>
      )}
    </AbsoluteFill>
  );
};

/* ---------- Élément numéroté (liste) ---------- */
export const NumberItem: React.FC<{
  t: number;
  dark: boolean;
  n: number;
  total: number;
  title: string;
  sub: string;
  tag?: string;
}> = ({ t, dark, n, total, title, sub, tag }) => {
  const { v, fps } = useFmt();
  const pop = spring({ frame: (t - 0.15) * fps, fps, config: { damping: 13, mass: 0.7 } });
  const ink = dark ? C.cream : C.plum;
  return (
    <AbsoluteFill style={{ padding: "0 90px", justifyContent: "center", paddingTop: v(40, 70) }}>
      <div style={{ display: "flex", alignItems: "baseline", gap: 18, marginBottom: v(10, 0) }}>
        <div
          style={{
            fontFamily: SERIF, fontVariantNumeric: "lining-nums",
            fontWeight: 700,
            fontSize: v(300, 190),
            lineHeight: 1.0,
            color: "transparent",
            WebkitTextStroke: `${v(5, 4)}px ${dark ? C.gold : C.orange}`,
            transform: `scale(${0.6 + 0.4 * pop})`,
            transformOrigin: "left bottom",
            opacity: Math.min(1, pop * 1.4),
          }}
        >
          {String(n).padStart(2, "0")}
        </div>
        <div style={{ ...fadeUp(t, 0.35, 0.5, 10), fontFamily: SANS, fontWeight: 800, fontSize: v(34, 28), color: dark ? "rgba(251,246,238,0.55)" : "rgba(74,18,56,0.45)" }}>
          / {String(total).padStart(2, "0")}
        </div>
      </div>
      {tag && (
        <div
          style={{
            ...fadeUp(t, 0.3, 0.5, 10),
            alignSelf: "flex-start",
            fontFamily: SANS,
            fontWeight: 800,
            fontSize: v(26, 22),
            letterSpacing: "0.14em",
            textTransform: "uppercase",
            color: C.night,
            background: C.gold,
            borderRadius: 30,
            padding: "8px 18px",
            marginBottom: v(26, 16),
          }}
        >
          {tag}
        </div>
      )}
      <MaskLine t={t} at={0.4}>
        <div style={{ fontFamily: SERIF, fontVariantNumeric: "lining-nums", fontWeight: 700, fontSize: v(84, 66), lineHeight: 1.12, color: ink }}>{title}</div>
      </MaskLine>
      <div
        style={{
          ...fadeUp(t, 0.85, 0.6, 16),
          marginTop: v(30, 18),
          fontFamily: SANS,
          fontWeight: 700,
          fontSize: v(42, 34),
          lineHeight: 1.35,
          color: dark ? "rgba(251,246,238,0.85)" : C.ink,
          maxWidth: 880,
        }}
      >
        {sub}
      </div>
      <div
        style={{
          marginTop: v(40, 24),
          height: 6,
          borderRadius: 6,
          width: tw(t, 0.9, 0.9, 0, v(260, 200)),
          background: dark ? C.gold : C.orange,
        }}
      />
    </AbsoluteFill>
  );
};

/* ---------- Carte green flag / red flag ---------- */
const FlagIcon: React.FC<{ color: string; size: number }> = ({ color, size }) => (
  <svg width={size} height={size} viewBox="0 0 24 24">
    <path d="M5 21V4" stroke={color} strokeWidth={2.4} strokeLinecap="round" />
    <path d="M5 4h11l-2 4 2 4H5" fill={color} />
  </svg>
);

export const FlagCard: React.FC<{ t: number; text: string; green: boolean; n: number; reveal?: number }> = ({
  t,
  text,
  green,
  n,
  reveal = 1.55,
}) => {
  const { v, fps } = useFmt();
  const r = t > reveal ? spring({ frame: (t - reveal) * fps, fps, config: { damping: 11, mass: 0.6 } }) : 0;
  const col = green ? "#2F9E5F" : "#D9412E";
  const wait = tw(t, 0.35, reveal - 0.35, 1, 0, Easing.linear);
  return (
    <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", padding: "0 80px", paddingTop: v(40, 70) }}>
      <div
        style={{
          ...fadeUp(t, 0.1, 0.5, 30),
          position: "relative",
          width: "100%",
          background: C.cream,
          borderRadius: 40,
          padding: v("70px 64px 64px", "46px 52px 46px"),
          boxShadow: `0 30px 80px rgba(0,0,0,0.35), 0 0 0 ${8 * r}px ${col}`,
          transform: `${fadeUp(t, 0.1, 0.5, 30).transform} rotate(${(n % 2 ? -1 : 1) * 1.2 * r}deg)`,
        }}
      >
        <div style={{ fontFamily: SANS, fontWeight: 800, fontSize: v(28, 24), letterSpacing: "0.16em", color: "rgba(74,18,56,0.5)", marginBottom: 18 }}>
          SITUATION {n}
        </div>
        <div style={{ fontFamily: SERIF, fontVariantNumeric: "lining-nums", fontWeight: 700, fontSize: v(66, 52), lineHeight: 1.18, color: C.plum }}>{text}</div>
        <div style={{ marginTop: v(40, 26), height: 10, borderRadius: 10, background: "rgba(74,18,56,0.1)", overflow: "hidden" }}>
          <div style={{ width: `${wait * 100}%`, height: "100%", background: C.orange, opacity: r > 0 ? 0 : 1 }} />
        </div>
        <div
          style={{
            position: "absolute",
            right: v(40, 30),
            top: v(-58, -48),
            display: "flex",
            alignItems: "center",
            gap: 12,
            background: col,
            color: "#fff",
            fontFamily: SANS,
            fontWeight: 800,
            fontSize: v(40, 34),
            padding: v("16px 28px", "12px 22px"),
            borderRadius: 60,
            transform: `scale(${r}) rotate(${-4 * r}deg)`,
            boxShadow: "0 14px 30px rgba(0,0,0,0.3)",
          }}
        >
          <FlagIcon color="#fff" size={v(40, 34)} />
          {green ? "GREEN FLAG" : "RED FLAG"}
        </div>
      </div>
      <div
        style={{
          marginTop: v(60, 34),
          fontFamily: SANS,
          fontWeight: 800,
          fontSize: v(36, 30),
          color: C.cream,
          opacity: r > 0 ? 0 : tw(t, 0.5, 0.4, 0, 0.85),
        }}
      >
        Green ou red&nbsp;? Décide vite…
      </div>
    </AbsoluteFill>
  );
};

/* ---------- Capture d'écran réelle ---------- */
export const Shot: React.FC<{
  t: number;
  dark: boolean;
  src: string;
  ratio: number; // largeur / hauteur
  wV: number;
  wS: number;
  kicker?: string;
  caption?: string;
  radius?: number;
}> = ({ t, dark, src, ratio, wV, wS, kicker, caption, radius = 34 }) => {
  const { v, fps } = useFmt();
  const s = spring({ frame: (t - 0.15) * fps, fps, config: { damping: 15, mass: 0.8 } });
  const w = v(wV, wS);
  return (
    <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", gap: v(46, 26), paddingTop: v(60, 90) }}>
      {kicker && (
        <div style={{ ...fadeUp(t, 0.1, 0.5, 12), fontFamily: SANS, fontWeight: 800, fontSize: v(34, 28), letterSpacing: "0.16em", textTransform: "uppercase", color: dark ? C.gold : C.orange }}>
          {kicker}
        </div>
      )}
      <Img
        src={img(src)}
        style={{
          width: w,
          height: w / ratio,
          borderRadius: radius,
          boxShadow: "0 40px 90px rgba(0,0,0,0.35)",
          transform: `scale(${0.85 + 0.15 * s}) translateY(${(1 - s) * 60}px)`,
          opacity: Math.min(1, s * 1.5),
        }}
      />
      {caption && (
        <MaskLine t={t} at={0.7}>
          <div style={{ fontFamily: SERIF, fontVariantNumeric: "lining-nums", fontWeight: 700, fontSize: v(62, 48), color: dark ? C.cream : C.plum, textAlign: "center", padding: "0 80px" }}>
            {caption}
          </div>
        </MaskLine>
      )}
    </AbsoluteFill>
  );
};

/* ---------- Logo battant au centre (ouverture / respiration) ---------- */
export const BeatingMark: React.FC<{ t: number; size: number }> = ({ t, size }) => <RealLogo width={size} t={t} beatFrom={0.2} />;

export const lerp = interpolate;
