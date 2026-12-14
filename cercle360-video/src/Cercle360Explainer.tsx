import React from "react";
import { AbsoluteFill, Audio, getStaticFiles, interpolate, Sequence, staticFile, useCurrentFrame } from "remotion";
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
import { VO_FILE, VO_LINES } from "./vo";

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
    {SHOW_SUBTITLES && <Subtitles />}
    <Sound />
  </AbsoluteFill>
);
