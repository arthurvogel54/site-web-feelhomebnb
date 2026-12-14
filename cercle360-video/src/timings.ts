import { FPS } from "./theme";

/** Durées du storyboard (secondes) — total 75 s */
export const SCENES = [
  { id: "accroche", sec: 6 },
  { id: "constat", sec: 8 },
  { id: "gratuit", sec: 10 },
  { id: "metiers", sec: 8 },
  { id: "etapes", sec: 20 },
  { id: "espace", sec: 10 },
  { id: "niveaux", sec: 6 },
  { id: "cta", sec: 7 },
] as const;

export type SceneId = (typeof SCENES)[number]["id"];

/** durée des transitions (frames) : slide / wipe / fade courts */
export const TRANSITION = 12;

/**
 * Durée de chaque séquence dans la <TransitionSeries> : la transition chevauche la scène
 * suivante, on l'ajoute donc à la durée (sauf la dernière) pour que chaque scène démarre
 * exactement au temps du storyboard et que le total reste de 75 s.
 */
export const sceneFrames = (i: number) => SCENES[i].sec * FPS + (i < SCENES.length - 1 ? TRANSITION : 0);
export const sceneStart = (i: number) => SCENES.slice(0, i).reduce((a, s) => a + s.sec * FPS, 0);
export const TOTAL_FRAMES = SCENES.reduce((a, s) => a + s.sec * FPS, 0);

export const sec = (s: number) => Math.round(s * FPS);

/**
 * Sous-titres incrustés (texte de la voix off), en secondes relatives au début de la scène.
 * Le même texte alimente voiceover.txt.
 */
export const CAPTIONS: Record<SceneId, [number, number, string][]> = {
  accroche: [
    [0.6, 2.8, "Vous recommandez déjà des pros autour de vous."],
    [3.0, 5.6, "Et si ça vous rapportait ?"],
  ],
  constat: [
    [0.4, 3.6, "Agents immobiliers, architectes, lieux recevant du public :"],
    [3.8, 7.6, "vos clients ont besoin de visites 360°, de plans ou de relevés BIM."],
  ],
  gratuit: [
    [0.3, 3.6, "Le Cercle 360, c'est le club partenaires d'easyVirtual.tours."],
    [3.8, 5.6, "Et il est 100 % gratuit."],
    [5.8, 9.6, "Pas de cotisation, pas d'obligation, pas d'engagement : juste des avantages."],
  ],
  metiers: [
    [0.4, 4.2, "Trois métiers : l'immobilier, la rénovation et le BIM,"],
    [4.4, 7.6, "et les lieux recevant du public."],
  ],
  etapes: [
    [0.3, 4.6, "Vous rejoignez le club et recevez votre code partenaire."],
    [5.2, 9.6, "Vous recommandez, avec votre code ou depuis votre espace."],
    [10.2, 14.6, "Vous suivez chaque recommandation, jusqu'à la contrepartie."],
    [15.2, 19.6, "Votre contact a −10 % sur sa première prestation, vous êtes récompensé."],
  ],
  espace: [
    [0.3, 4.8, "Tout se suit dans votre espace membre : niveau, recommandations, clients signés."],
    [5.0, 9.6, "Avec un kit de communication et l'annuaire des membres."],
  ],
  niveaux: [[0.3, 5.6, "Plus vous recommandez, plus vous montez de niveau."]],
  cta: [
    [0.4, 3.8, "Rejoignez le Cercle 360. Gratuit, sans engagement."],
    [4.0, 6.6, "Rendez-vous sur easyvirtual.tours."],
  ],
};
