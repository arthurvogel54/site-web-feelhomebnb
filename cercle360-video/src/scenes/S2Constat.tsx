import React from "react";
import { AbsoluteFill } from "remotion";
import { Accent, Card, IconName, Pastille, Reveal, Title, useLayout } from "../components/kit";
import { COLORS, FONT } from "../theme";
import { sec } from "../timings";

const PROFILS: { icon: IconName; label: string }[] = [
  { icon: "home", label: "Agents immobiliers" },
  { icon: "compass", label: "Architectes & maîtres d'œuvre" },
  { icon: "building", label: "Lieux recevant du public" },
];

/** 2. Le constat — trois pastilles qui apparaissent l'une après l'autre */
export const S2Constat: React.FC = () => {
  const { sq, u } = useLayout();
  return (
    <AbsoluteFill style={{ background: COLORS.bg2, alignItems: "center", justifyContent: "center", paddingBottom: sq ? 130 : 120 }}>
      <div style={{ display: "flex", flexDirection: sq ? "column" : "row", gap: sq ? 18 : 26, marginBottom: sq ? 50 : 80 }}>
        {PROFILS.map((p, i) => (
          <Reveal key={p.label} at={sec(0.4 + i * 1.1)} dy={50}>
            <Card style={{ display: "flex", alignItems: "center", gap: 22, padding: sq ? "20px 30px" : "22px 30px", width: sq ? 720 : undefined }}>
              <Pastille icon={p.icon} size={sq ? 64 : 70} />
              <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: sq ? 32 : 31, color: COLORS.text, whiteSpace: "nowrap" }}>{p.label}</div>
            </Card>
          </Reveal>
        ))}
      </div>
      <div style={{ textAlign: "center", width: sq ? 1000 : 1500 }}>
        <Reveal at={sec(3.6)}>
          <Title size={sq ? 43 : 66}>Chaque semaine, vous croisez des clients</Title>
        </Reveal>
        <Reveal at={sec(4.1)} style={{ marginTop: 10 }}>
          <Title size={sq ? 43 : 66}>
            qui ont besoin de <Accent>visites 360°</Accent>,
          </Title>
        </Reveal>
        <Reveal at={sec(4.6)} style={{ marginTop: 10 }}>
          <Title size={sq ? 43 : 66}>
            de <Accent>plans</Accent> ou de <Accent>relevés BIM</Accent>.
          </Title>
        </Reveal>
      </div>
    </AbsoluteFill>
  );
};
