import React from "react";
import { Composition, Folder } from "remotion";
import { Cercle360Explainer } from "./Cercle360Explainer";
import { S1Accroche } from "./scenes/S1Accroche";
import { S2Constat } from "./scenes/S2Constat";
import { S3Gratuit } from "./scenes/S3Gratuit";
import { S4Metiers } from "./scenes/S4Metiers";
import { S5Etapes } from "./scenes/S5Etapes";
import { S6Espace } from "./scenes/S6Espace";
import { S7Niveaux } from "./scenes/S7Niveaux";
import { S8Cta } from "./scenes/S8Cta";
import { FPS } from "./theme";
import { SCENES, TOTAL_FRAMES } from "./timings";

const SCENE_COMPS = [S1Accroche, S2Constat, S3Gratuit, S4Metiers, S5Etapes, S6Espace, S7Niveaux, S8Cta];

export const RemotionRoot: React.FC = () => (
  <>
    <Composition id="Cercle360Explainer" component={Cercle360Explainer} width={1920} height={1080} fps={FPS} durationInFrames={TOTAL_FRAMES} />
    <Composition id="Cercle360Explainer-1x1" component={Cercle360Explainer} width={1080} height={1080} fps={FPS} durationInFrames={TOTAL_FRAMES} />
    <Folder name="Scenes-16x9">
      {SCENES.map((s, i) => (
        <Composition key={s.id} id={`16x9-${s.id}`} component={SCENE_COMPS[i]} width={1920} height={1080} fps={FPS} durationInFrames={s.sec * FPS} />
      ))}
    </Folder>
    <Folder name="Scenes-1x1">
      {SCENES.map((s, i) => (
        <Composition key={s.id} id={`1x1-${s.id}`} component={SCENE_COMPS[i]} width={1080} height={1080} fps={FPS} durationInFrames={s.sec * FPS} />
      ))}
    </Folder>
  </>
);
