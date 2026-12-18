import React from "react";
import { AbsoluteFill, Audio, Sequence, staticFile } from "remotion";
import * as Wide from "./Scenes";
import * as Square from "./SquareScenes";
import { C } from "./helpers";

const FPS = 60;
const f = (s: number) => Math.round(s * FPS);
const seq = (from: number, to: number) => ({
  from: f(from),
  durationInFrames: f(to) - f(from),
});

export const LOVE_DURATION = f(28);

const Film: React.FC<{ S: typeof Wide }> = ({ S }) => {
  const {
    SceneEnd,
    SceneFeed,
    SceneHook,
    SceneIntent,
    SceneLogo,
    SceneMatch,
    SceneVerify,
    SharedCard,
  } = S;
  return (
    <AbsoluteFill style={{ background: C.night }}>
      <Sequence {...seq(0, 4.1)} name="1 · Accroche">
        <SceneHook />
      </Sequence>
      <Sequence {...seq(4, 8.2)} name="2 · Logo">
        <SceneLogo />
      </Sequence>
      <Sequence {...seq(7.6, 12.35)} name="3 · Profils vérifiés">
        <SceneVerify hideCardAfter={11.6 - 7.6} />
      </Sequence>
      <Sequence {...seq(11.75, 16.35)} name="4 · Le Fil">
        <SceneFeed showFirstAt={12.3 - 11.75} />
      </Sequence>
      <Sequence {...seq(11.6, 12.3)} name="Transition carte">
        <SharedCard dur={0.7} />
      </Sequence>
      <Sequence {...seq(15.75, 20.25)} name="5 · Intentions">
        <SceneIntent />
      </Sequence>
      <Sequence {...seq(19.75, 24.25)} name="6 · Match">
        <SceneMatch />
      </Sequence>
      <Sequence {...seq(23.6, 28)} name="7 · Conclusion">
        <SceneEnd />
      </Sequence>
      <Audio src={staticFile("li/music.wav")} />
    </AbsoluteFill>
  );
};

/** 16:9 — 1920×1080 */
export const LoveInfinityPromo: React.FC = () => <Film S={Wide} />;
/** 1:1 — 1080×1080, fil Facebook */
export const LoveInfinitySquare: React.FC = () => <Film S={Square} />;
