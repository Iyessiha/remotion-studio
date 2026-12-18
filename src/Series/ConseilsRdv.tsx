/* Conseils de couple — « 5 questions pour un premier rendez-vous » (30 s, cartes carrousel sur motifs). */
import React from "react";
import { AbsoluteFill, Audio, interpolate, Sequence, staticFile } from "remotion";
import { useT } from "../LoveInfinity/helpers";
import { C, EndCard, fadeUp, IO, MaskLine, PatternBg, RealLogo, SANS, SERIF, tw, useFmt } from "./common";

const FPS = 60;
export const CONSEILS_DURATION = 30 * FPS;

const QUESTIONS = [
  { q: "Qu’est-ce qui t’a fait sourire cette semaine ?", tip: "Une question légère pour briser la glace.", bg: "series/kente.jpg" },
  { q: "À quoi ressemble ton dimanche idéal ?", tip: "Tu découvres son rythme et ses envies.", bg: "series/zellige.jpg" },
  { q: "Qu’est-ce qui compte le plus pour toi dans une relation ?", tip: "Vous parlez enfin de l’essentiel.", bg: "series/mandala.jpg" },
  { q: "Quel rêve aimerais-tu réaliser d’ici cinq ans ?", tip: "Ses projets en disent long sur ses valeurs.", bg: "series/berbere.jpg" },
  { q: "Qu’est-ce que ta famille dit de toi ?", tip: "La famille, souvent au cœur de tout.", bg: "series/batik.jpg" },
];
const START = 4;
const STEP = 4;

const Intro: React.FC = () => {
  const t = useT();
  const { v } = useFmt();
  return (
    <AbsoluteFill>
      <PatternBg src="series/kente.jpg" veil="linear-gradient(180deg, rgba(42,13,30,0.86), rgba(42,13,30,0.94))" tile={v(420, 300)} drift={t * 12} />
      <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", flexDirection: "column", textAlign: "center", padding: "0 70px" }}>
        <div style={{ ...fadeUp(t, 0.15, 0.6, 14), fontFamily: SANS, fontWeight: 800, fontSize: v(34, 28), letterSpacing: "0.22em", textTransform: "uppercase", color: C.gold, marginBottom: v(40, 26) }}>
          Les conseils loveinfinity
        </div>
        <div style={{ transform: `scale(${tw(t, 0.2, 0.7, 0.6, 1)})`, opacity: tw(t, 0.2, 0.4, 0, 1), fontFamily: SERIF, fontWeight: 700, fontSize: v(300, 220), lineHeight: 1.15, color: C.orange }}>
          5
        </div>
        {["questions pour un", "premier rendez-vous"].map((l, i) => (
          <MaskLine key={l} t={t} at={0.55 + i * 0.13}>
            <div style={{ fontFamily: SERIF, fontWeight: 700, fontSize: v(92, 76), lineHeight: 1.1, color: C.cream }}>{l}</div>
          </MaskLine>
        ))}
        <div style={{ ...fadeUp(t, 1.2, 0.6, 16), fontFamily: SANS, fontWeight: 600, fontSize: v(38, 32), color: "rgba(251,246,238,0.8)", marginTop: v(40, 24) }}>
          Pour que la conversation coule toute seule.
        </div>
      </AbsoluteFill>
      <div style={{ position: "absolute", left: 0, right: 0, bottom: v(90, 40), display: "flex", justifyContent: "center", ...fadeUp(t, 1.5, 0.6, 10) }}>
        <RealLogo width={v(110, 80)} t={t} waves={false} beatFrom={99} />
      </div>
    </AbsoluteFill>
  );
};

