# Le Cercle 360 — vidéo explicative

Club partenaires gratuit d'easyVirtual.tours (franchise VGL 360 · Nancy·Metz et Narbonne·Carcassonne).
Remotion (React + TypeScript), 30 i/s, 74 s, 9 scènes, voix off de Camille synchronisée au mot près, musique originale.

| Composition | Format | Sortie |
| --- | --- | --- |
| `Cercle360Explainer` | 1920×1080 | `out/cercle360-16x9.mp4` |
| `Cercle360Explainer-1x1` | 1080×1080 | `out/cercle360-1x1.mp4` |

```bash
npm install
npm run studio        # relecture dans Remotion Studio (dossiers Scenes-16x9 / Scenes-1x1)
npm run render        # rend les deux formats dans out/
```

## Structure
- `src/theme.ts` : couleurs, police (Montserrat, chargée depuis `assets/fonts`), rayons, ombres.
- `src/timings.ts` : durées des 9 scènes et transitions (12 images).
- `src/scenes/S1…S9` : accroche (jusqu'à 500 €), clients, gratuit, gains (500 € / −10 % pour le contact),
  métiers, 4 étapes, le site, niveaux, appel à l'action. Mise en page 16:9 ou carrée selon le format.
- `src/components/kit.tsx` : grille commune (`Frame` : marges, titre, pied de page identiques partout),
  navigateur (`Browser`), illustrations (`Illu`), easyBear, logo, cartes, pastilles, icônes.

## Fichiers dans `assets/`
- `logo-easyvirtual-tours.png` : logo officiel (blanc).
- `easybear-<pose>.webp` : easyBear par pose — `victoire`, `allonge`, `camera360`, `pouce`, `montre`, `photo`
  (affichés sans déformation, sur disque blanc sur les fonds orange).
- `site/*.jpg` : captures de la plateforme Le Cercle 360 (accueil, espace membre, ressources) montrées dans la scène 7.
- `voiceover.mp3` : voix off (ElevenLabs, voix « Camille – Content Creator »). Synchro dans `src/vo.ts`
  (alignement forcé texte/voix) : chaque phrase est posée dans sa scène, les apparitions à l'écran
  sont calées sur les mots (`voCue`).
- `music.mp3` + `sfx.mp3` : musique originale libre de droits et bruitages, composés par
  `scripts/compose_music.py` (repères dans `scripts/cues-cercle360.json`). La musique baisse
  automatiquement sous la voix, avec fondus d'entrée et de sortie.
- `fonts/` : Montserrat (Google Fonts, licence OFL), chargée en local pour un rendu sans réseau.
