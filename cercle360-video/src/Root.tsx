import React from "react";
import { Composition, Folder } from "remotion";
import { Cercle360Explainer, COMPONENTS } from "./Cercle360Explainer";
import { FPS } from "./theme";
import { SCENES, TOTAL_FRAMES } from "./timings";

export const RemotionRoot: React.FC = () => (
  <>
    <Composition id="Cercle360Explainer" component={Cercle360Explainer} width={1920} height={1080} fps={FPS} durationInFrames={TOTAL_FRAMES} />
    <Composition id="Cercle360Explainer-1x1" component={Cercle360Explainer} width={1080} height={1080} fps={FPS} durationInFrames={TOTAL_FRAMES} />
    <Folder name="Scenes-16x9">
      {SCENES.map((s, i) => (
        <Composition key={s.id} id={`16x9-${s.id}`} component={COMPONENTS[i]} width={1920} height={1080} fps={FPS} durationInFrames={Math.round(s.sec * FPS)} />
      ))}
    </Folder>
    <Folder name="Scenes-1x1">
      {SCENES.map((s, i) => (
        <Composition key={s.id} id={`1x1-${s.id}`} component={COMPONENTS[i]} width={1080} height={1080} fps={FPS} durationInFrames={Math.round(s.sec * FPS)} />
      ))}
    </Folder>
  </>
);
