import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { Bear, Card, ListItem, Reveal, Title, useLayout } from "../components/kit";
import { COLORS, FONT } from "../theme";
import { sec } from "../timings";

/** chiffre qui défile comme un compteur puis se pose sur 0 */
const Counter: React.FC<{ size: number }> = ({ size }) => {
  const f = useCurrentFrame();
  const t = interpolate(f, [sec(0.4), sec(2.2)], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const eased = 1 - Math.pow(1 - t, 3);
  const pos = 9 * (1 - eased); // 9 → 0 en ralentissant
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
  const strike0 = sec(4.2);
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
          <ListItem key={it} text={it} kind={ok ? "check" : "x"} at={at + 6 + i * 6} size={sq ? 26 : 32} strikeAt={ok ? undefined : strike0 + i * 8} />
        ))}
      </Card>
    </Reveal>
  );
  return (
    <AbsoluteFill style={{ background: COLORS.white, flexDirection: sq ? "column" : "row", alignItems: "center", justifyContent: "center", gap: sq ? 24 : 70, paddingBottom: sq ? 130 : 110 }}>
      <div style={{ display: "flex", flexDirection: "column", alignItems: sq ? "center" : "flex-start", position: "relative" }}>
        <Counter size={sq ? 190 : 300} />
        <Reveal at={sec(2.4)}>
          <Title size={sq ? 46 : 58}>100 % gratuit</Title>
        </Reveal>
        {!sq && (
          <div style={{ marginTop: 20 }}>
            <Bear pose="allonge" size={330} enterAt={sec(2.8)} from="left" />
          </div>
        )}
      </div>
      <div style={{ display: "flex", gap: sq ? 20 : 34, alignItems: "stretch" }}>
        {col("Club d'affaires classique", ["Cotisation annuelle", "Réunions obligatoires", "Engagement"], false, sec(3.2))}
        {col("Le Cercle 360", ["Gratuit", "Sans engagement", "Juste des avantages"], true, sec(5.6))}
      </div>
      {sq && (
        <div style={{ position: "absolute", left: 40, top: 40 }}>
          <Bear pose="allonge" size={230} enterAt={sec(2.8)} from="left" />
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
