import React from "react";
import { Accent, Bear, Frame, Logo, Reveal, Title, useLayout, useSpring } from "../components/kit";
import { COLORS, FONT } from "../theme";
import { SCENES } from "../timings";
import { voCue } from "../vo";

/** 1. Accroche — « jusqu'à 500 € » */
export const S1Accroche: React.FC = () => {
  const { sq } = useLayout();
  const s500 = useSpring(voCue("accroche", "500") - 4, 10, 170);
  return (
    <Frame bg="orange" index={1} total={SCENES.length} kicker="Le club partenaires gratuit">
      <div style={{ display: "grid", gridTemplateColumns: sq ? "1fr" : "1fr 1fr", gridTemplateRows: sq ? "auto 1fr" : "1fr", height: "100%", alignItems: "center", justifyItems: "center", gap: sq ? 0 : 40 }}>
        <div style={{ order: sq ? 2 : 1, width: "100%", textAlign: sq ? "center" : "left", display: "flex", flexDirection: "column", alignItems: sq ? "center" : "flex-start" }}>
          <Logo width={sq ? 360 : 440} at={4} />
          <div style={{ height: sq ? 26 : 44 }} />
          <Reveal at={voCue("accroche", "Vous")}>
            <Title size={sq ? 56 : 72} color={COLORS.white}>
              Vous recommandez déjà des pros.
            </Title>
          </Reveal>
          <Reveal at={voCue("accroche", "Et")} style={{ marginTop: sq ? 14 : 20 }}>
            <Title size={sq ? 40 : 50} color={COLORS.white} weight={800}>
              Et si chaque recommandation <Accent color={COLORS.text}>vous rapportait</Accent>…
            </Title>
          </Reveal>
          <div style={{ marginTop: sq ? 22 : 34, scale: `${s500}`, opacity: s500 > 0.02 ? 1 : 0, transformOrigin: sq ? "center" : "left center" }}>
            <div style={{ display: "inline-flex", alignItems: "baseline", gap: 18, background: COLORS.white, borderRadius: 24, padding: sq ? "14px 30px" : "18px 40px", boxShadow: "0 20px 40px rgba(0,0,0,0.12)" }}>
              <span style={{ fontFamily: FONT, fontWeight: 800, fontStyle: "italic", fontSize: sq ? 30 : 40, color: COLORS.text }}>jusqu&apos;à</span>
              <span style={{ fontFamily: FONT, fontWeight: 900, fontSize: sq ? 76 : 104, color: COLORS.orange, lineHeight: 1 }}>500 €</span>
            </div>
          </div>
        </div>
        <div style={{ order: sq ? 1 : 2 }}>
          <Bear pose="victoire" size={sq ? 300 : 600} enterAt={6} disk />
        </div>
      </div>
    </Frame>
  );
};
