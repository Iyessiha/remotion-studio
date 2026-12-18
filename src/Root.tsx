import { Composition, Folder } from "remotion";
import { LoveInfinityPromo, LoveInfinitySquare, LOVE_DURATION } from "./LoveInfinity";
import { PubInscription, PUB_DURATION } from "./Series/PubInscription";
import { ConseilsRdv, CONSEILS_DURATION } from "./Series/ConseilsRdv";
import { FilFeature, FIL_DURATION } from "./Series/FilFeature";

const SERIES = [
  { id: "Pub-Inscription", component: PubInscription, duration: PUB_DURATION },
  { id: "Conseils-PremierRdv", component: ConseilsRdv, duration: CONSEILS_DURATION },
  { id: "Fonction-Fil", component: FilFeature, duration: FIL_DURATION },
];
import { S2, makeEpisode } from "./Saison2/episodes";
import { durationOf } from "./Saison2/kit";

const SAISON2 = S2.map((d) => ({ id: d.id, component: makeEpisode(d), duration: durationOf(d.id) }));
import { HelloWorld } from "./HelloWorld";
import { Logo } from "./HelloWorld/Logo";
import { Title } from "./HelloWorld/Title";

// Each <Composition> is an entry in the sidebar!

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Folder name="LoveInfinity-Serie">
        {SERIES.flatMap(({ id, component, duration }) => [
          <Composition key={`${id}-vertical`} id={`${id}-vertical`} component={component} durationInFrames={duration} fps={60} width={1080} height={1920} />,
          <Composition key={`${id}-carre`} id={`${id}-carre`} component={component} durationInFrames={duration} fps={60} width={1080} height={1080} />,
        ])}
      </Folder>
      <Folder name="LoveInfinity-Saison2">
        {SAISON2.flatMap(({ id, component, duration }) => [
          <Composition key={`${id}-vertical`} id={`${id}-vertical`} component={component} durationInFrames={duration} fps={60} width={1080} height={1920} />,
          <Composition key={`${id}-carre`} id={`${id}-carre`} component={component} durationInFrames={duration} fps={60} width={1080} height={1080} />,
        ])}
      </Folder>
      <Composition
        id="LoveInfinityPromo"
        component={LoveInfinityPromo}
        durationInFrames={LOVE_DURATION}
        fps={60}
        width={1920}
        height={1080}
      />
      <Composition
        id="LoveInfinitySquare"
        component={LoveInfinitySquare}
        durationInFrames={LOVE_DURATION}
        fps={60}
        width={1080}
        height={1080}
      />
      <Folder name="Elements">
        <Composition
          id="Logo"
          component={Logo}
          durationInFrames={150}
          fps={30}
          width={1920}
          height={1080}
          defaultProps={{
            logoColor1: "#91EAE4",
            logoColor2: "#86A8E7",
          }}
        />
        <Composition
          id="Title"
          component={Title}
          durationInFrames={115}
          fps={30}
          width={1920}
          height={1080}
          defaultProps={{
            titleText: "Welcome to Remotion",
            titleColor: "#000000",
          }}
        />
      </Folder>
      <Composition
        // You can take the "id" to render a video:
        // bunx remotion render HelloWorld
        id="HelloWorld"
        component={HelloWorld}
        durationInFrames={150}
        fps={30}
        width={1920}
        height={1080}
        // You can override these props for each render:
        // https://www.remotion.dev/docs/parametrized-rendering
        defaultProps={{
          titleText: "Welcome to Remotion",
          titleColor: "#000000",
        }}
      />

    </>
  );
};
