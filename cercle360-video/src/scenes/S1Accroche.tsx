import React from "react";
import { AbsoluteFill } from "remotion";
import { Accent, Bear, Logo, Reveal, Title, useLayout } from "../components/kit";
import { COLORS } from "../theme";
import { sec } from "../timings";
import { voCue } from "../vo";

/** 1. Accroche — fond orange, easyBear « victoire » en rebond */
export const S1Accroche: React.FC = () => {
  const { sq, u } = useLayout();
  return (
    <AbsoluteFill style={{ background: COLORS.orange }}>
      <div style={{ position: "absolute", top: sq ? 60 : 70, left: 0, right: 0, display: "flex", justifyContent: "center" }}>
        <Logo width={sq ? 420 : 480} at={2} />
      </div>
      <AbsoluteFill
        style={{
          flexDirection: sq ? "column" : "row",
          alignItems: "center",
          justifyContent: "center",
          gap: sq ? 10 : 80,
          paddingTop: sq ? 150 : 60,
          paddingBottom: sq ? 150 : 120,
        }}
      >
        <Bear pose="victoire" size={sq ? 400 : 560} enterAt={sec(0.3)} disk />
        <div style={{ width: sq ? 920 : 900, textAlign: sq ? "center" : "left" }}>
          <Reveal at={voCue("accroche", "Vous")}>
            <Title size={84 * u} color={COLORS.white}>
              Vous recommandez déjà des pros.
            </Title>
          </Reveal>
          <Reveal at={voCue("accroche", "Et")} style={{ marginTop: 26 * u }}>
            <Title size={84 * u} color={COLORS.white}>
              Et si ça vous <Accent color={COLORS.text}>rapportait</Accent> ?
            </Title>
          </Reveal>
        </div>
      </AbsoluteFill>
    </AbsoluteFill>
  );
};
