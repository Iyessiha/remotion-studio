import React from "react";
import { AbsoluteFill, Easing, Img, interpolate, spring, staticFile, useVideoConfig } from "remotion";
import { C, fadeUp, IO, MaskLine, RealLogo, SANS, SERIF, tw, Wordmark } from "../LoveInfinity/helpers";

export { C, fadeUp, IO, MaskLine, RealLogo, SANS, SERIF, tw, Wordmark };

/** Format courant : vertical 1080×1920 ou carré 1080×1080. */
export const useFmt = () => {
  const { width, height, fps } = useVideoConfig();
  const vert = height > width;
  return { W: width, H: height, vert, fps, v: <T,>(a: T, b: T) => (vert ? a : b) };
};

export const img = (f: string) => staticFile(f);

/** Fond à motif (thèmes de profil Love Infinity) avec voile de couleur. */
export const PatternBg: React.FC<{ src: string; veil: string; tile?: number; drift?: number; opacity?: number }> = ({
  src,
  veil,
  tile = 360,
  drift = 0,
  opacity = 1,
}) => (
  <AbsoluteFill style={{ opacity }}>
    <AbsoluteFill
      style={{
        backgroundImage: `url(${staticFile(src)})`,
        backgroundSize: `${tile}px auto`,
        backgroundPosition: `${drift}px ${drift * 0.6}px`,
      }}
    />
    <AbsoluteFill style={{ background: veil }} />
  </AbsoluteFill>
);

export const PlumBg: React.FC = () => (
  <AbsoluteFill
    style={{
      background: `radial-gradient(circle at 50% 35%, #6B1E5A 0%, transparent 55%), radial-gradient(circle at 50% 110%, rgba(232,135,58,0.35) 0%, transparent 50%), ${C.night}`,
    }}
  />
);

export const Note: React.FC<{ text: string; color: string; opacity?: number }> = ({ text, color, opacity = 0.55 }) => {
  const { v } = useFmt();
  return (
    <div
      style={{
        position: "absolute",
        left: 0,
        right: 0,
        bottom: v(56, 30),
        textAlign: "center",
        fontFamily: SANS,
        fontWeight: 600,
        fontSize: v(24, 20),
        color,
        opacity,
      }}
    >
      {text}
    </div>
  );
};

/** Bouton d'appel à l'action, avec pression animée. */
export const CtaButton: React.FC<{ t: number; at: number; pressAt: number; size: number }> = ({ t, at, pressAt, size }) => {
  const { fps } = useFmt();
  const press = t > pressAt ? spring({ frame: (t - pressAt) * fps, fps, config: { damping: 9, mass: 0.5 } }) : 0;
  const k = Math.sin(Math.min(1, press) * Math.PI);
  const f = fadeUp(t, at, 0.6, 24);
  return (
    <div
      style={{
        ...f,
        transform: `${f.transform} scale(${1 - 0.06 * k})`,
        background: C.orange,
        color: C.ink,
        fontFamily: SANS,
        fontWeight: 800,
        fontSize: size,
        padding: `${size * 0.6}px ${size * 1.35}px`,
        borderRadius: 80,
        boxShadow: `0 20px 50px rgba(232,135,58,${0.35 + 0.3 * k})`,
      }}
    >
      Créer mon compte gratuit
    </div>
  );
};

/** Écran de fin commun : logo officiel, nom, message, bouton, URL. */
export const EndCard: React.FC<{
  t: number;
  kicker?: string;
  lines: string[];
  pressAt: number;
  reveal?: number;
}> = ({ t, kicker, lines, pressAt, reveal = 0.55 }) => {
  const { v, W, H } = useFmt();
  const r = tw(t, 0, reveal, 0, Math.hypot(W, H), IO);
  return (
    <AbsoluteFill style={{ clipPath: `circle(${r}px at 50% 50%)` }}>
      <PlumBg />
      <AbsoluteFill style={{ alignItems: "center", justifyContent: "center", flexDirection: "column", gap: v(34, 20) }}>
        <div style={{ opacity: tw(t, 0.15, 0.4, 0, 1), transform: `scale(${tw(t, 0.15, 0.8, 0.7, 1)})` }}>
          <RealLogo width={v(250, 170)} t={t} beatFrom={0.9} />
        </div>
        <Wordmark size={v(92, 74)} color={C.cream} t={t} at={0.35} />
        <div style={{ textAlign: "center", marginTop: v(26, 8) }}>
          {kicker && (
            <div
              style={{
                ...fadeUp(t, 0.6, 0.6, 14),
                fontFamily: SANS,
                fontWeight: 700,
                fontSize: v(38, 30),
                color: C.gold,
                marginBottom: 8,
              }}
            >
              {kicker}
            </div>
          )}
          {lines.map((l, i) => (
            <MaskLine key={l} t={t} at={0.7 + i * 0.12}>
              <div style={{ fontFamily: SERIF, fontWeight: 700, fontSize: v(70, 54), lineHeight: 1.12, color: C.cream }}>{l}</div>
            </MaskLine>
          ))}
        </div>
        <div style={{ marginTop: v(40, 16) }}>
          <CtaButton t={t} at={1.1} pressAt={pressAt} size={v(44, 36)} />
        </div>
        <div
          style={{
            ...fadeUp(t, 1.4, 0.6, 14),
            fontFamily: SANS,
            fontWeight: 600,
            fontSize: v(32, 26),
            color: "rgba(251,246,238,0.8)",
          }}
        >
          Inscription gratuite, sans carte bancaire.
        </div>
        <div
          style={{
            ...fadeUp(t, 1.65, 0.6, 14),
            fontFamily: SANS,
            fontWeight: 800,
            fontSize: v(50, 40),
            color: C.gold,
          }}
        >
          loveinfinity.app
        </div>
      </AbsoluteFill>
      <Note text="Réservé aux personnes de 18 ans et plus." color={C.cream} opacity={tw(t, 2, 0.6, 0, 0.5)} />
    </AbsoluteFill>
  );
};

