import React from "react";
import { AbsoluteFill } from "remotion";
import { Bear, Logo, Reveal, Title, useLayout } from "../components/kit";
import { COLORS, FONT } from "../theme";
import { sec } from "../timings";
import { voCue } from "../vo";

/** 8. Appel à l'action — fond orange, logo, easyBear « montre » */
export const S8Cta: React.FC = () => {
  const { sq, u } = useLayout();
  return (
    <AbsoluteFill style={{ background: COLORS.orange }}>
      <div style={{ position: "absolute", top: sq ? 60 : 80, left: 0, right: 0, display: "flex", justifyContent: "center" }}>
        <Logo width={sq ? 460 : 560} at={2} />
      </div>
      <AbsoluteFill style={{ flexDirection: sq ? "column" : "row", alignItems: "center", justifyContent: "center", gap: sq ? 10 : 80, paddingTop: sq ? 170 : 120, paddingBottom: sq ? 170 : 150 }}>
        <Bear pose="montre" size={sq ? 330 : 500} enterAt={sec(0.4)} disk from="left" />
        <div style={{ textAlign: sq ? "center" : "left", display: "flex", flexDirection: "column", alignItems: sq ? "center" : "flex-start" }}>
          <Reveal at={voCue("cta", "Rejoignez")}>
            <Title size={80 * u} color={COLORS.white}>
              Rejoignez le Cercle 360.
            </Title>
          </Reveal>
          <Reveal at={voCue("cta", "Gratuit")} style={{ marginTop: 14 }}>
            <Title size={64 * u} color={COLORS.text} weight={800} style={{ fontStyle: "italic" }}>
              Gratuit. Sans engagement.
            </Title>
          </Reveal>
          <Reveal at={voCue("cta", "easyvirtual") - 4} style={{ marginTop: 34 * u }}>
            <div style={{ background: COLORS.white, color: COLORS.text, borderRadius: 999, padding: `${22 * u}px ${48 * u}px`, fontFamily: FONT, fontWeight: 900, fontSize: 52 * u }}>
              easyvirtual.tours
            </div>
          </Reveal>
        </div>
      </AbsoluteFill>
      <div style={{ position: "absolute", left: 0, right: 0, bottom: sq ? 110 : 120, textAlign: "center" }}>
        <Reveal at={voCue("cta", "easyvirtual") + 18} dy={10}>
          <div style={{ fontFamily: FONT, fontWeight: 500, fontSize: 24 * u, color: COLORS.white, opacity: 0.85 }}>
            Nancy·Metz · Narbonne·Carcassonne… et bientôt partout en France.
          </div>
        </Reveal>
      </div>
    </AbsoluteFill>
  );
};
