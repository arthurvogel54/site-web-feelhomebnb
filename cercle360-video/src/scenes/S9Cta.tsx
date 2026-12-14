import React from "react";
import { Bear, Frame, Logo, Reveal, Title, useLayout } from "../components/kit";
import { COLORS, FONT } from "../theme";
import { SCENES } from "../timings";
import { voCue } from "../vo";

const TOWNS = ["Nancy", "Metz", "Narbonne", "Carcassonne"];

/** 9. Appel à l'action */
export const S9Cta: React.FC = () => {
  const { sq } = useLayout();
  return (
    <Frame bg="orange" index={9} total={SCENES.length} kicker="Rejoindre le club">
      <div style={{ display: "grid", gridTemplateColumns: sq ? "1fr" : "1fr 1fr", gridTemplateRows: sq ? "auto 1fr" : "1fr", height: "100%", alignItems: "center", justifyItems: "center", gap: sq ? 0 : 40 }}>
        <div style={{ order: sq ? 2 : 1, width: "100%", display: "flex", flexDirection: "column", alignItems: sq ? "center" : "flex-start", textAlign: sq ? "center" : "left" }}>
          <Logo width={sq ? 340 : 440} at={2} />
          <div style={{ height: sq ? 20 : 40 }} />
          <Reveal at={voCue("cta", "Rejoignez")}>
            <Title size={sq ? 56 : 76} color={COLORS.white}>
              Rejoignez le Cercle 360.
            </Title>
          </Reveal>
          <Reveal at={voCue("cta", "Gratuit")} style={{ marginTop: 12 }}>
            <Title size={sq ? 40 : 54} color={COLORS.text} weight={800} style={{ fontStyle: "italic" }}>
              Gratuit. Sans engagement.
            </Title>
          </Reveal>
          <Reveal at={voCue("cta", "easyvirtual") - 4} style={{ marginTop: sq ? 22 : 34 }}>
            <div style={{ background: COLORS.white, color: COLORS.text, borderRadius: 999, padding: sq ? "16px 36px" : "20px 48px", fontFamily: FONT, fontWeight: 900, fontSize: sq ? 38 : 50 }}>easyvirtual.tours</div>
          </Reveal>
          <Reveal at={voCue("cta", "easyvirtual") + 10} dy={14} style={{ marginTop: sq ? 20 : 30 }}>
            <div style={{ display: "flex", flexWrap: "wrap", gap: 10, justifyContent: sq ? "center" : "flex-start" }}>
              {TOWNS.map((t) => (
                <span key={t} style={{ background: COLORS.white, color: COLORS.orange, fontFamily: FONT, fontWeight: 800, fontSize: sq ? 18 : 22, borderRadius: 999, padding: "7px 18px" }}>
                  {t}
                </span>
              ))}
              <span style={{ color: COLORS.white, fontFamily: FONT, fontWeight: 500, fontSize: sq ? 18 : 22, borderRadius: 999, padding: "5px 16px", border: "2px solid rgba(255,255,255,0.7)" }}>et bientôt partout en France</span>
            </div>
          </Reveal>
        </div>
        <div style={{ order: sq ? 1 : 2 }}>
          <Bear pose="montre" size={sq ? 290 : 560} enterAt={4} disk from="right" />
        </div>
      </div>
    </Frame>
  );
};
