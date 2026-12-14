import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { Card, Frame, Icon, IconName, Pastille, Reveal, useCount, useLayout } from "../components/kit";
import { COLORS, FONT } from "../theme";
import { SCENES } from "../timings";
import { voCue } from "../vo";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

const GainCard: React.FC<{ icon: IconName; who: string; pre: string; value: React.ReactNode; sub: string; at: number; win: number; sq: boolean }> = ({ icon, who, pre, value, sub, at, win, sq }) => {
  const f = useCurrentFrame();
  const pulse = 1 + 0.03 * Math.sin(interpolate(f, [win, win + 12], [0, Math.PI], clamp));
  return (
    <Reveal at={at} dy={50} style={{ height: "100%" }}>
      <Card style={{ height: "100%", padding: sq ? "24px 28px" : "46px 50px", display: "flex", flexDirection: "column", alignItems: "center", textAlign: "center", justifyContent: "center", scale: `${pulse}` }}>
        <Pastille icon={icon} size={sq ? 70 : 100} />
        <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: sq ? 18 : 22, letterSpacing: "0.14em", textTransform: "uppercase", color: COLORS.muted, marginTop: sq ? 12 : 22 }}>{who}</div>
        <div style={{ fontFamily: FONT, fontWeight: 800, fontStyle: "italic", fontSize: sq ? 26 : 34, color: COLORS.text, marginTop: sq ? 6 : 14 }}>{pre}</div>
        <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: sq ? 92 : 150, color: COLORS.orange, lineHeight: 1, fontVariantNumeric: "tabular-nums" }}>{value}</div>
        <div style={{ fontFamily: FONT, fontWeight: 500, fontSize: sq ? 20 : 26, color: COLORS.text, marginTop: sq ? 6 : 14 }}>{sub}</div>
        <div style={{ marginTop: sq ? 10 : 22, opacity: interpolate(f, [win, win + 8], [0, 1], clamp), display: "flex", alignItems: "center", gap: 10, fontFamily: FONT, fontWeight: 800, fontSize: sq ? 18 : 22, color: COLORS.orange }}>
          <Icon name="check" size={sq ? 22 : 28} color={COLORS.orange} /> Gagnant
        </div>
      </Card>
    </Reveal>
  );
};

/** 4. Les gains — jusqu'à 500 € pour vous, −10 % pour votre contact */
export const S4Gains: React.FC = () => {
  const { sq } = useLayout();
  const c500 = voCue("gains", "500");
  const v500 = useCount(500, c500 - 6, 16);
  const v10 = useCount(10, voCue("gains", "10") - 4, 10);
  const win = voCue("gains", "Tout");
  return (
    <Frame bg="orange" index={4} total={SCENES.length} kicker="Vos gains" title={<>Recommandez : <span style={{ color: COLORS.text, fontStyle: "italic", fontWeight: 800 }}>tout le monde y gagne</span></>} titleSq={<span style={{ color: COLORS.text, fontStyle: "italic", fontWeight: 800 }}>Tout le monde y gagne</span>} titleAt={win - 6}>
      <div style={{ display: "grid", gridTemplateColumns: sq ? "1fr" : "1fr 120px 1fr", gridTemplateRows: sq ? "1fr 50px 1fr" : "1fr", gap: sq ? 6 : 24, height: "100%", alignItems: "center" }}>
        <GainCard icon="gift" who="Vous" pre="jusqu'à" value={`${v500} €`} sub="d'avoirs ou de commissions" at={c500 - 12} win={win} sq={sq} />
        <Reveal at={voCue("gains", "Et") - 4} dy={0} style={{ display: "flex", justifyContent: "center" }}>
          <div style={{ width: sq ? 50 : 96, height: sq ? 50 : 96, borderRadius: "50%", background: COLORS.white, color: COLORS.orange, display: "flex", alignItems: "center", justifyContent: "center", fontFamily: FONT, fontWeight: 900, fontSize: sq ? 36 : 64, boxShadow: "0 12px 28px rgba(0,0,0,0.12)" }}>+</div>
        </Reveal>
        <GainCard icon="user" who="Votre contact" pre="il économise" value={`−${v10} %`} sub="sur sa première prestation" at={voCue("gains", "contact") - 8} win={win} sq={sq} />
      </div>
    </Frame>
  );
};
