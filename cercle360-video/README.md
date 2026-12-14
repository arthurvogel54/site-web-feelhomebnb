# Le Cercle 360 — vidéo explicative

Club partenaires gratuit d'easyVirtual.tours (franchise VGL 360 · Nancy·Metz et Narbonne·Carcassonne).
Remotion (React + TypeScript), 30 i/s, 75 s, sous-titres incrustés.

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
- `src/timings.ts` : durées des 8 scènes, transitions (12 images), sous-titres (= texte de `voiceover.txt`).
- `src/scenes/S1…S8` : une scène = un composant ; mise en page 16:9 ou carrée selon le format.
- `src/components/kit.tsx` : easyBear, logo, cartes, pastilles, icônes, révélations.

## Fichiers dans `assets/`
- `logo-easyvirtual-tours.png` : logo officiel (blanc).
- `easybear-<pose>.png` : easyBear par pose — `victoire`, `allonge`, `camera360`, `pouce`, `montre`.
  **Seule la pose `camera360` est présente aujourd'hui** : les autres poses l'utilisent en attendant.
  Déposer les PNG manquants sous ces noms exacts suffit, sans toucher au code (affichés sans déformation).
- `music.mp3` (optionnel) : piste libre de droits, ajoutée automatiquement avec fondu d'entrée et de sortie.
- `fonts/` : Montserrat (Google Fonts, licence OFL), chargée en local pour un rendu sans réseau.