/** Téléphone avec les captures réelles du Fil (870×1866 px) : défilement Aminata → Kofi. */
export const PhoneFil: React.FC<{
  x: number;
  y: number;
  w: number;
  t: number;
  swipeAt: number;
  taps?: { at: number; px: number; py: number; hearts?: boolean }[];
  ring?: { from: number; to: number; px: number; py: number; pw: number; ph: number };
}> = ({ x, y, w, t, swipeAt, taps = [], ring }) => {
  const k = w / 870;
  const PH = 1866 * k;
  const S = { l: 28 * k, t: 24 * k, r: 28 * k, b: 24 * k, rad: 86 * k };
  const TOP = 300 * k;
  const sw = S.l + S.r;
  const screenH = PH - S.t - S.b;
  const swipe = tw(t, swipeAt, 0.55, 0, 1, IO);
  const layer = (src: string, style: React.CSSProperties) => (
    <Img src={img(`li/${src}`)} style={{ position: "absolute", left: -S.l, top: -S.t, width: w, height: PH, ...style }} />
  );
  return (
    <div style={{ position: "absolute", left: x, top: y, width: w, height: PH, filter: "drop-shadow(0 40px 60px rgba(0,0,0,0.45))" }}>
      <Img src={img("li/tel-fil-aminata.png")} style={{ position: "absolute", inset: 0, width: w, height: PH, borderRadius: 100 * k }} />
      <div
        style={{
          position: "absolute",
          left: S.l,
          top: S.t,
          width: w - sw,
          height: screenH,
          borderRadius: S.rad,
          overflow: "hidden",
          background: swipe > 0 && swipe < 1 ? "#0D0D0F" : "transparent",
        }}
      >
        {layer("tel-fil-aminata.png", { transform: `translateY(${-swipe * (screenH - TOP)}px)` })}
        {swipe > 0 &&
          layer("tel-fil-kofi.png", {
            transform: `translateY(${(1 - swipe) * (screenH - TOP)}px)`,
            clipPath: swipe < 1 ? `inset(${TOP}px 0 0 0)` : undefined,
          })}
        {swipe > 0 && swipe < 1 && layer("tel-fil-aminata.png", { clipPath: `inset(0 0 ${PH - TOP}px 0)` })}
      </div>
      {ring && (
        <div
          style={{
            position: "absolute",
            left: ring.px * k - 10,
            top: ring.py * k - 10,
            width: ring.pw * k + 20,
            height: ring.ph * k + 20,
            borderRadius: 40 * k + 10,
            border: `${Math.max(4, 6 * k)}px solid ${C.gold}`,
            opacity: interpolate(t, [ring.from, ring.from + 0.3, ring.to - 0.3, ring.to], [0, 1, 1, 0], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
            transform: `scale(${tw(t, ring.from, 0.45, 1.08, 1)})`,
          }}
        />
      )}
      {taps.map(({ at, px, py, hearts: withHearts }) => {
        const p = tw(t, at, 0.55, 0, 1, Easing.out(Easing.cubic));
        const hearts = tw(t, at, 0.9, 0, 1, Easing.out(Easing.quad));
        return (
          <React.Fragment key={at}>
            <div
              style={{
                position: "absolute",
                left: px * k - 50 * k * 1.6,
                top: py * k - 50 * k * 1.6,
                width: 100 * k * 1.6,
                height: 100 * k * 1.6,
                borderRadius: "50%",
                background: "rgba(246,196,83,0.3)",
                border: `3px solid ${C.gold}`,
                transform: `scale(${0.4 + p * 1.2})`,
                opacity: p > 0 && p < 1 ? 1 - p : 0,
              }}
            />
            {withHearts && [0, 1, 2].map((j) => (
              <div
                key={j}
                style={{
                  position: "absolute",
                  left: px * k + (j - 1) * 30 * k * 1.6 - 14,
                  top: py * k - 30 - hearts * (160 + j * 60) * k * 1.6,
                  fontSize: (60 - j * 10) * k * 1.6,
                  color: j === 1 ? C.gold : C.orange,
                  opacity: hearts > 0 && hearts < 1 ? 1 - hearts : 0,
                }}
              >
                ♥
              </div>
            ))}
          </React.Fragment>
        );
      })}
    </div>
  );
};
