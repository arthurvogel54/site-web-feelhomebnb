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
  "text": "Vous recommandez déjà des pros à vos clients.",
  "at": 0.4,
  "from": 0.03,
  "to": 2.09,
  "words": [
   {
    "w": "Vous",
    "t": 0.43
   },
   {
    "w": "recommandez",
    "t": 0.6
   },
   {
    "w": "déjà",
    "t": 1.08
   },
   {
    "w": "des",
    "t": 1.46
   },
   {
    "w": "pros",
    "t": 1.66
   },
   {
    "w": "à",
    "t": 1.84
   },
   {
    "w": "vos",
    "t": 1.91
   },
   {
    "w": "clients",
    "t": 2.06
   }
  ]
 },
 {
  "scene": "accroche",
  "text": "Et si chaque recommandation vous rapportait jusqu'à 500 euros ?",
  "at": 2.75,
  "from": 2.38,
  "to": 5.32,
  "words": [
   {
    "w": "Et",
    "t": 2.78
   },
   {
    "w": "si",
    "t": 2.85
   },
   {
    "w": "chaque",
    "t": 3.06
   },
   {
    "w": "recommandation",
    "t": 3.37
   },
   {
    "w": "vous",
    "t": 3.99
   },
   {
    "w": "rapportait",
    "t": 4.12
   },
   {
    "w": "jusqu'à",
    "t": 4.5
   },
   {
    "w": "500",
    "t": 4.83
   },
   {
    "w": "euros",
    "t": 5.32
   }
  ]
 },
 {
  "scene": "constat",
  "text": "Agents immobiliers, architectes, lieux recevant du public :",
  "at": 0.4,
  "from": 5.7,
  "to": 8.76,
  "words": [
   {
    "w": "Agents",
    "t": 0.43
   },
   {
    "w": "immobiliers",
    "t": 0.69
   },
   {
    "w": "architectes",
    "t": 1.43
   },
   {
    "w": "lieux",
    "t": 2.3
   },
   {
    "w": "recevant",
    "t": 2.49
   },
   {
    "w": "du",
    "t": 2.84
   },
   {
    "w": "public",
    "t": 2.99
   }
  ]
 },
 {
  "scene": "constat",
  "text": "vos clients ont besoin de visites 360°, de plans ou de relevés BIM.",
  "at": 3.75,
  "from": 9.06,
  "to": 13.25,
  "words": [
   {
    "w": "vos",
    "t": 3.78
   },
   {
    "w": "clients",
    "t": 3.9
   },
   {
    "w": "ont",
    "t": 4.16
   },
   {
    "w": "besoin",
    "t": 4.25
   },
   {
    "w": "de",
    "t": 4.52
   },
   {
    "w": "visites",
    "t": 4.62
   },
   {
    "w": "360",
    "t": 5.12
   },
   {
    "w": "de",
    "t": 6.45
   },
   {
    "w": "plans",
    "t": 6.62
   },
   {
    "w": "ou",
    "t": 6.87
   },
   {
    "w": "de",
    "t": 7.02
   },
   {
    "w": "relevés",
    "t": 7.22
   },
   {
    "w": "BIM",
    "t": 7.51
   }
  ]
 },
 {
  "scene": "gratuit",
  "text": "Le Cercle 360, c'est le club partenaires d'easyVirtual.tours.",
  "at": 0.4,
  "from": 13.58,
  "to": 17.5,
  "words": [
   {
    "w": "Le",
    "t": 0.43
   },
   {
    "w": "Cercle",
    "t": 0.53
   },
   {
    "w": "360",
    "t": 0.89
   },
   {
    "w": "c'est",
    "t": 1.89
   },
   {
    "w": "le",
    "t": 2.07
   },
   {
    "w": "club",
    "t": 2.29
   },
   {
    "w": "partenaires",
    "t": 2.54
   },
   {
    "w": "d'easyVirtual.tours",
    "t": 3.14
   }
  ]
 },
 {
  "scene": "gratuit",
  "text": "Cent pour cent gratuit : pas de cotisation, pas d'obligation, pas d'engagement.",
  "at": 4.6,
  "from": 17.8,
  "to": 21.83,
  "words": [
   {
    "w": "Cent",
    "t": 4.63
   },
   {
    "w": "pour",
    "t": 4.93
   },
   {
    "w": "cent",
    "t": 5.04
   },
   {
    "w": "gratuit",
    "t": 5.19
   },
   {
    "w": "pas",
    "t": 5.92
   },
   {
    "w": "de",
    "t": 5.96
   },
   {
    "w": "cotisation",
    "t": 6.04
   },
   {
    "w": "pas",
    "t": 6.93
   },
   {
    "w": "d'obligation",
    "t": 7.04
   },
   {
    "w": "pas",
    "t": 7.96
   },
   {
    "w": "d'engagement",
    "t": 8.02
   }
  ]
 },
 {
  "scene": "gains",
  "text": "Vous gagnez jusqu'à 500 euros.",
  "at": 0.4,
  "from": 22.24,
  "to": 23.7,
  "words": [
   {
    "w": "Vous",
    "t": 0.43
   },
   {
    "w": "gagnez",
    "t": 0.56
   },
   {
    "w": "jusqu'à",
    "t": 0.69
   },
   {
    "w": "500",
    "t": 1.04
   },
   {
    "w": "euros",
    "t": 1.5
   }
  ]
 },
 {
  "scene": "gains",
  "text": "Et votre contact économise 10 % sur sa première prestation.",
  "at": 2.1,
  "from": 23.89,
  "to": 26.89,
  "words": [
   {
    "w": "Et",
    "t": 2.13
   },
   {
    "w": "votre",
    "t": 2.19
   },
   {
    "w": "contact",
    "t": 2.46
   },
   {
    "w": "économise",
    "t": 2.82
   },
   {
    "w": "10",
    "t": 3.46
   },
   {
    "w": "%",
    "t": 3.6
   },
   {
    "w": "sur",
    "t": 3.93
   },
   {
    "w": "sa",
    "t": 4.04
   },
   {
    "w": "première",
    "t": 4.24
   },
   {
    "w": "prestation",
    "t": 4.49
   }
  ]
 },
 {
  "scene": "gains",
  "text": "Tout le monde y gagne.",
  "at": 5.4,
  "from": 27.2,
  "to": 28.04,
  "words": [
   {
    "w": "Tout",
    "t": 5.43
   },
   {
    "w": "le",
    "t": 5.78
   },
   {
    "w": "monde",
    "t": 5.78
   },
   {
    "w": "y",
    "t": 5.78
   },
   {
    "w": "gagne",
    "t": 5.81
   }
  ]
 },
 {
  "scene": "metiers",
  "text": "Nos trois métiers : l'immobilier, la rénovation et le BIM, et les lieux recevant du public.",
  "at": 0.4,
  "from": 28.36,
  "to": 33.22,
  "words": [
   {
    "w": "Nos",
    "t": 0.43
   },
   {
    "w": "trois",
    "t": 0.57
   },
   {
    "w": "métiers",
    "t": 0.78
   },
   {
    "w": "l'immobilier",
    "t": 1.5
   },
   {
    "w": "la",
    "t": 2.29
   },
   {
    "w": "rénovation",
    "t": 2.4
   },
   {
    "w": "et",
    "t": 3.05
   },
   {
    "w": "le",
    "t": 3.17
   },
   {
    "w": "BIM",
    "t": 3.26
   },
   {
    "w": "et",
    "t": 3.93
   },
   {
    "w": "les",
    "t": 3.98
   },
   {
    "w": "lieux",
    "t": 4.11
   },
   {
    "w": "recevant",
    "t": 4.33
   },
   {
    "w": "du",
    "t": 4.67
   },
   {
    "w": "public",
    "t": 4.83
   }
  ]
 },
 {
  "scene": "etapes",
  "text": "Vous rejoignez le club et recevez votre code partenaire.",
  "at": 0.6,
  "from": 33.62,
  "to": 36.13,
  "words": [
   {
    "w": "Vous",
    "t": 0.63
   },
   {
    "w": "rejoignez",
    "t": 0.76
   },
   {
    "w": "le",
    "t": 1.18
   },
   {
    "w": "club",
    "t": 1.37
   },
   {
    "w": "et",
    "t": 1.62
   },
   {
    "w": "recevez",
    "t": 1.71
   },
   {
    "w": "votre",
    "t": 2.06
   },
   {
    "w": "code",
    "t": 2.38
   },
   {
    "w": "partenaire",
    "t": 2.56
   }
  ]
 },
 {
  "scene": "etapes",
  "text": "Vous recommandez un contact, en partageant votre code.",
  "at": 4.0,
  "from": 36.5,
  "to": 38.83,
  "words": [
   {
    "w": "Vous",
    "t": 4.03
   },
   {
    "w": "recommandez",
    "t": 4.12
   },
   {
    "w": "un",
    "t": 4.52
   },
   {
    "w": "contact",
    "t": 4.64
   },
   {
    "w": "en",
    "t": 5.23
   },
   {
    "w": "partageant",
    "t": 5.36
   },
   {
    "w": "votre",
    "t": 5.72
   },
   {
    "w": "code",
    "t": 6.03
   }
  ]
 },
 {
  "scene": "etapes",
  "text": "Vous suivez son avancement, jusqu'à la signature.",
  "at": 7.4,
  "from": 39.15,
  "to": 41.49,
  "words": [
   {
    "w": "Vous",
    "t": 7.43
   },
   {
    "w": "suivez",
    "t": 7.49
   },
   {
    "w": "son",
    "t": 7.83
   },
   {
    "w": "avancement",
    "t": 8.06
   },
   {
    "w": "jusqu'à",
    "t": 8.63
   },
   {
    "w": "la",
    "t": 9.01
   },
   {
    "w": "signature",
    "t": 9.12
   }
  ]
 },
 {
  "scene": "etapes",
  "text": "Et vous êtes récompensé.",
  "at": 10.8,
  "from": 41.73,
  "to": 43.0,
  "words": [
   {
    "w": "Et",
    "t": 10.83
   },
   {
    "w": "vous",
    "t": 10.91
   },
   {
    "w": "êtes",
    "t": 11.09
   },
   {
    "w": "récompensé",
    "t": 11.38
   }
  ]
 },
 {
  "scene": "site",
  "text": "Tout se passe sur notre site : votre espace membre, vos recommandations, vos gains et votre kit de communication.",
  "at": 0.4,
  "from": 43.39,
  "to": 49.06,
  "words": [
   {
    "w": "Tout",
    "t": 0.43
   },
   {
    "w": "se",
    "t": 0.51
   },
   {
    "w": "passe",
    "t": 0.7
   },
   {
    "w": "sur",
    "t": 0.9
   },
   {
    "w": "notre",
    "t": 0.96
   },
   {
    "w": "site",
    "t": 1.23
   },
   {
    "w": "votre",
    "t": 1.85
   },
   {
    "w": "espace",
    "t": 2.03
   },
   {
    "w": "membre",
    "t": 2.33
   },
   {
    "w": "vos",
    "t": 2.92
   },
   {
    "w": "recommandations",
    "t": 3.1
   },
   {
    "w": "vos",
    "t": 4.1
   },
   {
    "w": "gains",
    "t": 4.28
   },
   {
    "w": "et",
    "t": 4.63
   },
   {
    "w": "votre",
    "t": 4.69
   },
   {
    "w": "kit",
    "t": 5.03
   },
   {
    "w": "de",
    "t": 5.23
   },
   {
    "w": "communication",
    "t": 5.33
   }
  ]
 },
 {
  "scene": "niveaux",
  "text": "Plus vous recommandez, plus vous montez de niveau, jusqu'à partenaire cadre.",
  "at": 0.4,
  "from": 49.47,
  "to": 53.13,
  "words": [
   {
    "w": "Plus",
    "t": 0.43
   },
   {
    "w": "vous",
    "t": 0.57
   },
   {
    "w": "recommandez",
    "t": 0.74
   },
   {
    "w": "plus",
    "t": 1.58
   },
   {
    "w": "vous",
    "t": 1.76
   },
   {
    "w": "montez",
    "t": 1.88
   },
   {
    "w": "de",
    "t": 2.12
   },
   {
    "w": "niveau",
    "t": 2.23
   },
   {
    "w": "jusqu'à",
    "t": 2.74
   },
   {
    "w": "partenaire",
    "t": 3.17
   },
   {
    "w": "cadre",
    "t": 3.67
   }
  ]
 },
 {
  "scene": "cta",
  "text": "Rejoignez le Cercle 360. Gratuit, sans engagement.",
  "at": 0.4,
  "from": 53.44,
  "to": 57.03,
  "words": [
   {
    "w": "Rejoignez",
    "t": 0.43
   },
   {
    "w": "le",
    "t": 0.89
   },
   {
    "w": "Cercle",
    "t": 0.98
   },
   {
    "w": "360",
    "t": 1.34
   },
   {
    "w": "Gratuit",
    "t": 2.61
   },
   {
    "w": "sans",
    "t": 3.16
   },
   {
    "w": "engagement",
    "t": 3.44
   }
  ]
 },
 {
  "scene": "cta",
  "text": "Rendez-vous sur easyvirtual.tours.",
  "at": 4.2,
  "from": 57.26,
  "to": 59.2,
  "words": [
   {
    "w": "Rendez",
    "t": 4.23
   },
   {
    "w": "vous",
    "t": 4.56
   },
   {
    "w": "sur",
    "t": 4.67
   },
   {
    "w": "easyvirtual.tours",
    "t": 4.99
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
