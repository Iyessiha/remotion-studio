import React from "react";
import { Easing, Img, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { loadFont } from "@remotion/fonts";
import { staticFile } from "remotion";

// Polices locales (public/fonts) : rendu fiable hors ligne / derrière un proxy.
export const SERIF = "Playfair Display";
export const SANS = "Nunito";
for (const w of ["600", "700"]) {
  loadFont({ family: SERIF, url: staticFile(`fonts/playfair-display-latin-${w}-normal.woff2`), weight: w });
}
for (const w of ["400", "600", "700", "800"]) {
  loadFont({ family: SANS, url: staticFile(`fonts/nunito-latin-${w}-normal.woff2`), weight: w });
}

export const C = {
  night: "#2A0D1E",
  plum: "#4A1238",
  plumDeep: "#3A1028",
  violet: "#5E1A5C",
  orange: "#E8873A",
  gold: "#F6C453",
  cream: "#FBF6EE",
  blush: "#FEEEE1",
  ink: "#2B1B22",
  green: "#2F7D55",
};

export const EASE = Easing.bezier(0.22, 1, 0.36, 1);
export const IO = Easing.bezier(0.65, 0, 0.35, 1);

/** Temps local de la séquence, en secondes. */
export const useT = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return frame / fps;
};

/** Interpolation temporelle (secondes) bornée avec courbe. */
export const tw = (
  t: number,
  start: number,
  dur: number,
  from: number,
  to: number,
  easing: (n: number) => number = EASE,
) =>
  interpolate(t, [start, start + dur], [from, to], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing,
  });

/** Révélation par masque : le texte monte depuis sous une ligne de coupe. */
export const MaskLine: React.FC<{
  t: number;
  at: number;
  dur?: number;
  children: React.ReactNode;
  style?: React.CSSProperties;
}> = ({ t, at, dur = 0.7, children, style }) => {
  const y = tw(t, at, dur, 105, 0);
  return (
    <div style={{ overflow: "hidden", paddingBottom: "0.08em", ...style }}>
      <div style={{ transform: `translateY(${y}%)` }}>{children}</div>
    </div>
  );
};

/** Apparition douce (opacité + léger déplacement vertical). */
export const fadeUp = (t: number, at: number, dur = 0.6, dist = 30): React.CSSProperties => ({
  opacity: tw(t, at, dur * 0.8, 0, 1, Easing.linear),
  transform: `translateY(${tw(t, at, dur, dist, 0)}px)`,
});

// Logo officiel Love Infinity : public/brand/mark.png (dépôt love-infinity), ratio 512×448.
/** Cœur-ruban officiel, avec le battement et les ondes dorées du composant LogoAnime du site. */
export const RealLogo: React.FC<{
  width: number;
  t: number;
  beatFrom?: number;
  blanc?: boolean;
  waves?: boolean;
}> = ({ width, t, beatFrom = 0, blanc = false, waves = true }) => {
  const h = Math.round((width * 448) / 512);
  // battement du site : 0→14 % : 1.13, 28 % : 1, 42 % : 1.07, 56 % : 1 (cycle 1,7 s)
  const local = t - beatFrom;
  const ph = local > 0 ? (local % 1.7) / 1.7 : 0;
  const beat = interpolate(ph, [0, 0.14, 0.28, 0.42, 0.56, 1], [1, 1.13, 1, 1.07, 1, 1], {
    easing: Easing.bezier(0.4, 0, 0.2, 1),
  });
  const wave = (offset: number) => {
    if (local < offset) return { s: 0.55, o: 0 };
    const q = ((local - offset) % 1.7) / 1.7;
    return { s: 0.55 + 0.75 * q, o: 0.55 * (1 - q) };
  };
  return (
    <div style={{ position: "relative", width, height: h, display: "grid", placeItems: "center" }}>
      {waves &&
        [0, 0.85].map((o) => {
          const w = wave(o);
          return (
            <div
              key={o}
              style={{
                position: "absolute",
                left: "50%",
                top: "50%",
                width: width * 1.5,
                height: width * 1.5,
                marginLeft: -width * 0.75,
                marginTop: -width * 0.75,
                borderRadius: "50%",
                border: `${Math.max(2, width / 90)}px solid #F7B042`,
                transform: `scale(${w.s})`,
                opacity: w.o,
              }}
            />
          );
        })}
      <Img
        src={staticFile(blanc ? "li/mark-blanc.png" : "li/mark.png")}
        style={{
          position: "relative",
          width,
          height: h,
          transform: `scale(${beat})`,
          filter: "drop-shadow(0 10px 24px rgba(232,135,58,.35))",
        }}
      />
    </div>
  );
};

/** Nom + signature, comme le composant LogoComplet du site. */
export const Wordmark: React.FC<{ size: number; color: string; t: number; at: number }> = ({ size, color, t, at }) => (
  <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: size * 0.16 }}>
    <MaskLine t={t} at={at} dur={0.75}>
      <div style={{ fontFamily: SANS, fontWeight: 800, fontSize: size, lineHeight: 1, color, letterSpacing: "-0.02em" }}>
        loveinfinity
      </div>
    </MaskLine>
    <div
      style={{
        ...fadeUp(t, at + 0.35, 0.6, 10),
        fontFamily: SANS,
        fontWeight: 800,
        fontSize: size * 0.28,
        letterSpacing: "0.3em",
        textTransform: "uppercase",
        color: "#F7B042",
        paddingLeft: "0.3em",
      }}
    >
      L’amour sans limites
    </div>
  </div>
);

export const Disclaimer: React.FC<{ text: string; color: string; opacity?: number }> = ({
  text,
  color,
  opacity = 0.6,
}) => (
  <div
    style={{
      position: "absolute",
      right: 60,
      bottom: 36,
      fontFamily: SANS,
      fontWeight: 600,
      fontSize: 20,
      color,
      opacity,
    }}
  >
    {text}
  </div>
);
