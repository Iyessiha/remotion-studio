/* Version carrée 1080×1080 (fil Facebook) — mêmes plans et minutage que Scenes.tsx. */
import React from "react";
import { AbsoluteFill, Easing, Img, interpolate, spring, staticFile, useVideoConfig } from "remotion";
import { C, Disclaimer, fadeUp, IO, MaskLine, RealLogo, SANS, SERIF, tw, useT, Wordmark } from "./helpers";

const img = (f: string) => staticFile(`li/${f}`);

/* ---------- S1 — Accroche (0 → 4 s) ---------- */
export const SceneHook: React.FC = () => {
  const t = useT();
  const drift = Math.sin(t * 0.8) * 30;
  const lineOut = tw(t, 1.85, 0.5, 0, 1, IO);
  const strike = (at: number) => tw(t, at, 0.45, 0, 1, IO);
  const big: React.CSSProperties = {
    fontFamily: SERIF,
    fontWeight: 700,
    fontSize: 108,
    color: C.cream,
    lineHeight: 1.05,
    letterSpacing: "-0.01em",
  };
  const Struck: React.FC<{ text: string; at: number; sAt: number }> = ({ text, at, sAt }) => (
    <div style={{ position: "relative", display: "inline-block" }}>
      <MaskLine t={t} at={at}>
        <span style={{ ...big, opacity: interpolate(strike(sAt), [0, 1], [1, 0.45]) }}>{text}</span>
      </MaskLine>
      <div
        style={{
          position: "absolute",
          left: -12,
          right: -12,
          top: "52%",
          height: 12,
          borderRadius: 6,
          background: C.orange,
          transformOrigin: "left center",
          transform: `scaleX(${strike(sAt)})`,
        }}
      />
    </div>
  );
  const qIn = tw(t, 2.15, 0.7, 0, 1);
  const qOut = tw(t, 3.55, 0.4, 0, 1, IO);
  return (
    <AbsoluteFill
      style={{
        background: `radial-gradient(circle at ${30 + drift / 10}% 25%, #5E1A5C 0%, transparent 55%), radial-gradient(circle at 85% 90%, rgba(232,135,58,0.28) 0%, transparent 45%), ${C.night}`,
      }}
    >
      <AbsoluteFill
        style={{
          justifyContent: "center",
          alignItems: "center",
          flexDirection: "column",
          gap: 10,
          opacity: 1 - lineOut,
          transform: `translateY(${-60 * lineOut}px)`,
          filter: `blur(${lineOut * 8}px)`,
        }}
      >
        <Struck text="Faux profils." at={0.2} sAt={1.25} />
        <Struck text="Messages vides." at={0.55} sAt={1.45} />
      </AbsoluteFill>
      <AbsoluteFill
        style={{
          justifyContent: "center",
          alignItems: "center",
          flexDirection: "column",
          opacity: qIn * (1 - qOut),
          transform: `scale(${interpolate(qIn, [0, 1], [0.96, 1]) - qOut * 0.04})`,
        }}
      >
        <div style={{ fontFamily: SANS, fontWeight: 700, fontSize: 40, color: C.gold, marginBottom: 18 }}>
          Et si, cette fois…
        </div>
        <div style={{ ...big, fontSize: 96, textAlign: "center" }}>
          tu rencontrais
          <br />
          quelqu’un de <span style={{ color: C.orange }}>vrai</span> ?
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};

/* ---------- S2 — Logo (4 → 8.15 s) ---------- */
export const SceneLogo: React.FC = () => {
  const t = useT();
  const { fps } = useVideoConfig();
  const pop = spring({ frame: t * fps, fps, config: { damping: 13, mass: 0.8 } });
  const glow = tw(t, 0.2, 1.2, 0, 1);
  return (
    <AbsoluteFill
      style={{
        background: `radial-gradient(circle at 50% 36%, rgba(138,36,112,${0.6 * glow}) 0%, transparent 50%), ${C.night}`,
        alignItems: "center",
      }}
    >
      <div
        style={{
          position: "absolute",
          top: 130,
          opacity: Math.min(1, pop * 1.5),
          transform: `scale(${0.55 + 0.45 * pop}) rotate(${(1 - pop) * -8}deg)`,
        }}
      >
        <RealLogo width={300} t={t} beatFrom={0.7} />
      </div>
      <div style={{ position: "absolute", top: 450 }}>
        <Wordmark size={96} color={C.cream} t={t} at={0.55} />
      </div>
      <div
        style={{
          position: "absolute",
          top: 660,
          ...fadeUp(t, 1.35, 0.7, 24),
          fontFamily: SERIF,
          fontWeight: 600,
          fontSize: 58,
          color: C.cream,
        }}
      >
        Trouve ton amour infini.
      </div>
      <div
        style={{
          position: "absolute",
          top: 770,
          width: 800,
          textAlign: "center",
          lineHeight: 1.4,
          ...fadeUp(t, 1.8, 0.7, 20),
          fontFamily: SANS,
          fontWeight: 600,
          fontSize: 32,
          color: "rgba(251,246,238,0.75)",
        }}
      >
        Des rencontres sérieuses, avec de vraies personnes.
      </div>
    </AbsoluteFill>
  );
};

/* ---------- S3 — Profils vérifiés (7.6 → 12.3 s) ---------- */
export const S3_CARD = { x: 750, y: 70, w: 260, rot: 4 };
export const SceneVerify: React.FC<{ hideCardAfter: number }> = ({ hideCardAfter }) => {
  const t = useT();
  const r = tw(t, 0, 0.6, 0, 1600, IO);
  const W = 920;
  const s = W / 1430;
  const checks = [108, 556, 1004].map((x) => ({ x: 80 + x * s, y: 480 + 340 * s }));
  const ripple = (at: number) => {
    const p = tw(t, at, 0.55, 0, 1, Easing.out(Easing.cubic));
    return { scale: 0.6 + p * 1.8, opacity: p > 0 && p < 1 ? 0.9 * (1 - p) : 0 };
  };
  const cardIn = tw(t, 0.75, 0.8, 0, 1);
  return (
    <AbsoluteFill style={{ clipPath: `circle(${r}px at 540px 330px)`, background: C.cream }}>
      <AbsoluteFill
        style={{
          background:
            "radial-gradient(circle at 90% 10%, rgba(246,196,83,0.25) 0%, transparent 40%), radial-gradient(circle at 0% 100%, rgba(232,135,58,0.15) 0%, transparent 45%)",
        }}
      />
      <div style={{ position: "absolute", left: 80, top: 100 }}>
        <div
          style={{
            ...fadeUp(t, 0.35, 0.6, 16),
            fontFamily: SANS,
            fontWeight: 800,
            fontSize: 26,
            letterSpacing: "0.14em",
            color: C.orange,
            textTransform: "uppercase",
            marginBottom: 14,
          }}
        >
          Sécurité
        </div>
        {["Des profils", "vérifiés, un par un,", "à la main."].map((l, i) => (
          <MaskLine key={l} t={t} at={0.45 + i * 0.13}>
            <div style={{ fontFamily: SERIF, fontWeight: 700, fontSize: 62, color: C.plumDeep, lineHeight: 1.08 }}>
              {l}
            </div>
          </MaskLine>
        ))}
      </div>
      <div
        style={{
          position: "absolute",
          left: 80,
          top: 480,
          width: W,
          ...fadeUp(t, 0.95, 0.7, 40),
          filter: "drop-shadow(0 30px 40px rgba(74,18,56,0.25))",
        }}
      >
        <Img src={img("verif.png")} style={{ width: W, display: "block" }} />
      </div>
      {[1.4, 1.75, 2.1].map((at, i) => {
        const rp = ripple(at);
        return (
          <div
            key={at}
            style={{
              position: "absolute",
              left: checks[i].x - 30,
              top: checks[i].y - 30,
              width: 60,
              height: 60,
              borderRadius: 30,
              border: `4px solid ${C.gold}`,
              transform: `scale(${rp.scale})`,
              opacity: rp.opacity,
            }}
          />
        );
      })}
      <div
        style={{
          position: "absolute",
          left: 80,
          top: 880,
          width: 920,
          lineHeight: 1.35,
          ...fadeUp(t, 2.4, 0.6, 20),
          fontFamily: SANS,
          fontWeight: 700,
          fontSize: 28,
          color: C.plumDeep,
          display: "flex",
          alignItems: "center",
          gap: 16,
        }}
      >
        <span style={{ fontSize: 28 }}>🔒</span>
        Ton nom et ton numéro ne sont jamais affichés sur ton profil.
      </div>
      {t < hideCardAfter && (
        <div
          style={{
            position: "absolute",
            left: S3_CARD.x,
            top: S3_CARD.y,
            width: S3_CARD.w,
            opacity: cardIn,
            transform: `translateX(${(1 - cardIn) * 90}px) rotate(${S3_CARD.rot + (1 - cardIn) * 6}deg)`,
            filter: "drop-shadow(0 30px 50px rgba(74,18,56,0.35))",
          }}
        >
          <Img src={img("card0.png")} style={{ width: "100%", display: "block", borderRadius: 26 }} />
        </div>
      )}
      <Disclaimer text="Aperçu de l’application · profils d’illustration" color={C.plumDeep} opacity={0.5} />
    </AbsoluteFill>
  );
};

/* ---------- S4 — Découvrir & Fil (11.75 → 16.25 s) ---------- */
// Captures réelles du téléphone de la page d'accueil (870×1866 px, rendu 3×).
export const PHONE = { x: 680, y: 268, w: 330 };
const PH = (PHONE.w * 1866) / 870;
const k = PHONE.w / 870;
// Zone écran (sans le cadre) et carte de profil dans l'écran Découvrir.
const SCREEN = { l: 28 * k, t: 24 * k, r: 28 * k, b: 24 * k, rad: 86 * k };
export const S4_CARD = { x: PHONE.x + 58 * k, y: PHONE.y + 337 * k, w: 754 * k };
const TOPBAR = 300 * k;
const TAB_FIL = { x: PHONE.x + 600 * k, y: PHONE.y + 63 * k };

export const SceneFeed: React.FC<{ showFirstAt: number }> = ({ showFirstAt }) => {
  const t = useT();
  const slide = tw(t, 0, 0.5, 1080, 0, IO);
  const TAP = 1.55;
  const toFil = tw(t, TAP + 0.1, 0.45, 0, 1, IO);
  const swipe = tw(t, 2.75, 0.55, 0, 1, IO);
  const tap = tw(t, TAP, 0.5, 0, 1, Easing.out(Easing.cubic));
  const screenW = PHONE.w - SCREEN.l - SCREEN.r;
  const screenH = PH - SCREEN.t - SCREEN.b;
  const layer = (src: string, style: React.CSSProperties) => (
    <Img
      src={img(src)}
      style={{ position: "absolute", left: -SCREEN.l, top: -SCREEN.t, width: PHONE.w, height: PH, ...style }}
    />
  );
  const row = (label: string, accent: boolean, text: string, at: number, active: number) => (
    <div
      style={{
        ...fadeUp(t, at, 0.6, 20),
        opacity: (fadeUp(t, at, 0.6).opacity as number) * (0.45 + 0.55 * active),
        display: "flex",
        flexDirection: "column",
        alignItems: "flex-start",
        gap: 12,
      }}
    >
      <span
        style={{
          fontFamily: SANS,
          fontWeight: 800,
          fontSize: 30,
          padding: "8px 24px",
          borderRadius: 30,
          background: accent ? C.orange : C.cream,
          color: accent ? C.ink : C.plum,
          minWidth: 150,
          textAlign: "center",
        }}
      >
        {label}
      </span>
      <span style={{ fontFamily: SANS, fontWeight: 700, fontSize: 31, lineHeight: 1.35, color: C.cream, width: 540 }}>{text}</span>
    </div>
  );
  return (
    <AbsoluteFill
      style={{
        transform: `translateY(${slide}px)`,
        background: `radial-gradient(circle at 75% 45%, #6B1E4A 0%, transparent 55%), linear-gradient(160deg, ${C.plum} 0%, ${C.night} 100%)`,
      }}
    >
      <div style={{ position: "absolute", left: 80, top: 80, width: 920 }}>
        {["Découvre les profils.", "Vis leur quotidien."].map((l, i) => (
          <MaskLine key={l} t={t} at={0.6 + i * 0.13}>
            <div style={{ fontFamily: SERIF, fontWeight: 700, fontSize: 74, color: C.cream, lineHeight: 1.08 }}>{l}</div>
          </MaskLine>
        ))}
        <div style={{ marginTop: 70, display: "flex", flexDirection: "column", gap: 34, width: 560 }}>
          {row("Découvrir", false, "Les profils vérifiés, un par écran.", 0.95, 1 - 0.55 * toFil)}
          {row("Fil", true, "Les membres y publient photos et vidéos.", TAP + 0.05, 1)}
        </div>
        <div
          style={{
            ...fadeUp(t, 2.35, 0.6, 16),
            marginTop: 36,
            width: 540,
            fontFamily: SANS,
            fontWeight: 600,
            fontSize: 26,
            color: "rgba(251,246,238,0.78)",
            lineHeight: 1.45,
          }}
        >
          Stories de 24 h, posts de 7 jours. Seuls les profils vérifiés y publient.
        </div>
      </div>

      {/* Téléphone (captures réelles) */}
      <div
        style={{
          position: "absolute",
          left: PHONE.x,
          top: PHONE.y,
          width: PHONE.w,
          height: PH,
          filter: "drop-shadow(0 40px 60px rgba(0,0,0,0.45))",
        }}
      >
        <Img
          src={img("tel-decouvrir.png")}
          style={{ position: "absolute", inset: 0, width: PHONE.w, height: PH, borderRadius: 100 * k, opacity: t < showFirstAt ? 1 : 1 }}
        />
        <div
          style={{
            position: "absolute",
            left: SCREEN.l,
            top: SCREEN.t,
            width: screenW,
            height: screenH,
            borderRadius: SCREEN.rad,
            overflow: "hidden",
            background: swipe > 0 && swipe < 1 ? "#0D0D0F" : "transparent",
          }}
        >
          {layer("tel-fil-aminata.png", { transform: `translate(${(1 - toFil) * screenW}px, ${-swipe * (screenH - TOPBAR)}px)` })}
          {layer("tel-fil-kofi.png", {
            transform: `translate(${(1 - toFil) * screenW}px, ${(1 - swipe) * (screenH - TOPBAR)}px)`,
            clipPath: swipe < 1 ? `inset(${TOPBAR}px 0 0 0)` : undefined,
          })}
          {/* barre haute fixe (heure + onglets) pendant le balayage, comme dans l'app */}
          {swipe > 0 &&
            swipe < 1 &&
            layer("tel-fil-aminata.png", { clipPath: `inset(0 0 ${PH - TOPBAR}px 0)` })}
        </div>
      </div>
      {/* toucher sur l'onglet Fil */}
      <div
        style={{
          position: "absolute",
          left: TAB_FIL.x - 32,
          top: TAB_FIL.y - 32,
          width: 64,
          height: 64,
          borderRadius: 32,
          background: "rgba(246,196,83,0.35)",
          border: `3px solid ${C.gold}`,
          transform: `scale(${0.4 + tap * 1.1})`,
          opacity: tap > 0 && tap < 1 ? 1 - tap : 0,
        }}
      />
      {/* geste de balayage */}
      <div
        style={{
          position: "absolute",
          left: PHONE.x + PHONE.w / 2 - 22,
          top: interpolate(tw(t, 2.6, 0.7, 0, 1, IO), [0, 1], [PHONE.y + PH * 0.72, PHONE.y + PH * 0.38]),
          width: 44,
          height: 44,
          borderRadius: 22,
          background: "rgba(251,246,238,0.85)",
          boxShadow: "0 0 0 8px rgba(251,246,238,0.25)",
          opacity: interpolate(t, [2.55, 2.7, 3.2, 3.4], [0, 1, 1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
        }}
      />
      <Disclaimer text="Aperçu de l’application · profils d’illustration" color={C.cream} opacity={0.5} />
    </AbsoluteFill>
  );
};

/* ---------- Carte partagée (transition S3 → S4) ---------- */
export const SharedCard: React.FC<{ dur: number }> = ({ dur }) => {
  const t = useT();
  const p = tw(t, 0, dur, 0, 1, IO);
  const x = interpolate(p, [0, 1], [S3_CARD.x, S4_CARD.x]);
  const y = interpolate(p, [0, 1], [S3_CARD.y, S4_CARD.y]);
  const w = interpolate(p, [0, 1], [S3_CARD.w, S4_CARD.w]);
  const rot = interpolate(p, [0, 1], [S3_CARD.rot, 0]);
  const fade = interpolate(t, [dur - 0.32, dur - 0.05], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y,
        width: w,
        opacity: fade,
        transform: `rotate(${rot}deg)`,
        filter: `drop-shadow(0 30px 50px rgba(0,0,0,${0.35 - 0.2 * p}))`,
      }}
    >
      <Img src={img("card0.png")} style={{ width: "100%", display: "block", borderRadius: 26 }} />
    </div>
  );
};

/* ---------- S5 — Intentions (15.75 → 20.2 s) ---------- */
export const SceneIntent: React.FC = () => {
  const t = useT();
  const push = tw(t, 0, 0.55, 1080, 0, IO);
  const s = 400 / 516;
  const GRID = [
    { x: 128, y: 420 },
    { x: 552, y: 420 },
    { x: 128, y: 700 },
    { x: 552, y: 700 },
  ];
  const tileX = [0, 548, 1096, 1644];
  const tileW = 516;
  const H = 334 * s;
  const sel = tw(t, 2.35, 0.45, 0, 1);
  const out = tw(t, 3.7, 0.3, 0, 1, IO);
  return (
    <AbsoluteFill
      style={{
        transform: `translateX(${push}px)`,
        filter: out > 0 ? `blur(${out * 6}px)` : undefined,
        opacity: 1 - out * 0.6,
        background: `radial-gradient(circle at 85% 15%, rgba(246,196,83,0.28) 0%, transparent 40%), radial-gradient(circle at 10% 95%, rgba(232,135,58,0.18) 0%, transparent 45%), ${C.cream}`,
        boxShadow: "-40px 0 80px rgba(0,0,0,0.35)",
      }}
    >
      <div style={{ position: "absolute", left: 80, top: 90, width: 920 }}>
        {["Qu’est-ce que", "tu cherches ?"].map((l, i) => (
          <MaskLine key={l} t={t} at={0.45 + i * 0.12}>
            <div style={{ fontFamily: SERIF, fontWeight: 700, fontSize: 80, color: C.plumDeep, lineHeight: 1.06 }}>{l}</div>
          </MaskLine>
        ))}
        <div
          style={{
            ...fadeUp(t, 0.85, 0.6, 20),
            fontFamily: SANS,
            fontWeight: 600,
            fontSize: 32,
            lineHeight: 1.35,
            color: C.plum,
            marginTop: 16,
          }}
        >
          Tu ne vois que des personnes qui cherchent la même chose que toi.
        </div>
      </div>
      {tileX.map((x, i) => {
        const at = 1.15 + i * 0.12;
        const dim = i === 0 ? 1 : 1 - 0.45 * sel;
        return (
          <div
            key={x}
            style={{
              position: "absolute",
              left: GRID[i].x,
              top: GRID[i].y,
              width: tileW * s,
              height: H,
              overflow: "hidden",
              borderRadius: 22,
              ...fadeUp(t, at, 0.6, 60),
              opacity: (fadeUp(t, at, 0.6).opacity as number) * dim,
              boxShadow: "0 20px 40px rgba(74,18,56,0.12)",
            }}
          >
            <Img
              src={img("intentions.png")}
              style={{ position: "absolute", left: -x * s, top: 0, width: 2160 * s, height: H }}
            />
          </div>
        );
      })}
      {/* sélection */}
      <div
        style={{
          position: "absolute",
          left: GRID[0].x - 8,
          top: GRID[0].y - 8,
          width: tileW * s + 16,
          height: H + 16,
          borderRadius: 28,
          border: `5px solid ${C.orange}`,
          opacity: sel,
          transform: `scale(${interpolate(sel, [0, 1], [1.1, 1])})`,
        }}
      />
      <div
        style={{
          position: "absolute",
          left: GRID[0].x + tileW * s - 30,
          top: GRID[0].y - 30,
          width: 56,
          height: 56,
          borderRadius: 28,
          background: C.orange,
          color: C.ink,
          fontFamily: SANS,
          fontWeight: 800,
          fontSize: 32,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          transform: `scale(${sel})`,
        }}
      >
        ✓
      </div>
    </AbsoluteFill>
  );
};

/* ---------- S6 — Match & conversation (19.75 → 24.2 s) ---------- */
export const HEART = { x: 60 + (440 / 890) * 420, y: 340 + (470 / 890) * 420 };
export const SceneMatch: React.FC = () => {
  const t = useT();
  const { fps } = useVideoConfig();
  const inP = tw(t, 0, 0.5, 0, 1);
  const photo = tw(t, 0.1, 0.9, 0, 1);
  const pulse = tw(t, 0.8, 0.7, 0, 1, Easing.out(Easing.cubic));
  const bubble = (at: number) => {
    const sp = spring({ frame: Math.max(0, (t - at) * fps), fps, config: { damping: 15, mass: 0.7 } });
    return t < at ? 0 : sp;
  };
  const Bubble: React.FC<{ at: number; side: "l" | "r"; children: React.ReactNode; style?: React.CSSProperties }> = ({
    at,
    side,
    children,
    style,
  }) => {
    const p = bubble(at);
    return (
      <div style={{ display: "flex", justifyContent: side === "r" ? "flex-end" : "flex-start" }}>
        <div
          style={{
            maxWidth: 470,
            fontFamily: SANS,
            fontWeight: 700,
            fontSize: 29,
            lineHeight: 1.35,
            padding: "20px 28px",
            borderRadius: 30,
            opacity: Math.min(1, p * 1.4),
            transform: `scale(${0.7 + 0.3 * p}) translateY(${(1 - p) * 20}px)`,
            transformOrigin: side === "r" ? "bottom right" : "bottom left",
            ...style,
          }}
        >
          {children}
        </div>
      </div>
    );
  };
  return (
    <AbsoluteFill
      style={{
        opacity: inP,
        transform: `scale(${1.04 - 0.04 * inP})`,
        background: "linear-gradient(160deg, #FEEEE1 0%, #FBE5DC 100%)",
      }}
    >
      <div
        style={{
          position: "absolute",
          left: 60,
          top: 340,
          width: 420,
          opacity: photo,
          transform: `translateY(${(1 - photo) * 40}px) rotate(${(1 - photo) * -3}deg)`,
          WebkitMaskImage:
            "radial-gradient(ellipse 72% 70% at 50% 50%, #000 78%, transparent 100%)",
        }}
      >
        <Img src={img("match-photos.png")} style={{ width: 420, display: "block" }} />
      </div>
      <div
        style={{
          position: "absolute",
          left: HEART.x - 40,
          top: HEART.y - 40,
          width: 80,
          height: 80,
          borderRadius: 40,
          border: `5px solid ${C.gold}`,
          transform: `scale(${0.8 + pulse * 1.6})`,
          opacity: pulse > 0 && pulse < 1 ? 1 - pulse : 0,
        }}
      />
      <div style={{ position: "absolute", left: 80, top: 70, width: 940 }}>
        <div
          style={{
            ...fadeUp(t, 0.35, 0.5, 14),
            fontFamily: SANS,
            fontWeight: 800,
            fontSize: 26,
            letterSpacing: "0.14em",
            textTransform: "uppercase",
            color: C.orange,
            marginBottom: 12,
          }}
        >
          C’est un match !
        </div>
        {["C’est réciproque :", "la conversation s’ouvre."].map((l, i) => (
          <MaskLine key={l} t={t} at={0.45 + i * 0.13}>
            <div style={{ fontFamily: SERIF, fontWeight: 700, fontSize: 68, color: C.plumDeep, lineHeight: 1.08 }}>
              {l}
            </div>
          </MaskLine>
        ))}
        <div style={{ position: "absolute", left: 430, top: 330, width: 510, display: "flex", flexDirection: "column", gap: 20 }}>
          <Bubble at={1.15} side="r" style={{ background: C.plum, color: C.cream, borderBottomRightRadius: 8 }}>
            Ton profil m’a fait sourire. Ta semaine ?
          </Bubble>
          <Bubble
            at={1.95}
            side="l"
            style={{
              background: "#fff",
              color: C.ink,
              borderBottomLeftRadius: 8,
              boxShadow: "0 12px 30px rgba(74,18,56,0.1)",
            }}
          >
            Chargée, mais je cherche un café sympa pour samedi ☕
          </Bubble>
          <Bubble
            at={2.75}
            side="l"
            style={{
              background: "#EAF5EE",
              color: C.green,
              border: `2px solid ${C.green}`,
              fontSize: 26,
              padding: "14px 22px",
            }}
          >
            📅 Sortie proposée : Café du coin, samedi 16 h
          </Bubble>
        </div>
      </div>
      <Disclaimer text="Exemple de conversation · profils d’illustration" color={C.plumDeep} opacity={0.5} />
    </AbsoluteFill>
  );
};

/* ---------- S7 — Conclusion (23.6 → 28 s) ---------- */
export const SceneEnd: React.FC = () => {
  const t = useT();
  const { fps } = useVideoConfig();
  const r = tw(t, 0, 0.6, 0, 1600, IO);
  const draw = tw(t, 0.25, 0.5, 0, 1);
  const press = t > 1.6 ? spring({ frame: (t - 1.6) * fps, fps, config: { damping: 9, mass: 0.5 } }) : 0;
  const btnScale = 1 - 0.06 * Math.sin(Math.min(1, press) * Math.PI);
  const btn = fadeUp(t, 1.15, 0.6, 24);
  return (
    <AbsoluteFill
      style={{
        clipPath: `circle(${r}px at ${HEART.x}px ${HEART.y}px)`,
        background: `radial-gradient(circle at 50% 38%, #6B1E5A 0%, transparent 55%), radial-gradient(circle at 50% 110%, rgba(232,135,58,0.35) 0%, transparent 50%), ${C.night}`,
        alignItems: "center",
      }}
    >
      <div style={{ position: "absolute", top: 100, opacity: draw, transform: `scale(${tw(t, 0.25, 0.8, 0.7, 1)})` }}>
        <RealLogo width={180} t={t} beatFrom={1.0} />
      </div>
      <div style={{ position: "absolute", top: 285, textAlign: "center", display: "flex", flexDirection: "column", alignItems: "center" }}>
        <Wordmark size={80} color={C.cream} t={t} at={0.5} />
        <div
          style={{
            ...fadeUp(t, 0.85, 0.6, 20),
            fontFamily: SERIF,
            fontWeight: 600,
            fontSize: 56,
            lineHeight: 1.15,
            color: C.cream,
            marginTop: 30,
          }}
        >
          Prêt(e) à rencontrer
          <br />
          quelqu’un de vrai ?
        </div>
      </div>
      <div
        style={{
          position: "absolute",
          top: 690,
          ...btn,
          transform: `${btn.transform} scale(${btnScale})`,
          background: C.orange,
          color: C.ink,
          fontFamily: SANS,
          fontWeight: 800,
          fontSize: 40,
          padding: "24px 54px",
          borderRadius: 60,
          boxShadow: `0 20px 50px rgba(232,135,58,${0.35 + 0.3 * Math.sin(Math.min(1, press) * Math.PI)})`,
        }}
      >
        Créer mon compte gratuit
      </div>
      <div
        style={{
          position: "absolute",
          top: 830,
          ...fadeUp(t, 1.45, 0.6, 16),
          fontFamily: SANS,
          fontWeight: 600,
          fontSize: 28,
          color: "rgba(251,246,238,0.8)",
        }}
      >
        Inscription gratuite, sans carte bancaire.
      </div>
      <div
        style={{
          position: "absolute",
          top: 890,
          ...fadeUp(t, 1.75, 0.6, 16),
          fontFamily: SANS,
          fontWeight: 800,
          fontSize: 42,
          letterSpacing: "0.02em",
          color: C.gold,
        }}
      >
        loveinfinity.app
      </div>
      <div
        style={{
          position: "absolute",
          bottom: 30,
          ...fadeUp(t, 2.0, 0.6, 0),
          fontFamily: SANS,
          fontWeight: 600,
          fontSize: 20,
          color: "rgba(251,246,238,0.5)",
        }}
      >
        Réservé aux personnes de 18 ans et plus.
      </div>
    </AbsoluteFill>
  );
};

