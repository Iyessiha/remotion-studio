import React from "react";
import { AbsoluteFill, Easing, Img, spring } from "remotion";
import { C, fadeUp, img, MaskLine, SANS, SERIF, tw, useFmt } from "./kit";

/* ---------- Intentions : 4 tuiles réelles (capture intentions.png 2160×334) ---------- */
const TILES = [0, 548, 1096, 1644];
export const IntentTiles: React.FC<{ t: number }> = ({ t }) => {
  const { v, fps } = useFmt();
  const tw0 = v(440, 400);
  const k = tw0 / 514;
  const h = 334 * k;
  const pick = Math.min(3, Math.floor(Math.max(0, t - 1.6) / 0.38));
  const settled = t > 3.2;
  const sel = settled ? 0 : pick;
  return (
    <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", gap: v(50, 26), paddingTop: v(60, 110) }}>
      <MaskLine t={t} at={0.15}>
        <div style={{ fontFamily: SERIF, fontVariantNumeric: "lining-nums", fontWeight: 700, fontSize: v(76, 58), color: C.plum, textAlign: "center" }}>Choisis ton intention.</div>
      </MaskLine>
      <div style={{ display: "grid", gridTemplateColumns: `${tw0}px ${tw0}px`, gap: v(28, 22) }}>
        {TILES.map((x, i) => {
          const s = spring({ frame: (t - 0.35 - i * 0.12) * fps, fps, config: { damping: 14 } });
          const on = t > 1.6 && i === sel;
          return (
            <div
              key={i}
              style={{
                width: tw0,
                height: h,
                borderRadius: 30 * k + 6,
                overflow: "hidden",
                position: "relative",
                transform: `scale(${(0.7 + 0.3 * s) * (on ? 1.04 : 1)})`,
                opacity: Math.min(1, s * 1.4) * (t > 1.6 && !on && settled ? 0.45 : 1),
                boxShadow: on ? `0 0 0 6px ${C.orange}, 0 20px 50px rgba(232,135,58,0.35)` : "0 16px 40px rgba(74,18,56,0.12)",
              }}
            >
              <Img src={img("li/intentions.png")} style={{ position: "absolute", left: -x * k, top: 0, width: 2160 * k, height: h }} />
            </div>
          );
        })}
      </div>
      <div style={{ ...fadeUp(t, 3.3, 0.5, 12), fontFamily: SANS, fontWeight: 800, fontSize: v(40, 32), color: C.orange }}>
        Relation sérieuse, mariage, amitié ou découverte.
      </div>
    </AbsoluteFill>
  );
};

/* ---------- La Voix du Profil (15 s) ---------- */
const rnd = (i: number) => {
  const x = Math.sin(i * 12.9898) * 43758.5453;
  return x - Math.floor(x);
};
export const VoiceCard: React.FC<{ t: number }> = ({ t }) => {
  const { v } = useFmt();
  const play = tw(t, 1.2, 3.2, 0, 1, Easing.linear);
  const bars = 34;
  const secs = Math.min(15, Math.floor(play * 15));
  return (
    <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", padding: "0 80px", paddingTop: v(60, 110) }}>
      <div
        style={{
          ...fadeUp(t, 0.1, 0.6, 40),
          width: "100%",
          background: C.cream,
          borderRadius: 44,
          padding: v("56px 56px 60px", "40px 46px 44px"),
          boxShadow: "0 40px 90px rgba(0,0,0,0.4)",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16, fontFamily: SANS, fontWeight: 800, fontSize: v(30, 26), color: C.orange, letterSpacing: "0.08em" }}>
          <svg width={v(36, 30)} height={v(36, 30)} viewBox="0 0 24 24">
            <rect x="9" y="3" width="6" height="11" rx="3" fill={C.orange} />
            <path d="M6 11a6 6 0 0 0 12 0M12 17v4" stroke={C.orange} strokeWidth="2" fill="none" strokeLinecap="round" />
          </svg>
          LA VOIX DU PROFIL · 15 S
        </div>
        <div style={{ ...fadeUp(t, 0.45, 0.6, 14), marginTop: v(30, 20), fontFamily: SERIF, fontVariantNumeric: "lining-nums", fontWeight: 700, fontSize: v(60, 46), lineHeight: 1.18, color: C.plum }}>
          «&nbsp;Ce qui me fait sourire à tous les coups…&nbsp;»
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: v(26, 20), marginTop: v(46, 30) }}>
          <div
            style={{
              width: v(104, 86),
              height: v(104, 86),
              flexShrink: 0,
              borderRadius: "50%",
              background: C.plum,
              display: "grid",
              placeItems: "center",
              transform: `scale(${t > 1.0 && t < 1.3 ? 0.92 : 1})`,
            }}
          >
            {play > 0 && play < 1 ? (
              <div style={{ display: "flex", gap: 8 }}>
                <div style={{ width: 10, height: v(34, 28), background: C.cream, borderRadius: 3 }} />
                <div style={{ width: 10, height: v(34, 28), background: C.cream, borderRadius: 3 }} />
              </div>
            ) : (
              <svg width={v(40, 34)} height={v(40, 34)} viewBox="0 0 24 24">
                <path d="M7 4l13 8-13 8z" fill={C.cream} />
              </svg>
            )}
          </div>
          <div style={{ flex: 1, display: "flex", alignItems: "center", gap: 5, height: v(110, 90) }}>
            {Array.from({ length: bars }).map((_, i) => {
              const done = i / bars < play;
              const live = play > 0 && play < 1 ? 0.55 + 0.45 * Math.abs(Math.sin(t * 9 + i * 0.7)) : 1;
              const hh = (0.25 + 0.75 * rnd(i + 3)) * (done ? live : 1);
              return <div key={i} style={{ flex: 1, height: `${hh * 100}%`, borderRadius: 4, background: done ? C.orange : "rgba(74,18,56,0.2)" }} />;
            })}
          </div>
        </div>
        <div style={{ marginTop: 18, display: "flex", justifyContent: "space-between", fontFamily: SANS, fontWeight: 700, fontSize: v(28, 24), color: "rgba(43,27,34,0.6)" }}>
          <span>0:{String(secs).padStart(2, "0")}</span>
          <span>0:15</span>
        </div>
      </div>
      <div style={{ ...fadeUp(t, 1.4, 0.6, 12), marginTop: v(50, 30), fontFamily: SANS, fontWeight: 800, fontSize: v(40, 32), color: C.cream, textAlign: "center" }}>
        Choisis une question. Enregistre ta vraie voix.
      </div>
    </AbsoluteFill>
  );
};

