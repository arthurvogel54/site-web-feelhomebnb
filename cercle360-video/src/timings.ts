import { FPS } from "./theme";

/**
 * Durées des scènes (secondes), calées sur la voix de Camille avec des respirations.
 * Total ≈ 74 s.
 */
export const SCENES = [
  { id: "accroche", sec: 6.5, label: "Le Cercle 360" },
  { id: "constat", sec: 8.5, label: "Vos clients" },
  { id: "gratuit", sec: 9.5, label: "100 % gratuit" },
  { id: "gains", sec: 7.5, label: "Vos gains" },
  { id: "metiers", sec: 6.5, label: "Nos métiers" },
  { id: "etapes", sec: 14, label: "Comment ça marche" },
  { id: "site", sec: 8.5, label: "La plateforme" },
  { id: "niveaux", sec: 5.5, label: "Les niveaux" },
  { id: "cta", sec: 7.5, label: "Rejoindre" },
] as const;

export type SceneId = (typeof SCENES)[number]["id"];

/** durée des transitions (frames) : slide / wipe / fade courts */
export const TRANSITION = 12;

const F = (s: number) => Math.round(s * FPS);
/** durée de chaque séquence dans la <TransitionSeries> (la transition chevauche la scène suivante) */
export const sceneFrames = (i: number) => F(SCENES[i].sec) + (i < SCENES.length - 1 ? TRANSITION : 0);
export const sceneStart = (i: number) => SCENES.slice(0, i).reduce((a, s) => a + F(s.sec), 0);
export const TOTAL_FRAMES = SCENES.reduce((a, s) => a + F(s.sec), 0);
export const sceneIndex = (id: SceneId) => SCENES.findIndex((s) => s.id === id);

export const sec = (s: number) => Math.round(s * FPS);
