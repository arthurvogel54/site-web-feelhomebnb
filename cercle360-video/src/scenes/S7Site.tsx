import React from "react";
import { Img, interpolate, staticFile, useCurrentFrame } from "remotion";
import { Bear, Browser, Frame, IconName, Pastille, Reveal, useLayout } from "../components/kit";
import { COLORS, FONT } from "../theme";
import { SCENES } from "../timings";
import { voCue } from "../vo";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

// zones repérées sur la capture de l'espace membre (px CSS, page de 1440 px de large)
const GAINS = { x: 1043, y: 358, w: 240, h: 180 };
const RECOS = { x: 732, y: 645, w: 551, h: 345 };

const ITEMS: { icon: IconName; label: string; cue: string }[] = [
  { icon: "user", label: "Espace membre", cue: "espace" },
  { icon: "share", label: "Recommandations", cue: "recommandations" },
  { icon: "gift", label: "Vos gains", cue: "gains" },
  { icon: "doc", label: "Kit de communication", cue: "kit" },
];

/** 7. La plateforme — l'interface réelle du site */
export const S7Site: React.FC = () => {
  const f = useCurrentFrame();
  const { sq } = useLayout();
  const bw = sq ? 936 : 1010;
  const bh = sq ? 560 : 640;
  const k = bw / 1440; // échelle px CSS → écran
  const cEsp = voCue("site", "espace");
  const cReco = voCue("site", "recommandations");
  const cGain = voCue("site", "gains");
  const cKit = voCue("site", "kit");
  const espOp = interpolate(f, [cEsp - 8, cEsp], [0, 1], clamp);
  const kitOp = interpolate(f, [cKit - 8, cKit], [0, 1], clamp);
  const scroll =
    560 * ease(interpolate(f, [cReco - 6, cReco + 12], [0, 1], clamp)) - 560 * ease(interpolate(f, [cGain - 8, cGain + 8], [0, 1], clamp));
  const homeScroll = interpolate(f, [0, cEsp], [0, 60], clamp);
  const ring = (r: typeof GAINS, from: number, to: number) => {
    const op = interpolate(f, [from, from + 6, to - 6, to], [0, 1, 1, 0], clamp);
    return (
      <div
        style={{
          position: "absolute",
          left: r.x * k - 8,
          top: (r.y - scroll) * k - 8,
          width: r.w * k + 16,
          height: r.h * k + 16,
          border: `5px solid ${COLORS.orange}`,
          borderRadius: 18,
          opacity: op,
          boxShadow: "0 0 0 9999px rgba(31,31,31,0.25)",
        }}
      />
    );
  };
  const activeIdx = ITEMS.reduce((a, it, i) => (f >= voCue("site", it.cue) - 4 ? i : a), -1);
  const list = (
    <div style={{ display: "grid", gridTemplateColumns: sq ? "1fr 1fr" : "1fr", gap: sq ? 12 : 18, alignContent: "center", height: "100%" }}>
      {ITEMS.map((it, i) => (
        <Reveal key={it.label} at={voCue("site", it.cue) - 6} dx={-30} dy={0}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 14,
              background: COLORS.white,
              borderRadius: 18,
              padding: sq ? "12px 16px" : "16px 18px",
              boxShadow: "0 8px 22px rgba(31,31,31,0.08)",
              border: `3px solid ${i === activeIdx ? COLORS.orange : "transparent"}`,
            }}
          >
            <Pastille icon={it.icon} size={sq ? 44 : 52} />
            <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: sq ? 19 : 21, color: COLORS.text, lineHeight: 1.15 }}>{it.label}</div>
          </div>
        </Reveal>
      ))}
    </div>
  );
  const browser = (
    <Reveal at={4} dy={50}>
      <Browser width={bw} height={bh} url="easyvirtual.tours/cercle-360">
        <Img src={staticFile("site/accueil.jpg")} style={{ position: "absolute", left: 0, top: -homeScroll * k, width: bw }} />
        <Img src={staticFile("site/espace.jpg")} style={{ position: "absolute", left: 0, top: -scroll * k, width: bw, opacity: espOp }} />
        {ring(RECOS, cReco + 10, cGain - 6)}
        {ring(GAINS, cGain + 6, cKit - 4)}
        <Img src={staticFile("site/ressources.jpg")} style={{ position: "absolute", left: 0, top: 0, width: bw, opacity: kitOp }} />
      </Browser>
    </Reveal>
  );
  return (
    <Frame bg="grey" index={7} total={SCENES.length} kicker="La plateforme" title={<>Tout se passe <span style={{ color: COLORS.orange }}>sur le site</span></>}>
      {sq ? (
        <div style={{ display: "flex", flexDirection: "column", gap: 18, height: "100%" }}>
          {browser}
          <div style={{ flex: 1 }}>{list}</div>
        </div>
      ) : (
        <div style={{ display: "grid", gridTemplateColumns: "330px 1010px 1fr", gap: 30, height: "100%", alignItems: "center" }}>
          {list}
          {browser}
          <div style={{ display: "flex", justifyContent: "center", alignItems: "flex-end", height: "100%" }}>
            <Bear pose="montre" size={300} enterAt={voCue("site", "site") - 4} from="right" />
          </div>
        </div>
      )}
    </Frame>
  );
};
