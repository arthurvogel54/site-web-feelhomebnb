import React from "react";
import { getStaticFiles, Img, interpolate, spring, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import { COLORS, FONT, RADIUS, SHADOW, WEIGHT } from "../theme";

/* ------------------------------------------------------------------ */
/* Mise en page : 16:9 (1920×1080) ou carré (1080×1080)                */
/* ------------------------------------------------------------------ */
export const useLayout = () => {
  const { width, height } = useVideoConfig();
  const sq = width === height;
  return { W: width, H: height, sq, u: sq ? 0.82 : 1 };
};

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

/** ressort démarrant à `from` (frames) */
export const useSpring = (from: number, damping = 14, stiffness = 140) => {
  const f = useCurrentFrame();
  const { fps } = useVideoConfig();
  return spring({ frame: f - from, fps, config: { damping, stiffness, mass: 0.8 } });
};

/** apparition : glisse vers le haut + fondu */
export const Reveal: React.FC<{ at: number; dy?: number; dx?: number; children: React.ReactNode; style?: React.CSSProperties }> = ({
  at,
  dy = 40,
  dx = 0,
  children,
  style,
}) => {
  const s = useSpring(at, 16, 150);
  return (
    <div
      style={{
        opacity: interpolate(s, [0, 0.4], [0, 1], clamp),
        translate: `${interpolate(s, [0, 1], [dx, 0])}px ${interpolate(s, [0, 1], [dy, 0])}px`,
        ...style,
      }}
    >
      {children}
    </div>
  );
};

/* ------------------------------------------------------------------ */
/* Typographie                                                         */
/* ------------------------------------------------------------------ */
export const Title: React.FC<{ size: number; color?: string; weight?: number; children: React.ReactNode; style?: React.CSSProperties }> = ({
  size,
  color = COLORS.text,
  weight = WEIGHT.black,
  children,
  style,
}) => (
  <div style={{ fontFamily: FONT, fontWeight: weight, fontSize: size, lineHeight: 1.08, letterSpacing: "-0.02em", color, ...style }}>{children}</div>
);

export const Accent: React.FC<{ children: React.ReactNode; color?: string }> = ({ children, color = COLORS.orange }) => (
  <span style={{ fontStyle: "italic", fontWeight: WEIGHT.title, color }}>{children}</span>
);

export const Body: React.FC<{ size: number; color?: string; children: React.ReactNode; style?: React.CSSProperties }> = ({
  size,
  color = COLORS.text,
  children,
  style,
}) => <div style={{ fontFamily: FONT, fontWeight: WEIGHT.body, fontSize: size, lineHeight: 1.3, color, ...style }}>{children}</div>;

/* ------------------------------------------------------------------ */
/* Carte, pastille                                                     */
/* ------------------------------------------------------------------ */
export const Card: React.FC<{ children: React.ReactNode; style?: React.CSSProperties }> = ({ children, style }) => (
  <div style={{ background: COLORS.white, borderRadius: RADIUS, boxShadow: SHADOW, ...style }}>{children}</div>
);

export const Pastille: React.FC<{ icon: IconName; size: number; bg?: string; fg?: string }> = ({ icon, size, bg = COLORS.orange, fg = COLORS.white }) => (
  <div style={{ width: size, height: size, borderRadius: size / 2, background: bg, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
    <Icon name={icon} size={size * 0.52} color={fg} />
  </div>
);

/* ------------------------------------------------------------------ */
/* Icônes (traits simples)                                             */
/* ------------------------------------------------------------------ */
export type IconName =
  | "home"
  | "compass"
  | "building"
  | "cube"
  | "camera"
  | "check"
  | "x"
  | "user"
  | "share"
  | "track"
  | "gift"
  | "doc"
  | "users"
  | "star"
  | "key";

const PATHS: Record<IconName, React.ReactNode> = {
  home: <path d="M3 11 L12 4 L21 11 M5.5 9.5 V20 H18.5 V9.5 M10 20 V14 H14 V20" />,
  compass: <path d="M12 3 V6 M12 6 L6 21 M12 6 L18 21 M8 15 H16 M12 6 a1.6 1.6 0 1 0 0.01 0" />,
  building: <path d="M4 21 H20 M6 21 V5 H14 V21 M14 9 H18 V21 M8.5 8 H11.5 M8.5 11.5 H11.5 M8.5 15 H11.5" />,
  cube: <path d="M12 3 L20 7.5 V16.5 L12 21 L4 16.5 V7.5 Z M4 7.5 L12 12 L20 7.5 M12 12 V21" />,
  camera: <path d="M4 8 H8 L9.5 6 H14.5 L16 8 H20 V18 H4 Z M12 10 a3 3 0 1 0 0.01 0" />,
  check: <path d="M5 12.5 L10 17.5 L19.5 7" />,
  x: <path d="M6.5 6.5 L17.5 17.5 M17.5 6.5 L6.5 17.5" />,
  user: <path d="M12 12 a4 4 0 1 0 0.01 0 M4.5 21 c0.8-4 4-6 7.5-6 s6.7 2 7.5 6" />,
  share: <path d="M7 12 a2.5 2.5 0 1 0 0.01 0 M17 6 a2.5 2.5 0 1 0 0.01 0 M17 18 a2.5 2.5 0 1 0 0.01 0 M9.2 10.9 L14.8 7.1 M9.2 13.1 L14.8 16.9" />,
  track: <path d="M4 18 L9 12 L13 15 L20 6 M15 6 H20 V11" />,
  gift: <path d="M4 10 H20 V14 H4 Z M5.5 14 V21 H18.5 V14 M12 10 V21 M12 10 c-2-4-6-4-6-1.5 S10 10 12 10 c2 0 6 1 6-1.5 S14 6 12 10" />,
  doc: <path d="M6 3 H14 L19 8 V21 H6 Z M14 3 V8 H19 M9 13 H16 M9 17 H14" />,
  users: <path d="M9 11 a3.5 3.5 0 1 0 0.01 0 M2.5 20 c0.6-3.4 3.4-5 6.5-5 s5.9 1.6 6.5 5 M16.5 11.5 a2.8 2.8 0 1 0 0.01 0 M17.5 15.2 c2.2 0.4 3.6 2 4 4.8" />,
  star: <path d="M12 3.5 L14.6 9 L20.5 9.6 L16 13.6 L17.3 19.5 L12 16.5 L6.7 19.5 L8 13.6 L3.5 9.6 L9.4 9 Z" />,
  key: <path d="M8 14 a4 4 0 1 0 0.01 0 M11 12 L20 3 M17 6 L19.5 8.5 M15 8 L17 10" />,
};

export const Icon: React.FC<{ name: IconName; size: number; color?: string }> = ({ name, size, color = COLORS.white }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke={color} strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round">
    {PATHS[name]}
  </svg>
);

/* ------------------------------------------------------------------ */
/* easyBear — PNG fournis dans assets/ (aucune déformation)            */
/* ------------------------------------------------------------------ */
export type Pose = "victoire" | "allonge" | "camera360" | "pouce" | "montre";
const FALLBACK = "easybear-camera360.png";

/** fichier de la pose s'il est présent dans assets/, sinon l'ours caméra fourni */
export const bearFile = (pose: Pose) => {
  const wanted = `easybear-${pose}.png`;
  const files = getStaticFiles().map((f) => f.name);
  return files.includes(wanted) ? wanted : FALLBACK;
};

export const Bear: React.FC<{
  pose: Pose;
  size: number; // côté de la boîte carrée qui contient l'image
  enterAt?: number;
  from?: "bottom" | "left" | "right" | "top";
  disk?: boolean; // disque blanc derrière l'ours (fond orange)
  tilt?: number; // rotation de repos (deg)
  style?: React.CSSProperties;
}> = ({ pose, size, enterAt = 0, from = "bottom", disk = false, tilt = 0, style }) => {
  const f = useCurrentFrame();
  const s = useSpring(enterAt, 9, 120);
  const dist = size * 0.9;
  const off = { bottom: [0, dist], top: [0, -dist], left: [-dist, 0], right: [dist, 0] }[from];
  const float = Math.sin((f - enterAt) / 22) * size * 0.012;
  const sway = Math.sin((f - enterAt) / 37) * 1.5;
  return (
    <div
      style={{
        width: size,
        height: size,
        position: "relative",
        opacity: interpolate(s, [0, 0.3], [0, 1], clamp),
        translate: `${interpolate(s, [0, 1], [off[0], 0])}px ${interpolate(s, [0, 1], [off[1], 0]) + float}px`,
        scale: `${interpolate(s, [0, 1], [0.7, 1])}`,
        rotate: `${interpolate(s, [0, 1], [from === "left" ? -14 : 14, 0]) + tilt + sway}deg`,
        transformOrigin: "50% 90%",
        ...style,
      }}
    >
      {disk && (
        <div
          style={{
            position: "absolute",
            left: size * 0.06,
            top: size * 0.06,
            width: size * 0.88,
            height: size * 0.88,
            borderRadius: "50%",
            background: COLORS.white,
            boxShadow: SHADOW,
          }}
        />
      )}
      <Img
        src={staticFile(bearFile(pose))}
        style={{
          position: "absolute",
          left: size * (disk ? 0.12 : 0),
          top: size * (disk ? 0.1 : 0),
          width: size * (disk ? 0.76 : 1),
          height: size * (disk ? 0.8 : 1),
          objectFit: "contain",
        }}
      />
    </div>
  );
};

/* ------------------------------------------------------------------ */
/* Logo officiel (blanc, fond transparent)                             */
/* ------------------------------------------------------------------ */
export const Logo: React.FC<{ width: number; at?: number }> = ({ width, at = 0 }) => {
  const s = useSpring(at, 16, 120);
  return (
    <Img
      src={staticFile("logo-easyvirtual-tours.png")}
      style={{
        width,
        height: (width * 268) / 1360,
        opacity: interpolate(s, [0, 0.4], [0, 1], clamp),
        translate: `0 ${interpolate(s, [0, 1], [20, 0])}px`,
      }}
    />
  );
};

/* ------------------------------------------------------------------ */
/* Puce de liste cochée / barrée                                       */
/* ------------------------------------------------------------------ */
export const ListItem: React.FC<{ text: string; kind: "check" | "x"; at: number; size: number; strikeAt?: number }> = ({ text, kind, at, size, strikeAt }) => {
  const f = useCurrentFrame();
  const strike = strikeAt === undefined ? 0 : interpolate(f, [strikeAt, strikeAt + 10], [0, 1], clamp);
  return (
    <Reveal at={at} dy={20}>
      <div style={{ display: "flex", alignItems: "center", gap: size * 0.5, marginBottom: size * 0.55 }}>
        <Pastille icon={kind} size={size * 1.5} bg={kind === "check" ? COLORS.orange : COLORS.bg2} fg={kind === "check" ? COLORS.white : COLORS.muted} />
        <div style={{ position: "relative", fontFamily: FONT, fontWeight: kind === "check" ? 800 : 500, fontSize: size, color: kind === "check" ? COLORS.text : COLORS.muted }}>
          {text}
          {strikeAt !== undefined && (
            <div style={{ position: "absolute", left: -4, right: -4, top: "54%", height: Math.max(3, size * 0.09), background: COLORS.text, transformOrigin: "left", scale: `${strike} 1`, borderRadius: 2 }} />
          )}
        </div>
      </div>
    </Reveal>
  );
};