export const PromptList: React.FC<{ t: number; dark: boolean }> = ({ t, dark }) => {
  const { v } = useFmt();
  const prompts = ["Mon dimanche idéal ressemble à…", "Ce que je souhaite construire à deux…", "Un petit mot avec ma vraie voix…"];
  return (
    <AbsoluteFill style={{ justifyContent: "center", padding: "0 80px", paddingTop: v(60, 110), gap: v(30, 20) }}>
      <MaskLine t={t} at={0.1}>
        <div style={{ fontFamily: SERIF, fontVariantNumeric: "lining-nums", fontWeight: 700, fontSize: v(74, 56), color: dark ? C.cream : C.plum, marginBottom: v(20, 6) }}>D’autres questions&nbsp;:</div>
      </MaskLine>
      {prompts.map((p, i) => (
        <div
          key={p}
          style={{
            ...fadeUp(t, 0.5 + i * 0.4, 0.5, 30),
            display: "flex",
            alignItems: "center",
            gap: 22,
            background: dark ? "rgba(251,246,238,0.1)" : "#fff",
            border: `2px solid ${dark ? "rgba(246,196,83,0.5)" : "rgba(232,135,58,0.4)"}`,
            borderRadius: 28,
            padding: v("30px 34px", "22px 28px"),
            fontFamily: SANS,
            fontWeight: 800,
            fontSize: v(42, 34),
            color: dark ? C.cream : C.plum,
          }}
        >
          <svg width={v(34, 28)} height={v(34, 28)} viewBox="0 0 24 24" style={{ flexShrink: 0 }}>
            <rect x="9" y="3" width="6" height="11" rx="3" fill={C.gold} />
            <path d="M6 11a6 6 0 0 0 12 0M12 17v4" stroke={C.gold} strokeWidth="2" fill="none" strokeLinecap="round" />
          </svg>
          {p}
        </div>
      ))}
    </AbsoluteFill>
  );
};

