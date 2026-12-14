import React from "react";
import { Card, Frame, IconName, Illu, Pastille, Reveal, useLayout } from "../components/kit";
import { COLORS, FONT } from "../theme";
import { SCENES } from "../timings";
import { voCue } from "../vo";

const PROFILS: { icon: IconName; label: string; who: string; needs: [string, string][] }[] = [
  { icon: "home", label: "Agents immobiliers", who: "Agences, mandataires, diagnostiqueurs", needs: [["Visites 360°", "visites"], ["Plans 2D", "plans"]] },
  { icon: "compass", label: "Architectes & maîtres d'œuvre", who: "Rénovation, aménagement, bâtiment", needs: [["Relevés BIM", "relevés"], ["Plans", "plans"]] },
  { icon: "building", label: "Lieux recevant du public", who: "Hôtels, mairies, écoles, commerces", needs: [["Visites 360°", "visites"], ["Plans", "plans"]] },
];
const CUES = ["Agents", "architectes", "lieux"];

/** 2. Le constat — trois profils, trois besoins */
export const S2Constat: React.FC = () => {
  const { sq } = useLayout();
  return (
    <Frame bg="white" index={2} total={SCENES.length} kicker="Vos clients" title={<>Vos clients ont besoin <span style={{ color: COLORS.orange }}>de nous</span></>}>
      <div style={{ display: "grid", gridTemplateColumns: sq ? "1fr" : "repeat(3, 1fr)", gap: sq ? 18 : 36, height: "100%" }}>
        {PROFILS.map((p, i) => (
          <Reveal key={p.label} at={voCue("constat", CUES[i]) - 4} dy={50} style={{ height: "100%" }}>
            <Card style={{ height: "100%", padding: sq ? "20px 26px" : "44px 40px", display: "flex", flexDirection: sq ? "row" : "column", alignItems: sq ? "center" : "flex-start", gap: sq ? 22 : 0 }}>
              {sq && <Pastille icon={p.icon} size={74} />}
              {!sq && <Illu icon={p.icon} size={120} style={{ width: "100%", height: 230, flexShrink: 0 }} />}
              <div style={{ flex: 1, display: "flex", flexDirection: "column", width: "100%" }}>
                <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: sq ? 30 : 38, color: COLORS.text, marginTop: sq ? 0 : 28, lineHeight: 1.1 }}>{p.label}</div>
                <div style={{ fontFamily: FONT, fontWeight: 500, fontSize: sq ? 20 : 24, color: COLORS.muted, marginTop: 8 }}>{p.who}</div>
                <div style={{ marginTop: sq ? 12 : "auto", paddingTop: sq ? 0 : 24, borderTop: sq ? "none" : `2px solid ${COLORS.line}` }}>
                  {!sq && <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 18, letterSpacing: "0.14em", textTransform: "uppercase", color: COLORS.muted, marginBottom: 14 }}>Leur besoin</div>}
                  <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
                    {p.needs.map(([n, c]) => (
                      <Reveal key={n} at={voCue("constat", c) - 2} dy={14}>
                        <div style={{ background: COLORS.orange, color: COLORS.white, borderRadius: 999, padding: sq ? "6px 16px" : "10px 22px", fontFamily: FONT, fontWeight: 800, fontSize: sq ? 20 : 26 }}>{n}</div>
                      </Reveal>
                    ))}
                  </div>
                </div>
              </div>
            </Card>
          </Reveal>
        ))}
      </div>
    </Frame>
  );
};
