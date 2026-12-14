import { Config } from "@remotion/cli/config";

// Les fichiers fournis (logo, PNG easyBear, musique optionnelle) vivent dans assets/
Config.setPublicDir("./assets");
Config.setVideoImageFormat("jpeg");
Config.setJpegQuality(95);
Config.setOverwriteOutput(true);
// Navigateur headless local si l'environnement n'a pas accès au téléchargement de Remotion
if (process.env.REMOTION_BROWSER) Config.setBrowserExecutable(process.env.REMOTION_BROWSER);
