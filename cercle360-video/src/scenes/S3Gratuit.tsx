import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { Bear, Card, Frame, Icon, Reveal, useLayout } from "../components/kit";
import { COLORS, FONT } from "../theme";
import { SCENES } from "../timings";
import { voCue } from "../vo";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;
const ROWS: [string, string, string, string][] = [
  ["Pour entrer", "Une cotisation", "Gratuit", "cotisation"],
  ["Votre temps", "Présence attendue", "Aucune obligation", "d'obligation"],
  ["Votre liberté", "Engagement annuel", "Sans engagement", "d'engagement"],
];

/** 3. La promesse : 100 % gratuit */
export const S3Gratuit: React.FC = () => {
  const { sq } = useLayout();
  const f = useCurrentFrame();
  const t = interpolate(f, [voCue("gratuit", "Cent") - 16, voCue("gratuit", "gratuit")], [0, 1], clamp);
  const digit = Math.round(39 * (1 - (1 - Math.pow(1 - t, 2)))) % 10;
  const show = interpolate(f, [voCue("gratuit", "Cent") - 16, voCue("gratuit", "Cent") - 8], [0, 1], clamp);
  return (
    <Frame bg="grey" index={3} total={SCENES.length} kicker="100 % gratuit" title={<>Un club d&apos;affaires, <span style={{ color: COLORS.orange }}>sans la facture</span></>}>
      <div style={{ display: "grid", gridTemplateColumns: sq ? "1fr" : "1fr 1fr", gridTemplateRows: sq ? "300px 1fr" : "1fr", gap: sq ? 18 : 36, height: "100%" }}>
        {/* carte 0 € */}
        <Reveal at={6} dy={40} style={{ height: "100%" }}>
          <div style={{ height: "100%", borderRadius: 24, background: COLORS.orange, position: "relative", overflow: "hidden", padding: sq ? "26px 32px" : "44px 48px", color: COLORS.white }}>
            <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: sq ? 18 : 22, letterSpacing: "0.14em", textTransform: "uppercase" }}>Le Cercle 360</div>
            <div style={{ fontFamily: FONT, fontWeight: 800, fontStyle: "italic", fontSize: sq ? 24 : 32, marginTop: 8, opacity: interpolate(f, [voCue("gratuit", "club"), voCue("gratuit", "club") + 8], [0, 1], clamp) }}>le club partenaires d&apos;easyVirtual.tours</div>
            <div style={{ display: "flex", alignItems: "baseline", gap: sq ? 12 : 20, marginTop: sq ? 6 : 26, opacity: show, fontFamily: FONT, fontWeight: 900, lineHeight: 1 }}>
              <span style={{ fontSize: sq ? 130 : 230, width: sq ? 92 : 160, display: "inline-block" }}>{digit}</span>
              <span style={{ fontSize: sq ? 130 : 230 }}>€</span>
            </div>
            <Reveal at={voCue("gratuit", "gratuit")} dy={16}>
              <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: sq ? 30 : 40, lineHeight: 1.2, position: "relative", zIndex: 2 }}>de cotisation.{sq ? " " : <br />}100 % gratuit.</div>
            </Reveal>
            <div style={{ position: "absolute", right: sq ? 10 : 20, bottom: sq ? -30 : -10 }}>
              <Bear pose="allonge" size={sq ? 230 : 340} enterAt={voCue("gratuit", "gratuit")} from="right" />
            </div>
          </div>
        </Reveal>
        {/* comparatif */}
        <Reveal at={voCue("gratuit", "Cent") - 4} dx={60} dy={0} style={{ height: "100%" }}>
          <Card style={{ height: "100%", padding: sq ? "20px 26px" : "40px 44px", display: "flex", flexDirection: "column", justifyContent: "center" }}>
            <div style={{ display: "grid", gridTemplateColumns: sq ? "0.7fr 1fr 1fr" : "170px 1fr 1fr", gap: 14, alignItems: "end", marginBottom: sq ? 12 : 20 }}>
              <div />
              <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: sq ? 19 : 22, color: COLORS.muted }}>Club d&apos;affaires classique</div>
              <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: sq ? 21 : 24, color: COLORS.white, background: COLORS.orange, borderRadius: 14, padding: sq ? "6px 12px" : "10px 16px" }}>Le Cercle 360</div>
            </div>
            {ROWS.map(([lab, bad, good, cue]) => {
              const c = voCue("gratuit", cue);
              const strike = interpolate(f, [c, c + 10], [0, 1], clamp);
              return (
                <div key={lab} style={{ display: "grid", gridTemplateColumns: sq ? "0.7fr 1fr 1fr" : "170px 1fr 1fr", gap: 14, alignItems: "center", padding: sq ? "22px 0" : "24px 0", borderTop: `2px solid ${COLORS.line}` }}>
                  <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: sq ? 21 : 22, color: COLORS.muted }}>{lab}</div>
                  <div style={{ position: "relative", fontFamily: FONT, fontWeight: 500, fontSize: sq ? 22 : 23, color: COLORS.muted, justifySelf: "start", whiteSpace: "nowrap" }}>
                    {bad}
                    <div style={{ position: "absolute", left: -4, right: -4, top: "52%", height: 4, background: COLORS.text, transformOrigin: "left", scale: `${strike} 1` }} />
                  </div>
                  <div style={{ display: "flex", alignItems: "center", gap: 10, opacity: strike, fontFamily: FONT, fontWeight: 900, fontSize: sq ? 23 : 25, color: COLORS.text, lineHeight: 1.15 }}>
                    <div style={{ width: sq ? 28 : 36, height: sq ? 28 : 36, borderRadius: 18, background: COLORS.orange, display: "flex", alignItems: "center", justifyContent: "center", flexShrink: 0 }}>
                      <Icon name="check" size={sq ? 18 : 24} />
                    </div>
                    {good}
                  </div>
                </div>
              );
            })}
          </Card>
        </Reveal>
      </div>
    </Frame>
  );
};
