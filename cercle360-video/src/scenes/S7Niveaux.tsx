import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { Pastille, Reveal, Title, useLayout } from "../components/kit";
import { COLORS, FONT } from "../theme";
import { sec } from "../timings";

const LEVELS = [
  { name: "Invité", sub: "" },
  { name: "Membre", sub: "" },
  { name: "Ambassadeur", sub: "3 clients signés" },
  { name: "Partenaire cadre", sub: "20 projets / an" },
];

/** 7. Les niveaux — escalier de 4 marches */
export const S7Niveaux: React.FC = () => {
  const f = useCurrentFrame();
  const { sq } = useLayout();
  const stepW = sq ? 230 : 330;
  const stepH = sq ? 110 : 130;
  const left0 = sq ? 80 : 300;
  const base = sq ? 900 : 900;
  // la pastille monte d'une marche toutes les ~1,1 s
  const pos = interpolate(f, [sec(0.8), sec(1.6), sec(1.9), sec(2.7), sec(3.0), sec(3.8)], [0, 1, 1, 2, 2, 3], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const k = Math.floor(pos);
  const t = pos - k;
  const hop = Math.sin(t * Math.PI) * (sq ? 60 : 80);
  const x = left0 + pos * stepW + stepW / 2;
  const y = base - (pos + 1) * stepH - hop;
  return (
    <AbsoluteFill style={{ background: COLORS.white }}>
      <div style={{ position: "absolute", top: sq ? 60 : 90, left: sq ? 60 : 120 }}>
        <Reveal at={2}>
          <Title size={sq ? 60 : 74}>
            Montez en <span style={{ color: COLORS.orange }}>niveau</span>
          </Title>
        </Reveal>
      </div>
      {LEVELS.map((l, i) => {
        const reached = pos >= i - 0.05;
        return (
          <Reveal key={l.name} at={4 + i * 4} dy={40}>
            <div
              style={{
                position: "absolute",
                left: left0 + i * stepW,
                top: base - (i + 1) * stepH,
                width: stepW - 8,
                height: (i + 1) * stepH,
                background: reached ? COLORS.orange : COLORS.bg2,
                borderRadius: "20px 20px 0 0",
                padding: sq ? 14 : 20,
              }}
            >
              <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: sq ? 26 : 32, color: reached ? COLORS.white : COLORS.text, lineHeight: 1.1 }}>{l.name}</div>
              {l.sub && <div style={{ fontFamily: FONT, fontWeight: 500, fontSize: sq ? 19 : 23, color: reached ? COLORS.white : COLORS.muted, marginTop: 6 }}>{l.sub}</div>}
            </div>
          </Reveal>
        );
      })}
      <div style={{ position: "absolute", left: x - (sq ? 34 : 42), top: y - (sq ? 74 : 92), opacity: interpolate(f, [sec(0.5), sec(0.8)], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }) }}>
        <div style={{ boxShadow: "0 8px 20px rgba(255,102,0,0.35)", borderRadius: 999, border: `5px solid ${COLORS.white}` }}>
          <Pastille icon="star" size={sq ? 68 : 84} />
        </div>
      </div>
    </AbsoluteFill>
  );
};
