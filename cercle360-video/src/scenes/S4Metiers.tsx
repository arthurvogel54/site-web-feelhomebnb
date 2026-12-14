import React from "react";
import { AbsoluteFill } from "remotion";
import { Bear, Card, IconName, Pastille, Reveal, Title, useLayout } from "../components/kit";
import { COLORS, FONT } from "../theme";
import { sec } from "../timings";
import { voCue } from "../vo";

const METIERS: { icon: IconName; title: string; lines: string[] }[] = [
  { icon: "home", title: "Immobilier", lines: ["Visites virtuelles 360°", "Plans 2D"] },
  { icon: "cube", title: "Rénovation & BIM", lines: ["Relevés", "Maquettes BIM"] },
  { icon: "building", title: "ERP", lines: ["Lieux recevant du public", "Mairies, commerces, hôtels"] },
];

/** 4. Nos 3 métiers — trois cartes qui glissent */
export const S4Metiers: React.FC = () => {
  const { sq } = useLayout();
  return (
    <AbsoluteFill style={{ background: COLORS.bg2 }}>
      <div style={{ position: "absolute", top: sq ? 60 : 100, left: sq ? 60 : 120 }}>
        <Reveal at={sec(0.2)}>
          <Title size={sq ? 64 : 80}>
            Nos <span style={{ color: COLORS.orange }}>3</span> métiers
          </Title>
        </Reveal>
      </div>
      <div
        style={{
          position: "absolute",
          top: sq ? 190 : 290,
          left: sq ? 60 : 120,
          display: "flex",
          flexDirection: sq ? "column" : "row",
          gap: sq ? 20 : 36,
        }}
      >
        {METIERS.map((m, i) => (
          <Reveal key={m.title} at={voCue("metiers", ["l'immobilier", "rénovation", "lieux"][i]) - 4} dx={sq ? 0 : 260} dy={sq ? 60 : 0}>
            <Card style={{ width: sq ? 680 : 440, padding: sq ? "22px 28px" : "40px 38px", display: "flex", flexDirection: sq ? "row" : "column", gap: sq ? 24 : 26, alignItems: sq ? "center" : "flex-start" }}>
              <Pastille icon={m.icon} size={sq ? 76 : 96} />
              <div>
                <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: sq ? 34 : 42, color: COLORS.text, marginBottom: 10 }}>{m.title}</div>
                {m.lines.map((l) => (
                  <div key={l} style={{ fontFamily: FONT, fontWeight: 500, fontSize: sq ? 24 : 28, color: COLORS.muted, lineHeight: 1.4 }}>
                    {l}
                  </div>
                ))}
              </div>
            </Card>
          </Reveal>
        ))}
      </div>
      <div style={{ position: "absolute", right: sq ? 40 : 80, bottom: sq ? 150 : 150 }}>
        <Bear pose="camera360" size={sq ? 300 : 440} enterAt={voCue("metiers", "public")} from="right" />
      </div>
    </AbsoluteFill>
  );
};
