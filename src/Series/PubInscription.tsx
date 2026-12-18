/* Pub « Inscription » — 15 s, texte animé rythmé (120 BPM : un plan toutes les 2 s). */
import React from "react";
import { AbsoluteFill, Audio, Img, interpolate, Sequence, staticFile } from "remotion";
import { useT } from "../LoveInfinity/helpers";
import { C, EndCard, fadeUp, img, IO, MaskLine, Note, SANS, SERIF, tw, useFmt } from "./common";

const FPS = 60;
export const PUB_DURATION = 15 * FPS;

/** Volet d'entrée diagonal (style « rythmé »). */
const Wipe: React.FC<{ dir: 1 | -1; children: React.ReactNode }> = ({ dir, children }) => {
  const t = useT();
  const p = tw(t, 0, 0.32, 0, 1, IO);
  const a = (1 - p) * 120;
  const clip =
    dir === 1
      ? `polygon(${a}% 0, 120% 0, 120% 100%, ${a - 20}% 100%)`
      : `polygon(-20% 0, ${100 - a + 20}% 0, ${100 - a}% 100%, -20% 100%)`;
  return <AbsoluteFill style={{ clipPath: p < 1 ? clip : undefined }}>{children}</AbsoluteFill>;
};

/** Mot qui « tombe » sur le temps. */
const Slam: React.FC<{ t: number; at: number; children: React.ReactNode; style?: React.CSSProperties }> = ({ t, at, children, style }) => {
  const p = tw(t, at, 0.22, 0, 1);
  return (
    <span
      style={{
        display: "inline-block",
        opacity: p > 0 ? 1 : 0,
        transform: `scale(${interpolate(p, [0, 1], [1.35, 1])})`,
        filter: `blur(${(1 - p) * 6}px)`,
        ...style,
      }}
    >
      {children}
    </span>
  );
};

const P1: React.FC = () => {
  const t = useT();
  const { v } = useFmt();
  const fs = v(150, 128);
  return (
    <AbsoluteFill style={{ background: `radial-gradient(circle at 30% 20%, #5E1A5C 0%, transparent 60%), ${C.night}`, alignItems: "center", justifyContent: "center" }}>
      <div style={{ fontFamily: SERIF, fontWeight: 700, fontSize: fs, lineHeight: 1.05, color: C.cream, textAlign: "center" }}>
        <Slam t={t} at={0.05}>Tu cherches</Slam>
        <br />
        <Slam t={t} at={0.5}>du</Slam>{" "}
        <Slam t={t} at={1.0} style={{ color: C.orange }}>
          sérieux
        </Slam>{" "}
        <Slam t={t} at={1.0}>?</Slam>
      </div>
    </AbsoluteFill>
  );
};

const P2: React.FC = () => {
  const t = useT();
  const { v } = useFmt();
  const cw = v(380, 250);
  const fan = tw(t, 0.15, 0.7, 0, 1);
  const cards = [
    { src: "li/card4.png", rot: -11, dx: -1 },
    { src: "li/card2.png", rot: 11, dx: 1 },
    { src: "li/card0.png", rot: 0, dx: 0 },
  ];
  return (
    <Wipe dir={1}>
      <AbsoluteFill style={{ background: `radial-gradient(circle at 80% 10%, rgba(246,196,83,0.3) 0%, transparent 45%), ${C.cream}` }}>
        <div style={{ position: "absolute", top: v(200, 80), left: 0, right: 0, textAlign: "center" }}>
          <MaskLine t={t} at={0.1}>
            <div style={{ fontFamily: SERIF, fontWeight: 700, fontSize: v(98, 78), color: C.plumDeep, lineHeight: 1.05 }}>Des profils</div>
          </MaskLine>
          <MaskLine t={t} at={0.22}>
            <div style={{ fontFamily: SERIF, fontWeight: 700, fontSize: v(98, 78), color: C.orange, lineHeight: 1.1 }}>vérifiés à la main.</div>
          </MaskLine>
        </div>
        <div style={{ position: "absolute", left: "50%", top: v(640, 330) }}>
          {cards.map((c, i) => (
            <Img
              key={c.src}
              src={img(c.src)}
              style={{
                position: "absolute",
                width: cw,
                left: -cw / 2 + c.dx * fan * cw * 0.62,
                top: Math.abs(c.dx) * fan * cw * 0.12,
                transform: `rotate(${c.rot * fan}deg) scale(${fadeUp(t, 0.05 + i * 0.06, 0.5).opacity as number})`,
                borderRadius: 24,
                boxShadow: "0 30px 60px rgba(74,18,56,0.3)",
              }}
            />
          ))}
        </div>
        <Note text="Profils d’illustration" color={C.plumDeep} />
      </AbsoluteFill>
    </Wipe>
  );
};

