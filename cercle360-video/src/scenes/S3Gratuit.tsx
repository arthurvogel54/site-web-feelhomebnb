import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { Bear, Card, ListItem, Reveal, Title, useLayout } from "../components/kit";
import { COLORS, FONT } from "../theme";
import { sec } from "../timings";
import { voCue } from "../vo";

/** chiffre qui défile comme un compteur puis se pose sur 0 */
const Counter: React.FC<{ size: number }> = ({ size }) => {
  const f = useCurrentFrame();
  const t = interpolate(f, [voCue("gratuit", "100") - 14, voCue("gratuit", "gratuit")], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const eased = 1 - Math.pow(1 - t, 2);
  const pos = 39 * (1 - eased); // défilement rapide qui ralentit et se pose sur 0
  const digit = Math.round(pos) % 10;
  const frac = pos - Math.floor(pos);
  return (
    <div style={{ display: "flex", alignItems: "baseline", fontFamily: FONT, fontWeight: 900, fontSize: size, color: COLORS.orange, lineHeight: 1 }}>
      <div style={{ height: size, overflow: "hidden", position: "relative", width: size * 0.74 }}>
        <div style={{ translate: `0 ${t < 1 ? -frac * size * 0.2 : 0}px` }}>{digit}</div>
      </div>
      <span style={{ marginLeft: size * 0.08 }}>€</span>
    </div>
  );
};

/** 3. La promesse : 100 % gratuit */
export const S3Gratuit: React.FC = () => {
  const { sq, u } = useLayout();
  const f = useCurrentFrame();
  const strikes = [voCue("gratuit", "cotisation"), voCue("gratuit", "d'obligation"), voCue("gratuit", "d'engagement")];
  const col = (title: string, items: string[], ok: boolean, at: number) => (
    <Reveal at={at} dx={ok ? 60 : -60} dy={0}>
      <Card
        style={{
          width: sq ? 450 : 560,
          padding: sq ? "28px 30px 14px" : "40px 44px 22px",
          border: ok ? `4px solid ${COLORS.orange}` : `4px solid transparent`,
          background: ok ? COLORS.white : COLORS.bg2,
          boxShadow: ok ? undefined : "none",
        }}
      >
        <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: sq ? 30 : 38, color: ok ? COLORS.orange : COLORS.muted, marginBottom: sq ? 22 : 30 }}>{title}</div>
        {items.map((it, i) => (
          <ListItem key={it} text={it} kind={ok ? "check" : "x"} at={at + 6 + i * 6} size={sq ? 26 : 32} strikeAt={ok ? undefined : strikes[i]} />
        ))}
      </Card>
    </Reveal>
  );
  return (
    <AbsoluteFill style={{ background: COLORS.white, flexDirection: sq ? "column" : "row", alignItems: "center", justifyContent: "center", gap: sq ? 24 : 70, paddingBottom: sq ? 130 : 110 }}>
      <div style={{ display: "flex", flexDirection: "column", alignItems: sq ? "center" : "flex-start", position: "relative" }}>
        {/* « Le Cercle 360 » pendant la 1re phrase, puis le compteur 0 € */}
        <div style={{ position: "relative", height: sq ? 190 : 300, width: sq ? 520 : 600 }}>
          <div style={{ position: "absolute", inset: 0, display: "flex", flexDirection: "column", justifyContent: "center", alignItems: sq ? "center" : "flex-start", opacity: interpolate(f, [voCue("gratuit", "100") - 18, voCue("gratuit", "100") - 10], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }) }}>
            <Reveal at={voCue("gratuit", "Le")}>
              <Title size={sq ? 76 : 96} style={{ whiteSpace: "nowrap" }}>
                Le Cercle <span style={{ color: COLORS.orange }}>360</span>
              </Title>
            </Reveal>
            <Reveal at={voCue("gratuit", "club")} style={{ marginTop: 12 }}>
              <div style={{ fontFamily: FONT, fontWeight: 800, fontStyle: "italic", fontSize: sq ? 28 : 34, color: COLORS.orange }}>le club partenaires d&apos;easyVirtual.tours</div>
            </Reveal>
          </div>
          <div style={{ position: "absolute", inset: 0, display: "flex", justifyContent: sq ? "center" : "flex-start", alignItems: "center", opacity: interpolate(f, [voCue("gratuit", "100") - 14, voCue("gratuit", "100") - 6], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }) }}>
            <Counter size={sq ? 190 : 300} />
          </div>
        </div>
        <Reveal at={voCue("gratuit", "100")}>
          <Title size={sq ? 46 : 58}>100 % gratuit</Title>
        </Reveal>
        {!sq && (
          <div style={{ marginTop: 20 }}>
            <Bear pose="allonge" size={330} enterAt={voCue("gratuit", "gratuit")} from="left" />
          </div>
        )}
      </div>
      <div style={{ display: "flex", gap: sq ? 20 : 34, alignItems: "stretch" }}>
        {col("Club d'affaires classique", ["Cotisation annuelle", "Réunions obligatoires", "Engagement"], false, voCue("gratuit", "Pas") - 14)}
        {col("Le Cercle 360", ["Gratuit", "Sans engagement", "Juste des avantages"], true, voCue("gratuit", "juste") - 10)}
      </div>
      {sq && (
        <div style={{ position: "absolute", left: 40, top: 40 }}>
          <Bear pose="allonge" size={230} enterAt={voCue("gratuit", "gratuit")} from="left" />
        </div>
      )}
      <div style={{ position: "absolute", top: sq ? 60 : 90, right: sq ? 50 : 110 }}>
        <Reveal at={sec(0.3)}>
          <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: 26 * u, letterSpacing: "0.14em", textTransform: "uppercase", color: COLORS.orange }}>Le Cercle 360</div>
        </Reveal>
      </div>
    </AbsoluteFill>
  );
};
