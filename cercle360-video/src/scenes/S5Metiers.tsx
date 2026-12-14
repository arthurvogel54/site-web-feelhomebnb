import React from "react";
import { Bear, Card, Frame, IconName, Pastille, Reveal, useLayout } from "../components/kit";
import { COLORS, FONT } from "../theme";
import { SCENES } from "../timings";
import { voCue } from "../vo";

const METIERS: { icon: IconName; k: string; title: string; items: string[]; cue: string }[] = [
  { icon: "home", k: "Immobilier", title: "Visites virtuelles 360°", items: ["Agences et mandataires", "Diagnostiqueurs, home stagers", "Photographes, courtiers"], cue: "l'immobilier" },
  { icon: "cube", k: "Rénovation & BIM", title: "Relevés et plans BIM", items: ["Architectes, maîtres d'œuvre", "Architectes d'intérieur", "Entreprises du bâtiment"], cue: "rénovation" },
  { icon: "building", k: "Lieux recevant du public", title: "Visites pour se montrer", items: ["Hôtels, campings, domaines", "Écoles, salles de réception", "Mairies, commerces"], cue: "lieux" },
];

/** 5. Nos 3 métiers */
export const S5Metiers: React.FC = () => {
  const { sq } = useLayout();
  return (
    <Frame bg="white" index={5} total={SCENES.length} kicker="Nos métiers" title={<>Trois métiers, <span style={{ color: COLORS.orange }}>un même réseau</span></>} titleSq={<>3 métiers, <span style={{ color: COLORS.orange }}>un même réseau</span></>}>
      <div style={{ position: "absolute", right: 0, top: sq ? -150 : -230, zIndex: 0 }}>
        <Bear pose="camera360" size={sq ? 150 : 220} enterAt={voCue("metiers", "Nos")} from="right" />
      </div>
      <div style={{ display: "grid", gridTemplateColumns: sq ? "1fr" : "repeat(3, 1fr)", gap: sq ? 16 : 36, height: "100%", position: "relative" }}>
        {METIERS.map((m) => (
          <Reveal key={m.k} at={voCue("metiers", m.cue) - 6} dx={sq ? 0 : 120} dy={sq ? 40 : 0} style={{ height: "100%" }}>
            {sq ? (
              <Card style={{ height: "100%", padding: "18px 26px", display: "flex", flexDirection: "row", gap: 22, alignItems: "center" }}>
                <Pastille icon={m.icon} size={70} />
                <div>
                  <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 17, letterSpacing: "0.14em", textTransform: "uppercase", color: COLORS.orange }}>{m.k}</div>
                  <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 28, color: COLORS.text, marginTop: 6, lineHeight: 1.1 }}>{m.title}</div>
                  <div style={{ marginTop: 8 }}>
                    {m.items.slice(0, 2).map((it) => (
                      <div key={it} style={{ display: "flex", alignItems: "center", gap: 12, fontFamily: FONT, fontWeight: 500, fontSize: 19, color: COLORS.text, padding: "2px 0" }}>
                        <span style={{ width: 10, height: 10, borderRadius: 5, background: COLORS.orange, flexShrink: 0 }} />
                        {it}
                      </div>
                    ))}
                  </div>
                </div>
              </Card>
            ) : (
              <Card style={{ height: "100%", overflow: "hidden", display: "flex", flexDirection: "column" }}>
                <div style={{ background: COLORS.orange, padding: "40px 40px 36px", height: 300, boxSizing: "border-box", position: "relative", overflow: "hidden" }}>
                  <div style={{ position: "absolute", right: -60, top: -60, width: 220, height: 220, borderRadius: "50%", background: "rgba(255,255,255,0.12)" }} />
                  <Pastille icon={m.icon} size={96} bg={COLORS.white} fg={COLORS.orange} />
                  <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 20, letterSpacing: "0.14em", textTransform: "uppercase", color: "rgba(255,255,255,0.85)", marginTop: 26 }}>{m.k}</div>
                  <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: 36, color: COLORS.white, marginTop: 6, lineHeight: 1.1 }}>{m.title}</div>
                </div>
                <div style={{ flex: 1, display: "flex", flexDirection: "column", justifyContent: "center", padding: "10px 40px" }}>
                  {m.items.map((it, j) => (
                    <div key={it} style={{ display: "flex", alignItems: "center", gap: 14, fontFamily: FONT, fontWeight: 600, fontSize: 26, color: COLORS.text, padding: "16px 0", borderTop: j ? `2px solid ${COLORS.line}` : "none" }}>
                      <span style={{ width: 12, height: 12, borderRadius: 6, background: COLORS.orange, flexShrink: 0 }} />
                      {it}
                    </div>
                  ))}
                </div>
              </Card>
            )}
          </Reveal>
        ))}
      </div>
    </Frame>
  );
};