const Lock: React.FC<{ t: number; size: number }> = ({ t, size }) => {
  const close = tw(t, 0.45, 0.35, 0, 1, IO);
  const w = size;
  return (
    <div style={{ position: "relative", width: w, height: w * 1.15 }}>
      <div
        style={{
          position: "absolute",
          left: w * 0.2,
          width: w * 0.6,
          height: w * 0.62,
          top: -w * 0.18 * (1 - close),
          border: `${w * 0.11}px solid ${C.gold}`,
          borderBottom: "none",
          borderRadius: `${w * 0.3}px ${w * 0.3}px 0 0`,
        }}
      />
      <div
        style={{
          position: "absolute",
          left: 0,
          top: w * 0.45,
          width: w,
          height: w * 0.7,
          borderRadius: w * 0.14,
          background: `linear-gradient(160deg, ${C.gold}, ${C.orange})`,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
        }}
      >
        <div style={{ width: w * 0.12, height: w * 0.24, borderRadius: w * 0.06, background: C.night }} />
      </div>
    </div>
  );
};

const P3: React.FC = () => {
  const t = useT();
  const { v } = useFmt();
  return (
    <Wipe dir={-1}>
      <AbsoluteFill style={{ background: `linear-gradient(160deg, ${C.plum}, ${C.night})`, alignItems: "center", justifyContent: "center", flexDirection: "column", gap: v(60, 34) }}>
        <div style={{ transform: `scale(${tw(t, 0.1, 0.4, 0.6, 1)})`, opacity: tw(t, 0.1, 0.3, 0, 1) }}>
          <Lock t={t} size={v(220, 150)} />
        </div>
        <div style={{ textAlign: "center" }}>
          <MaskLine t={t} at={0.25}>
            <div style={{ fontFamily: SERIF, fontWeight: 700, fontSize: v(104, 84), color: C.cream, lineHeight: 1.05 }}>Ta vie privée</div>
          </MaskLine>
          <MaskLine t={t} at={0.38}>
            <div style={{ fontFamily: SERIF, fontWeight: 700, fontSize: v(104, 84), color: C.cream, lineHeight: 1.1 }}>est protégée.</div>
          </MaskLine>
        </div>
        <div style={{ ...fadeUp(t, 0.7, 0.5, 16), fontFamily: SANS, fontWeight: 700, fontSize: v(38, 32), color: C.gold, textAlign: "center", width: v(860, 720), lineHeight: 1.35 }}>
          Ton nom et ton numéro ne sont jamais affichés sur ton profil.
        </div>
      </AbsoluteFill>
    </Wipe>
  );
};

