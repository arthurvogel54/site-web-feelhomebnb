/**
 * Voix off (Camille – Content Creator, ElevenLabs) synchronisée au mot près.
 * Généré à partir d'un alignement forcé texte/voix (Echogarden, moteur DTW).
 * from/to : découpe de la phrase dans assets/voiceover.mp3 (s) ;
 * at : position de la phrase dans sa scène (s) ; words[].t : temps de chaque mot dans la scène (s).
 */
export type VoLine = { scene: string; text: string; at: number; from: number; to: number; words: { w: string; t: number }[] };

export const VO_FILE = "voiceover.mp3";

export const VO_LINES: VoLine[] = [
 {
  "scene": "accroche",
  "text": "Vous recommandez déjà des pros autour de vous.",
  "at": 0.5,
  "from": 0.04,
  "to": 2.04,
  "words": [
   {
    "w": "Vous",
    "t": 0.53
   },
   {
    "w": "recommandez",
    "t": 0.7
   },
   {
    "w": "déjà",
    "t": 1.17
   },
   {
    "w": "des",
    "t": 1.55
   },
   {
    "w": "pros",
    "t": 1.74
   },
   {
    "w": "autour",
    "t": 1.95
   },
   {
    "w": "de",
    "t": 2.14
   },
   {
    "w": "vous",
    "t": 2.23
   }
  ]
 },
 {
  "scene": "accroche",
  "text": "Et si ça vous rapportait ?",
  "at": 2.8,
  "from": 2.36,
  "to": 3.42,
  "words": [
   {
    "w": "Et",
    "t": 2.83
   },
   {
    "w": "si",
    "t": 2.9
   },
   {
    "w": "ça",
    "t": 3.05
   },
   {
    "w": "vous",
    "t": 3.2
   },
   {
    "w": "rapportait",
    "t": 3.31
   }
  ]
 },
 {
  "scene": "constat",
  "text": "Agents immobiliers, architectes, lieux recevant du public :",
  "at": 0.4,
  "from": 3.75,
  "to": 6.74,
  "words": [
   {
    "w": "Agents",
    "t": 0.43
   },
   {
    "w": "immobiliers",
    "t": 0.71
   },
   {
    "w": "architectes",
    "t": 1.44
   },
   {
    "w": "lieux",
    "t": 2.22
   },
   {
    "w": "recevant",
    "t": 2.42
   },
   {
    "w": "du",
    "t": 2.76
   },
   {
    "w": "public",
    "t": 2.93
   }
  ]
 },
 {
  "scene": "constat",
  "text": "vos clients ont besoin de visites 360°, de plans ou de relevés BIM.",
  "at": 3.6,
  "from": 7.0,
  "to": 11.11,
  "words": [
   {
    "w": "vos",
    "t": 3.63
   },
   {
    "w": "clients",
    "t": 3.81
   },
   {
    "w": "ont",
    "t": 4.14
   },
   {
    "w": "besoin",
    "t": 4.19
   },
   {
    "w": "de",
    "t": 4.42
   },
   {
    "w": "visites",
    "t": 4.53
   },
   {
    "w": "360",
    "t": 5.0
   },
   {
    "w": "de",
    "t": 6.28
   },
   {
    "w": "plans",
    "t": 6.46
   },
   {
    "w": "ou",
    "t": 6.81
   },
   {
    "w": "de",
    "t": 6.85
   },
   {
    "w": "relevés",
    "t": 7.03
   },
   {
    "w": "BIM",
    "t": 7.31
   }
  ]
 },
 {
  "scene": "gratuit",
  "text": "Le Cercle 360, c'est le club partenaires d'easyVirtual.tours.",
  "at": 0.2,
  "from": 11.43,
  "to": 15.38,
  "words": [
   {
    "w": "Le",
    "t": 0.23
   },
   {
    "w": "Cercle",
    "t": 0.33
   },
   {
    "w": "360",
    "t": 0.74
   },
   {
    "w": "c'est",
    "t": 1.7
   },
   {
    "w": "le",
    "t": 1.87
   },
   {
    "w": "club",
    "t": 2.06
   },
   {
    "w": "partenaires",
    "t": 2.4
   },
   {
    "w": "d'easyVirtual.tours",
    "t": 2.97
   }
  ]
 },
 {
  "scene": "gratuit",
  "text": "Et il est 100 % gratuit.",
  "at": 4.35,
  "from": 15.62,
  "to": 17.05,
  "words": [
   {
    "w": "Et",
    "t": 4.38
   },
   {
    "w": "il",
    "t": 4.46
   },
   {
    "w": "est",
    "t": 4.6
   },
   {
    "w": "100",
    "t": 4.68
   },
   {
    "w": "%",
    "t": 5.07
   },
   {
    "w": "gratuit",
    "t": 5.34
   }
  ]
 },
 {
  "scene": "gratuit",
  "text": "Pas de cotisation, pas d'obligation, pas d'engagement : juste des avantages.",
  "at": 5.9,
  "from": 17.37,
  "to": 21.36,
  "words": [
   {
    "w": "Pas",
    "t": 5.93
   },
   {
    "w": "de",
    "t": 5.93
   },
   {
    "w": "cotisation",
    "t": 6.07
   },
   {
    "w": "pas",
    "t": 6.91
   },
   {
    "w": "d'obligation",
    "t": 7.02
   },
   {
    "w": "pas",
    "t": 7.89
   },
   {
    "w": "d'engagement",
    "t": 7.96
   },
   {
    "w": "juste",
    "t": 8.78
   },
   {
    "w": "des",
    "t": 9.17
   },
   {
    "w": "avantages",
    "t": 9.3
   }
  ]
 },
 {
  "scene": "metiers",
  "text": "Trois métiers : l'immobilier, la rénovation et le BIM,",
  "at": 0.5,
  "from": 21.7,
  "to": 24.86,
  "words": [
   {
    "w": "Trois",
    "t": 0.53
   },
   {
    "w": "métiers",
    "t": 0.74
   },
   {
    "w": "l'immobilier",
    "t": 1.44
   },
   {
    "w": "la",
    "t": 2.22
   },
   {
    "w": "rénovation",
    "t": 2.32
   },
   {
    "w": "et",
    "t": 2.97
   },
   {
    "w": "le",
    "t": 3.09
   },
   {
    "w": "BIM",
    "t": 3.19
   }
  ]
 },
 {
  "scene": "metiers",
  "text": "et les lieux recevant du public.",
  "at": 3.8,
  "from": 25.01,
  "to": 26.23,
  "words": [
   {
    "w": "et",
    "t": 3.83
   },
   {
    "w": "les",
    "t": 3.93
   },
   {
    "w": "lieux",
    "t": 4.05
   },
   {
    "w": "recevant",
    "t": 4.23
   },
   {
    "w": "du",
    "t": 4.55
   },
   {
    "w": "public",
    "t": 4.7
   }
  ]
 },
 {
  "scene": "etapes",
  "text": "Vous rejoignez le club et recevez votre code partenaire.",
  "at": 0.3,
  "from": 26.74,
  "to": 29.18,
  "words": [
   {
    "w": "Vous",
    "t": 0.33
   },
   {
    "w": "rejoignez",
    "t": 0.47
   },
   {
    "w": "le",
    "t": 0.96
   },
   {
    "w": "club",
    "t": 1.03
   },
   {
    "w": "et",
    "t": 1.28
   },
   {
    "w": "recevez",
    "t": 1.36
   },
   {
    "w": "votre",
    "t": 1.72
   },
   {
    "w": "code",
    "t": 2.02
   },
   {
    "w": "partenaire",
    "t": 2.2
   }
  ]
 },
 {
  "scene": "etapes",
  "text": "Vous recommandez, avec votre code ou depuis votre espace.",
  "at": 5.3,
  "from": 29.58,
  "to": 32.37,
  "words": [
   {
    "w": "Vous",
    "t": 5.33
   },
   {
    "w": "recommandez",
    "t": 5.45
   },
   {
    "w": "avec",
    "t": 6.18
   },
   {
    "w": "votre",
    "t": 6.35
   },
   {
    "w": "code",
    "t": 6.72
   },
   {
    "w": "ou",
    "t": 7.07
   },
   {
    "w": "depuis",
    "t": 7.12
   },
   {
    "w": "votre",
    "t": 7.38
   },
   {
    "w": "espace",
    "t": 7.61
   }
  ]
 },
 {
  "scene": "etapes",
  "text": "Vous suivez chaque recommandation, jusqu'à la contrepartie.",
  "at": 10.3,
  "from": 32.73,
  "to": 35.56,
  "words": [
   {
    "w": "Vous",
    "t": 10.33
   },
   {
    "w": "suivez",
    "t": 10.42
   },
   {
    "w": "chaque",
    "t": 10.76
   },
   {
    "w": "recommandation",
    "t": 11.12
   },
   {
    "w": "jusqu'à",
    "t": 11.93
   },
   {
    "w": "la",
    "t": 12.35
   },
   {
    "w": "contrepartie",
    "t": 12.42
   }
  ]
 },
 {
  "scene": "etapes",
  "text": "Votre contact a moins 10 % sur sa première prestation, et vous êtes récompensé.",
  "at": 15.3,
  "from": 35.87,
  "to": 39.8,
  "words": [
   {
    "w": "Votre",
    "t": 15.33
   },
   {
    "w": "contact",
    "t": 15.57
   },
   {
    "w": "a",
    "t": 15.96
   },
   {
    "w": "moins",
    "t": 16.06
   },
   {
    "w": "10",
    "t": 16.24
   },
   {
    "w": "%",
    "t": 16.45
   },
   {
    "w": "sur",
    "t": 16.75
   },
   {
    "w": "sa",
    "t": 16.88
   },
   {
    "w": "première",
    "t": 17.06
   },
   {
    "w": "prestation",
    "t": 17.33
   },
   {
    "w": "et",
    "t": 18.21
   },
   {
    "w": "vous",
    "t": 18.29
   },
   {
    "w": "êtes",
    "t": 18.44
   },
   {
    "w": "récompensé",
    "t": 18.62
   }
  ]
 },
 {
  "scene": "espace",
  "text": "Tout se suit dans votre espace membre : niveau, recommandations, clients signés.",
  "at": 0.4,
  "from": 40.27,
  "to": 44.16,
  "words": [
   {
    "w": "Tout",
    "t": 0.43
   },
   {
    "w": "se",
    "t": 0.54
   },
   {
    "w": "suit",
    "t": 0.7
   },
   {
    "w": "dans",
    "t": 0.84
   },
   {
    "w": "votre",
    "t": 1.02
   },
   {
    "w": "espace",
    "t": 1.15
   },
   {
    "w": "membre",
    "t": 1.48
   },
   {
    "w": "niveau",
    "t": 2.11
   },
   {
    "w": "recommandations",
    "t": 2.67
   },
   {
    "w": "clients",
    "t": 3.55
   },
   {
    "w": "signés",
    "t": 3.84
   }
  ]
 },
 {
  "scene": "espace",
  "text": "Avec un kit de communication et l'annuaire des membres.",
  "at": 4.6,
  "from": 44.38,
  "to": 46.89,
  "words": [
   {
    "w": "Avec",
    "t": 4.63
   },
   {
    "w": "un",
    "t": 4.91
   },
   {
    "w": "kit",
    "t": 5.08
   },
   {
    "w": "de",
    "t": 5.26
   },
   {
    "w": "communication",
    "t": 5.36
   },
   {
    "w": "et",
    "t": 6.16
   },
   {
    "w": "l'annuaire",
    "t": 6.23
   },
   {
    "w": "des",
    "t": 6.68
   },
   {
    "w": "membres",
    "t": 6.76
   }
  ]
 },
 {
  "scene": "niveaux",
  "text": "Plus vous recommandez, plus vous montez de niveau.",
  "at": 0.4,
  "from": 47.26,
  "to": 49.37,
  "words": [
   {
    "w": "Plus",
    "t": 0.43
   },
   {
    "w": "vous",
    "t": 0.58
   },
   {
    "w": "recommandez",
    "t": 0.72
   },
   {
    "w": "plus",
    "t": 1.55
   },
   {
    "w": "vous",
    "t": 1.72
   },
   {
    "w": "montez",
    "t": 1.89
   },
   {
    "w": "de",
    "t": 2.06
   },
   {
    "w": "niveau",
    "t": 2.19
   }
  ]
 },
 {
  "scene": "cta",
  "text": "Rejoignez le Cercle 360. Gratuit, sans engagement.",
  "at": 0.4,
  "from": 49.72,
  "to": 53.15,
  "words": [
   {
    "w": "Rejoignez",
    "t": 0.43
   },
   {
    "w": "le",
    "t": 0.95
   },
   {
    "w": "Cercle",
    "t": 1.01
   },
   {
    "w": "360",
    "t": 1.34
   },
   {
    "w": "Gratuit",
    "t": 2.48
   },
   {
    "w": "sans",
    "t": 3.0
   },
   {
    "w": "engagement",
    "t": 3.29
   }
  ]
 },
 {
  "scene": "cta",
  "text": "Rendez-vous sur easyvirtual.tours.",
  "at": 4.0,
  "from": 53.36,
  "to": 55.3,
  "words": [
   {
    "w": "Rendez",
    "t": 4.03
   },
   {
    "w": "vous",
    "t": 4.35
   },
   {
    "w": "sur",
    "t": 4.45
   },
   {
    "w": "easyvirtual.tours",
    "t": 4.75
   }
  ]
 }
];

const norm = (s: string) =>
  s
    .toLowerCase()
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[^a-z0-9]/g, "");

/** frame (relative à la scène) où Camille prononce `word` (n-ième occurrence) — 2 frames d'anticipation */
export const voCue = (scene: string, word: string, occurrence = 0) => {
  const n = norm(word);
  const hits = VO_LINES.filter((l) => l.scene === scene).flatMap((l) => l.words.filter((w) => norm(w.w).startsWith(n)));
  const w = hits[occurrence];
  if (!w) throw new Error(`mot « ${word} » introuvable dans la scène ${scene}`);
  return Math.round(w.t * 30) - 2;
};