/* ---------- L'amour a des motifs : défilé des 10 thèmes ---------- */
const MOTIFS: [string, string][] = [
  ["kente", "Kente"],
  ["zellige", "Zellige"],
  ["berbere", "Berbère"],
  ["mandala", "Mandala"],
  ["batik", "Batik"],
  ["sahel", "Sahel"],
  ["vagues", "Vagues"],
  ["emeraude", "Émeraude"],
  ["damas", "Damas"],
  ["pivoine", "Pivoine"],
];
export const MotifReel: React.FC<{ t: number; dur: number }> = ({ t, dur }) => {
  const { v } = useFmt();
  const per = (dur - 0.3) / MOTIFS.length;
  const i = Math.min(MOTIFS.length - 1, Math.floor(t / per));
  const lt = t - i * per;
  const [file, name] = MOTIFS[i];
  return (
    <AbsoluteFill>
      <AbsoluteFill
        style={{
          backgroundImage: `url(${img(`series/${file}.jpg`)})`,
          backgroundSize: `${v(540, 420)}px auto`,
          transform: `scale(${1.12 - 0.08 * Math.min(1, lt / per)})`,
        }}
      />
      <AbsoluteFill style={{ background: "radial-gradient(circle at 50% 50%, rgba(42,13,30,0.25) 0%, rgba(42,13,30,0.7) 100%)" }} />
      <AbsoluteFill style={{ alignItems: "center", justifyContent: "center" }}>
        <div
          style={{
            background: C.cream,
            borderRadius: 30,
            padding: v("30px 60px", "24px 50px"),
            textAlign: "center",
            boxShadow: "0 30px 70px rgba(0,0,0,0.45)",
            transform: `scale(${tw(lt, 0, 0.22, 0.86, 1)})`,
          }}
        >
          <div style={{ fontFamily: SANS, fontWeight: 800, fontSize: v(26, 22), letterSpacing: "0.2em", color: C.orange }}>
            THÈME {String(i + 1).padStart(2, "0")} / 10
          </div>
          <div style={{ fontFamily: SERIF, fontVariantNumeric: "lining-nums", fontWeight: 700, fontSize: v(110, 86), lineHeight: 1.1, color: C.plum }}>{name}</div>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

/* ---------- 5 likes par jour ---------- */
const Heart: React.FC<{ size: number; fill: number }> = ({ size, fill }) => (
  <svg width={size} height={size} viewBox="0 0 24 24">
    <defs>
      <clipPath id={`h${size}`}>
        <path d="M12 21s-7.5-4.6-9.6-9.4C.9 8 3.2 4 7 4c2.1 0 3.7 1.2 5 3 1.3-1.8 2.9-3 5-3 3.8 0 6.1 4 4.6 7.6C19.5 16.4 12 21 12 21z" />
      </clipPath>
    </defs>
    <path d="M12 21s-7.5-4.6-9.6-9.4C.9 8 3.2 4 7 4c2.1 0 3.7 1.2 5 3 1.3-1.8 2.9-3 5-3 3.8 0 6.1 4 4.6 7.6C19.5 16.4 12 21 12 21z" fill="none" stroke={C.gold} strokeWidth="1.6" />
    <rect x="0" y={24 - 24 * fill} width="24" height="24" fill={C.orange} clipPath={`url(#h${size})`} />
  </svg>
);
export const FiveLikes: React.FC<{ t: number }> = ({ t }) => {
  const { v, fps } = useFmt();
  const size = v(150, 120);
  return (
    <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", gap: v(50, 26), paddingTop: v(60, 110) }}>
      <div style={{ display: "flex", gap: v(18, 16) }}>
        {[0, 1, 2, 3, 4].map((i) => {
          const s = spring({ frame: (t - 0.2 - i * 0.22) * fps, fps, config: { damping: 9, mass: 0.5 } });
          return (
            <div key={i} style={{ transform: `scale(${s})` }}>
              <Heart size={size} fill={tw(t, 0.3 + i * 0.22, 0.35, 0, 1)} />
            </div>
          );
        })}
      </div>
      <MaskLine t={t} at={1.4}>
        <div style={{ fontFamily: SERIF, fontVariantNumeric: "lining-nums", fontWeight: 700, fontSize: v(100, 78), color: C.cream, textAlign: "center", lineHeight: 1.1 }}>5 likes offerts</div>
      </MaskLine>
      <div style={{ ...fadeUp(t, 1.8, 0.6, 14), fontFamily: SANS, fontWeight: 800, fontSize: v(46, 36), color: C.gold }}>chaque jour, gratuitement.</div>
    </AbsoluteFill>
  );
};

/* ---------- Lettre tapée à la machine ---------- */
export const Letter: React.FC<{ t: number; text: string; start?: number; cps?: number }> = ({ t, text, start = 0.6, cps = 19 }) => {
  const { v } = useFmt();
  const shown = Math.max(0, Math.floor((t - start) * cps));
  const done = shown >= text.length;
  const caret = !done || Math.floor(t * 2) % 2 === 0;
  const lines = text.slice(0, shown).split("\n");
  return (
    <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", padding: v("0 70px", "0 90px"), paddingTop: v(80, 100) }}>
      <div
        style={{
          ...fadeUp(t, 0, 0.7, 40),
          width: "100%",
          minHeight: v(1180, 760),
          background: "#FFFCF6",
          borderRadius: 18,
          padding: v("80px 70px", "48px 56px"),
          boxShadow: "0 40px 90px rgba(74,18,56,0.25)",
          transform: `${fadeUp(t, 0, 0.7, 40).transform} rotate(-1deg)`,
          backgroundImage: `repeating-linear-gradient(180deg, transparent 0, transparent ${v(69, 47)}px, rgba(232,135,58,0.16) ${v(69, 47)}px, rgba(232,135,58,0.16) ${v(71, 48)}px)`,
          backgroundPosition: `0 ${v(52, 22)}px`,
        }}
      >
        {lines.map((l, i) => (
          <div key={i} style={{ fontFamily: SERIF, fontVariantNumeric: "lining-nums", fontWeight: i === 0 ? 700 : 600, fontSize: v(50, 34), lineHeight: v("70px", "48px"), color: i === 0 ? C.orange : C.plum, minHeight: v(70, 48) }}>
            {l}
            {i === lines.length - 1 && caret && <span style={{ color: C.orange }}>|</span>}
          </div>
        ))}
      </div>
    </AbsoluteFill>
  );
};