const P4: React.FC = () => {
  const t = useT();
  const { v } = useFmt();
  const n = Math.min(5, Math.max(1, Math.floor(t / 0.11) + 1));
  const bump = tw(t, 0.44, 0.25, 1.18, 1);
  return (
    <Wipe dir={1}>
      <AbsoluteFill style={{ background: `radial-gradient(circle at 50% 40%, ${C.gold} 0%, ${C.orange} 65%)`, alignItems: "center", justifyContent: "center", flexDirection: "column" }}>
        {[0, 1, 2, 3, 4].map((i) => {
          const p = tw(t, 0.2 + i * 0.18, 1.4, 0, 1);
          return (
            <div
              key={i}
              style={{
                position: "absolute",
                left: `${12 + i * 19}%`,
                top: `${interpolate(p, [0, 1], [95, 10])}%`,
                fontSize: v(80, 60),
                color: i % 2 ? C.plum : C.cream,
                opacity: p > 0 && p < 1 ? 0.9 * (1 - p) : 0,
              }}
            >
              ♥
            </div>
          );
        })}
        <div style={{ fontFamily: SERIF, fontWeight: 700, fontSize: v(560, 380), lineHeight: 1.12, color: C.night, transform: `scale(${t > 0.44 ? bump : 1})` }}>{n}</div>
        <MaskLine t={t} at={0.5}>
          <div style={{ fontFamily: SERIF, fontWeight: 700, fontSize: v(100, 80), color: C.night, lineHeight: 1.05, textAlign: "center" }}>likes offerts</div>
        </MaskLine>
        <MaskLine t={t} at={0.62}>
          <div style={{ fontFamily: SANS, fontWeight: 800, fontSize: v(60, 48), color: C.cream, textAlign: "center", letterSpacing: "0.06em", textTransform: "uppercase" }}>chaque jour</div>
        </MaskLine>
      </AbsoluteFill>
    </Wipe>
  );
};

const P5: React.FC = () => {
  const t = useT();
  const { v } = useFmt();
  const items = ["Inscription", "Vérification", "Découverte des profils"];
  return (
    <Wipe dir={-1}>
      <AbsoluteFill style={{ background: `radial-gradient(circle at 15% 90%, rgba(232,135,58,0.25) 0%, transparent 50%), ${C.cream}`, alignItems: "center", justifyContent: "center", flexDirection: "column", gap: v(50, 26) }}>
        <div style={{ textAlign: "center" }}>
          <MaskLine t={t} at={0.08}>
            <div style={{ fontFamily: SERIF, fontWeight: 700, fontSize: v(130, 104), color: C.plumDeep, lineHeight: 1.02 }}>Gratuit</div>
          </MaskLine>
          <MaskLine t={t} at={0.2}>
            <div style={{ fontFamily: SERIF, fontWeight: 700, fontSize: v(80, 64), color: C.orange, lineHeight: 1.1 }}>pour commencer.</div>
          </MaskLine>
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: v(22, 14) }}>
          {items.map((it, i) => (
            <div key={it} style={{ ...fadeUp(t, 0.45 + i * 0.15, 0.4, 20), display: "flex", alignItems: "center", gap: 20, fontFamily: SANS, fontWeight: 800, fontSize: v(46, 38), color: C.plumDeep }}>
              <span style={{ width: v(58, 48), height: v(58, 48), borderRadius: "50%", background: C.green, color: "#fff", display: "inline-flex", alignItems: "center", justifyContent: "center", fontSize: v(32, 26) }}>✓</span>
              {it}
            </div>
          ))}
        </div>
        <div style={{ ...fadeUp(t, 1.0, 0.5, 16), fontFamily: SANS, fontWeight: 800, fontSize: v(40, 34), color: C.ink, background: C.gold, padding: "12px 30px", borderRadius: 40 }}>
          Sans carte bancaire.
        </div>
      </AbsoluteFill>
    </Wipe>
  );
};

const P6: React.FC = () => {
  const t = useT();
  return <EndCard t={t} lines={["Crée ton profil", "en 3 étapes."]} pressAt={1.2} />;
};

export const PubInscription: React.FC = () => {
  const s = (a: number, b: number) => ({ from: a * FPS, durationInFrames: (b - a) * FPS });
  return (
    <AbsoluteFill style={{ background: C.night }}>
      <Sequence {...s(0, 2)} name="1 · Accroche"><P1 /></Sequence>
      <Sequence {...s(2, 4)} name="2 · Vérifiés"><P2 /></Sequence>
      <Sequence {...s(4, 6)} name="3 · Vie privée"><P3 /></Sequence>
      <Sequence {...s(6, 8)} name="4 · 5 likes"><P4 /></Sequence>
      <Sequence {...s(8, 10)} name="5 · Gratuit"><P5 /></Sequence>
      <Sequence {...s(10, 15)} name="6 · Fin"><P6 /></Sequence>
      <Audio src={staticFile("series/music-pub.wav")} />
    </AbsoluteFill>
  );
};
