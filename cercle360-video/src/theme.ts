import { continueRender, delayRender, staticFile } from "remotion";

/** Charte Cercle 360 / easyVirtual.tours */
export const COLORS = {
  orange: "#ff6600",
  white: "#ffffff",
  text: "#1f1f1f",
  bg2: "#f4f4f4",
  muted: "#7a7a7a",
  line: "#e6e6e6",
};

/**
 * Montserrat (Google Fonts, licence OFL) chargée depuis assets/fonts : le rendu ne dépend pas
 * du réseau. Romain variable (500 / 800 / 900) + italique 800.
 */
export const FONT = "Montserrat, sans-serif";
if (typeof document !== "undefined") {
  const handle = delayRender("Montserrat");
  const faces = [
    new FontFace("Montserrat", `url(${staticFile("fonts/Montserrat.woff2")}) format('woff2')`, { weight: "100 900", style: "normal" }),
    new FontFace("Montserrat", `url(${staticFile("fonts/Montserrat-Italic.woff2")}) format('woff2')`, { weight: "100 900", style: "italic" }),
  ];
  Promise.all(faces.map((f) => f.load()))
    .then((loaded) => {
      loaded.forEach((f) => (document.fonts as unknown as { add: (x: FontFace) => void }).add(f));
      continueRender(handle);
    })
    .catch(() => continueRender(handle));
}

export const WEIGHT = { body: 500, title: 800, black: 900 } as const;

export const RADIUS = 24;
export const SHADOW = "0 14px 40px rgba(31,31,31,0.10), 0 2px 8px rgba(31,31,31,0.06)";

export const FPS = 30;
