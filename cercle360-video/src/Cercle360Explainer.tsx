import React from "react";
import { AbsoluteFill, Audio, getStaticFiles, interpolate, Sequence, staticFile } from "remotion";
import { TransitionPresentation, TransitionSeries, linearTiming } from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";
import { slide } from "@remotion/transitions/slide";
import { wipe } from "@remotion/transitions/wipe";
import { S1Accroche } from "./scenes/S1Accroche";
import { S2Constat } from "./scenes/S2Constat";
import { S3Gratuit } from "./scenes/S3Gratuit";
import { S4Gains } from "./scenes/S4Gains";
import { S5Metiers } from "./scenes/S5Metiers";
import { S6Etapes } from "./scenes/S6Etapes";
import { S7Site } from "./scenes/S7Site";
import { S8Niveaux } from "./scenes/S8Niveaux";
import { S9Cta } from "./scenes/S9Cta";
import { COLORS, FPS } from "./theme";
import { SCENES, sceneFrames, sceneStart, TOTAL_FRAMES, TRANSITION } from "./timings";
import { VO_FILE, VO_LINES } from "./vo";

export const COMPONENTS = [S1Accroche, S2Constat, S3Gratuit, S4Gains, S5Metiers, S6Etapes, S7Site, S8Niveaux, S9Cta];

// transitions courtes et sobres entre scènes (12 frames)
const PRESENTATIONS: TransitionPresentation<any>[] = [
  wipe({ direction: "from-left" }),
  slide({ direction: "from-right" }),
  wipe({ direction: "from-left" }),
  fade(),
  slide({ direction: "from-right" }),
  slide({ direction: "from-right" }),
  fade(),
  wipe({ direction: "from-left" }),
];

/* ------------------------------------------------------------------ */
/* Son : voix off (Camille), musique originale, bruitages              */
/* ------------------------------------------------------------------ */
const has = (name: string) => getStaticFiles().some((f) => f.name === name);

// phrases de la voix posées sur la timeline globale (frames)
const VOICE = VO_LINES.map((l) => {
  const i = SCENES.findIndex((s) => s.id === l.scene);
  const at = sceneStart(i) + Math.round(l.at * FPS);
  return { ...l, atF: at, endF: at + Math.round((l.to - l.from) * FPS) };
});

const MIX = { musicAlone: 0.55, musicUnderVoice: 0.16, sfx: 0.4, voice: 1 };

// volume de la musique image par image : baisse sous la voix, lissée sur ~0,3 s, fondus début/fin
const MUSIC_VOL = (() => {
  const speaking = new Uint8Array(TOTAL_FRAMES + 1);
  for (const v of VOICE) for (let f = Math.max(0, v.atF - 3); f <= Math.min(TOTAL_FRAMES, v.endF + 6); f++) speaking[f] = 1;
  const r = 9;
  const vol = new Float32Array(TOTAL_FRAMES + 1);
  for (let f = 0; f <= TOTAL_FRAMES; f++) {
    let n = 0;
    for (let k = -r; k <= r; k++) n += speaking[Math.min(TOTAL_FRAMES, Math.max(0, f + k))];
    const sp = n / (2 * r + 1);
    const fade = Math.min(1, f / (FPS * 1.2), (TOTAL_FRAMES - f) / (FPS * 2));
    vol[f] = Math.max(0, fade) * (MIX.musicAlone + (MIX.musicUnderVoice - MIX.musicAlone) * sp);
  }
  return vol;
})();

const Sound: React.FC = () => (
  <>
    {has("music.mp3") && <Audio src={staticFile("music.mp3")} volume={(f) => MUSIC_VOL[Math.min(TOTAL_FRAMES, Math.max(0, Math.round(f)))]} />}
    {has("sfx.mp3") && <Audio src={staticFile("sfx.mp3")} volume={MIX.sfx} />}
    {has(VO_FILE) &&
      VOICE.map((v, i) => (
        <Sequence key={i} from={v.atF} durationInFrames={v.endF - v.atF + 2} name={`voix ${v.scene} ${i}`} layout="none">
          <Audio src={staticFile(VO_FILE)} trimBefore={Math.round(v.from * FPS)} trimAfter={Math.round(v.to * FPS)} volume={MIX.voice} />
        </Sequence>
      ))}
  </>
);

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
    <Sound />
  </AbsoluteFill>
);
