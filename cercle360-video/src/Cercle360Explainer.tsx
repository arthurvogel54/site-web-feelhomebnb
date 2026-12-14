import React from "react";
import { AbsoluteFill, Audio, getStaticFiles, interpolate, staticFile, useCurrentFrame } from "remotion";
import { TransitionPresentation, TransitionSeries, linearTiming } from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";
import { slide } from "@remotion/transitions/slide";
import { wipe } from "@remotion/transitions/wipe";
import { useLayout } from "./components/kit";
import { S1Accroche } from "./scenes/S1Accroche";
import { S2Constat } from "./scenes/S2Constat";
import { S3Gratuit } from "./scenes/S3Gratuit";
import { S4Metiers } from "./scenes/S4Metiers";
import { S5Etapes } from "./scenes/S5Etapes";
import { S6Espace } from "./scenes/S6Espace";
import { S7Niveaux } from "./scenes/S7Niveaux";
import { S8Cta } from "./scenes/S8Cta";
import { COLORS, FONT, FPS } from "./theme";
import { CAPTIONS, SCENES, sceneFrames, sceneStart, TOTAL_FRAMES, TRANSITION } from "./timings";

/** sous-titres incrustés désactivés : la voix off porte le message (passer à true pour les réafficher) */
const SHOW_SUBTITLES = false;

const COMPONENTS = [S1Accroche, S2Constat, S3Gratuit, S4Metiers, S5Etapes, S6Espace, S7Niveaux, S8Cta];

// transition à la sortie de chaque scène (nette, 12 frames)
// eslint-disable-next-line @typescript-eslint/no-explicit-any
const PRESENTATIONS: TransitionPresentation<any>[] = [
  wipe({ direction: "from-left" }),
  slide({ direction: "from-right" }),
  slide({ direction: "from-right" }),
  fade(),
  slide({ direction: "from-right" }),
  slide({ direction: "from-right" }),
  wipe({ direction: "from-left" }),
];

/** sous-titres incrustés : la vidéo se comprend sans le son */
const Subtitles: React.FC = () => {
  const f = useCurrentFrame();
  const { sq } = useLayout();
  const t = f / FPS;
  let text = "";
  let a = 0;
  let b = 0;
  SCENES.forEach((s, i) => {
    const start = sceneStart(i) / FPS;
    for (const [c0, c1, txt] of CAPTIONS[s.id]) {
      if (t >= start + c0 && t < start + c1) {
        text = txt;
        a = start + c0;
        b = start + c1;
      }
    }
  });
  if (!text) return null;
  const op = Math.min(interpolate(t, [a, a + 0.15], [0, 1]), interpolate(t, [b - 0.15, b], [1, 0]));
  return (
    <div style={{ position: "absolute", left: 0, right: 0, bottom: sq ? 34 : 44, display: "flex", justifyContent: "center", opacity: op }}>
      <div
        style={{
          maxWidth: sq ? 940 : 1500,
          background: COLORS.text,
          color: COLORS.white,
          fontFamily: FONT,
          fontWeight: 500,
          fontSize: sq ? 28 : 34,
          lineHeight: 1.3,
          textAlign: "center",
          padding: sq ? "10px 22px" : "12px 28px",
          borderRadius: 14,
        }}
      >
        {text}
      </div>
    </div>
  );
};

/** musique libre de droits optionnelle : assets/music.mp3, fondu d'entrée et de sortie */
const Music: React.FC = () => {
  const has = getStaticFiles().some((f) => f.name === "music.mp3");
  if (!has) return null;
  return (
    <Audio
      src={staticFile("music.mp3")}
      volume={(f) =>
        0.5 *
        interpolate(f, [0, FPS * 1.5, TOTAL_FRAMES - FPS * 2, TOTAL_FRAMES], [0, 1, 1, 0], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        })
      }
    />
  );
};

export const Cercle360Explainer: React.FC = () => (
  <AbsoluteFill style={{ background: COLORS.white }}>
    <TransitionSeries>
      {SCENES.map((s, i) => {
        const Comp = COMPONENTS[i];
        return (
          <React.Fragment key={s.id}>
            <TransitionSeries.Sequence durationInFrames={sceneFrames(i)} name={s.id}>
              <Comp />
            </TransitionSeries.Sequence>
            {i < SCENES.length - 1 && (
              <TransitionSeries.Transition presentation={PRESENTATIONS[i]} timing={linearTiming({ durationInFrames: TRANSITION })} />
            )}
          </React.Fragment>
        );
      })}
    </TransitionSeries>
    {SHOW_SUBTITLES && <Subtitles />}
    <Music />
  </AbsoluteFill>
);
