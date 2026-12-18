/* Fonctionnalité : le Fil — 20 s, captures réelles de l'app (Aminata → Kofi). */
import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import { useT } from "../LoveInfinity/helpers";
import { C, EndCard, fadeUp, IO, MaskLine, Note, PhoneFil, SANS, SERIF, tw, useFmt } from "./common";

const FPS = 60;
export const FIL_DURATION = 20 * FPS;

type Step = { a: number; b: number; n?: number; kicker?: string; lines: string[]; sub?: string; subAt?: number };
const STEPS: Step[] = [
  { a: 0, b: 3, kicker: "Nouveau · Le Fil", lines: ["Ton quotidien,", "en photos", "et vidéos."] },
  { a: 3, b: 8, n: 1, lines: ["Publie une photo", "ou une vidéo,", "avec une légende."] },
  { a: 8, b: 13, n: 2, lines: ["Fais défiler :", "un membre", "par écran."], sub: "Un geste pour aimer, un autre pour écrire.", subAt: 1.5 },
  { a: 13, b: 16, n: 3, lines: ["Posts 7 jours,", "stories 24 h."], sub: "Seuls les profils vérifiés y apparaissent.", subAt: 0.6 },
];

const StepBlock: React.FC<{ s: Step; t: number; align: "center" | "left" }> = ({ s, t, align }) => {
  const { v } = useFmt();
  const l = t - s.a;
  const out = s.b < 16 ? tw(l, s.b - s.a - 0.3, 0.3, 0, 1, IO) : 0;
  if (l < 0 || l > s.b - s.a) return null;
  const fs = v(84, 62);
  return (
    <div style={{ position: "absolute", inset: 0, opacity: 1 - out, transform: `translateY(${-30 * out}px)`, textAlign: align, display: "flex", flexDirection: "column", alignItems: align === "center" ? "center" : "flex-start", justifyContent: "center" }}>
      {s.n !== undefined && (
        <div style={{ ...fadeUp(l, 0.05, 0.4, 10), width: v(76, 60), height: v(76, 60), borderRadius: "50%", background: C.orange, color: C.ink, fontFamily: SANS, fontWeight: 800, fontSize: v(42, 34), display: "flex", alignItems: "center", justifyContent: "center", marginBottom: v(26, 18) }}>
          {s.n}
        </div>
      )}
      {s.kicker && (
        <div style={{ ...fadeUp(l, 0.1, 0.5, 10), fontFamily: SANS, fontWeight: 800, fontSize: v(32, 26), color: C.ink, background: C.orange, borderRadius: 30, padding: "6px 22px", marginBottom: v(28, 18) }}>
          {s.kicker}
        </div>
      )}
      {s.lines.map((line, i) => (
        <MaskLine key={line} t={l} at={0.12 + i * 0.11}>
          <div style={{ fontFamily: SERIF, fontWeight: 700, fontSize: fs, lineHeight: 1.1, color: C.cream }}>{line}</div>
        </MaskLine>
      ))}
      {s.sub && (
        <div style={{ ...fadeUp(l, s.subAt ?? 0.6, 0.5, 14), fontFamily: SANS, fontWeight: 700, fontSize: v(38, 30), lineHeight: 1.35, color: C.gold, marginTop: v(24, 18), maxWidth: v(900, 540) }}>
          {s.sub}
        </div>
      )}
    </div>
  );
};

const Main: React.FC = () => {
  const t = useT();
  const { v, H } = useFmt();
  const phone = v({ x: 260, y: 610, w: 560 }, { x: 680, y: 186, w: 330 });
  const rise = tw(t, 0.6, 0.8, H, 0, IO);
  return (
    <AbsoluteFill style={{ background: `radial-gradient(circle at 50% ${v(70, 50)}%, #6B1E4A 0%, transparent 60%), linear-gradient(160deg, ${C.plum} 0%, ${C.night} 100%)` }}>
      <div style={{ position: "absolute", ...v({ left: 70, right: 70, top: 90, height: 500 }, { left: 80, width: 560, top: 140, height: 800 }) }}>
        {STEPS.map((s) => (
          <StepBlock key={s.a} s={s} t={t} align={v("center", "left")} />
        ))}
      </div>
      <div style={{ position: "absolute", inset: 0, transform: `translateY(${rise}px)` }}>
        <PhoneFil
          x={phone.x}
          y={phone.y}
          w={phone.w}
          t={t}
          swipeAt={8.3}
          ring={{ from: 3.5, to: 7.8, px: 64, py: 1490, pw: 742, ph: 254 }}
          taps={[
            { at: 9.6, px: 752, py: 1290, hearts: true },
            { at: 10.1, px: 752, py: 1436 },
          ]}
        />
      </div>
      <Note text="Aperçu de l’application · profils d’illustration" color={C.cream} opacity={0.5} />
    </AbsoluteFill>
  );
};

const End: React.FC = () => {
  const t = useT();
  return <EndCard t={t} lines={["Rejoins le Fil", "sur loveinfinity."]} pressAt={1.6} />;
};

export const FilFeature: React.FC = () => (
  <AbsoluteFill style={{ background: C.night }}>
    <Sequence from={0} durationInFrames={16.6 * FPS} name="Le Fil">
      <Main />
    </Sequence>
    <Sequence from={16 * FPS} durationInFrames={4 * FPS} name="Fin">
      <End />
    </Sequence>
    <Audio src={staticFile("series/music-fil.wav")} />
  </AbsoluteFill>
);