const Card: React.FC<{ i: number; t: number }> = ({ i, t }) => {
  const { v } = useFmt();
  const local = t - (START + i * STEP);
  const enter = tw(local, -0.1, 0.65, 1, 0, IO);
  const exit = i < QUESTIONS.length - 1 ? tw(local, STEP - 0.1, 0.65, 0, 1, IO) : tw(local, STEP - 0.1, 0.5, 0, 1, IO);
  if (local < -0.2 || local > STEP + 0.7) return null;
  const x = enter * 115 - exit * 115;
  const rot = enter * 6 - exit * 6;
  const { q, tip } = QUESTIONS[i];
  return (
    <div
      style={{
        position: "absolute",
        left: "50%",
        top: "50%",
        width: v(900, 880),
        marginLeft: -v(900, 880) / 2,
        transform: `translate(${x}%, -50%) rotate(${rot}deg)`,
        background: C.cream,
        borderRadius: 44,
        padding: v("70px 70px 60px", "52px 60px 46px"),
        boxShadow: "0 40px 90px rgba(0,0,0,0.45)",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: v(36, 22) }}>
        <span style={{ fontFamily: SANS, fontWeight: 800, fontSize: v(30, 26), letterSpacing: "0.16em", textTransform: "uppercase", color: C.orange }}>Question</span>
        <span style={{ fontFamily: SANS, fontWeight: 800, fontSize: v(34, 28), color: C.cream, background: C.plum, borderRadius: 30, padding: "6px 22px" }}>
          {i + 1}/{QUESTIONS.length}
        </span>
      </div>
      <div style={{ fontFamily: SERIF, fontWeight: 700, fontSize: v(150, 110), lineHeight: 0.6, color: C.gold, height: v(70, 50) }}>“</div>
      <div style={{ ...fadeUp(local, 0.35, 0.6, 18), fontFamily: SERIF, fontWeight: 700, fontSize: v(80, 58), lineHeight: 1.15, color: C.plumDeep }}>{q}</div>
      <div style={{ width: tw(local, 0.8, 0.5, 0, 90), height: 6, borderRadius: 3, background: C.orange, margin: `${v(40, 26)}px 0 ${v(28, 18)}px` }} />
      <div style={{ ...fadeUp(local, 0.95, 0.6, 14), fontFamily: SANS, fontWeight: 700, fontSize: v(42, 32), lineHeight: 1.35, color: C.plum }}>{tip}</div>
      <div style={{ display: "flex", gap: 12, marginTop: v(44, 28) }}>
        {QUESTIONS.map((_, j) => (
          <div key={j} style={{ width: j === i ? 44 : 14, height: 14, borderRadius: 7, background: j === i ? C.orange : "rgba(74,18,56,0.2)" }} />
        ))}
      </div>
    </div>
  );
};

const Cards: React.FC = () => {
  const local = useT();
  const t = local + START - 0.3;
  const { v } = useFmt();
  return (
    <AbsoluteFill>
      {QUESTIONS.map((qq, i) => {
        const a = START + i * STEP;
        const o = interpolate(t, [a - 0.3, a + 0.3], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
        return (
          <AbsoluteFill key={qq.bg} style={{ opacity: o }}>
            <PatternBg src={qq.bg} veil="linear-gradient(180deg, rgba(42,13,30,0.55), rgba(42,13,30,0.75))" tile={v(420, 300)} drift={t * 10} />
          </AbsoluteFill>
        );
      })}
      {QUESTIONS.map((_, i) => (
        <Card key={i} i={i} t={t} />
      ))}
    </AbsoluteFill>
  );
};

const Outro: React.FC = () => {
  const t = useT();
  return <EndCard t={t} kicker="Sur loveinfinity," lines={["tes questions signature", "lancent la conversation."]} pressAt={99} />;
};

export const ConseilsRdv: React.FC = () => (
  <AbsoluteFill style={{ background: C.night }}>
    <Sequence from={0} durationInFrames={(START + 0.4) * FPS} name="Intro">
      <Intro />
    </Sequence>
    <Sequence from={(START - 0.3) * FPS} durationInFrames={(24 - START + 0.6) * FPS} name="Cartes">
      <Cards />
    </Sequence>
    <Sequence from={24 * FPS} durationInFrames={6 * FPS} name="Fin">
      <Outro />
    </Sequence>
    <Audio src={staticFile("series/music-conseils.wav")} />
  </AbsoluteFill>
);
