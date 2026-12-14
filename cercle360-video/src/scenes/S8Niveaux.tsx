import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { Bear, Frame, Pastille, Reveal, useLayout } from "../components/kit";
import { COLORS, FONT } from "../theme";
import { SCENES } from "../timings";
import { voCue } from "../vo";

const LEVELS = [
  { name: "Invité", sub: "Offre de bienvenue" },
  { name: "Membre", sub: "Code, kit et contreparties" },
  { name: "Ambassadeur", sub: "3 clients signés · gains majorés" },
  { name: "Partenaire cadre", sub: "20 projets / an · meilleurs tarifs" },
];

/** 8. Les niveaux — un escalier symétrique de 4 marches */
export const S8Niveaux: React.FC = () => {
  const f = useCurrentFrame();
  const { sq, W } = useLayout();
  const g = sq ? { mx: 72, h: 1080 - 196 - 118 } : { mx: 120, h: 1080 - 250 - 150 };
  const innerW = W - g.mx * 2;
  const gap = sq ? 14 : 24;
  const colW = (innerW - gap * 3) / 4;
  const heights = [0.34, 0.52, 0.7, 0.88].map((r) => r * g.h);
  const cues = [voCue("niveaux", "Plus"), voCue("niveaux", "plus", 1), voCue("niveaux", "niveau"), voCue("niveaux", "partenaire")];
  const pos = interpolate(f, [cues[0], cues[0] + 10, cues[1], cues[1] + 10, cues[2], cues[2] + 10, cues[3], cues[3] + 10], [0, 0, 0, 1, 1, 2, 2, 3], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const i0 = Math.floor(pos);
  const t = pos - i0;
  const xOf = (i: number) => i * (colW + gap) + colW / 2;
  const yOf = (i: number) => g.h - heights[Math.min(3, i)];
  const x = xOf(i0) + (xOf(Math.min(3, i0 + 1)) - xOf(i0)) * t;
  const y = yOf(i0) + (yOf(Math.min(3, i0 + 1)) - yOf(i0)) * t - Math.sin(t * Math.PI) * (sq ? 60 : 90);
  const pz = sq ? 58 : 76;
  return (
    <Frame bg="grey" index={8} total={SCENES.length} kicker="Les niveaux" title={<>Plus vous recommandez, <span style={{ color: COLORS.orange }}>plus vous montez</span></>} titleSq={<>Montez <span style={{ color: COLORS.orange }}>de niveau</span></>}>
      {LEVELS.map((l, i) => {
        const reached = pos >= i - 0.05;
        return (
          <Reveal key={l.name} at={4 + i * 4} dy={50}>
            <div
              style={{
                position: "absolute",
                left: i * (colW + gap),
                top: g.h - heights[i],
                width: colW,
                height: heights[i],
                background: reached ? COLORS.orange : COLORS.white,
                borderRadius: "24px 24px 0 0",
                padding: sq ? "16px 16px" : "28px 30px",
                boxShadow: "0 14px 40px rgba(31,31,31,0.08)",
              }}
            >
              <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: sq ? 16 : 20, letterSpacing: "0.14em", color: reached ? COLORS.white : COLORS.orange }}>NIVEAU {i + 1}</div>
              <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: sq ? 26 : 38, color: reached ? COLORS.white : COLORS.text, marginTop: 6, lineHeight: 1.08 }}>{l.name}</div>
              <div style={{ fontFamily: FONT, fontWeight: 500, fontSize: sq ? 17 : 23, color: reached ? COLORS.white : COLORS.muted, marginTop: 8 }}>{l.sub}</div>
            </div>
          </Reveal>
        );
      })}
      <div style={{ position: "absolute", left: x - pz / 2, top: y - pz - 12, opacity: interpolate(f, [cues[0] - 6, cues[0]], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }) }}>
        <div style={{ borderRadius: 999, border: `5px solid ${COLORS.white}`, boxShadow: "0 8px 20px rgba(255,102,0,0.35)" }}>
          <Pastille icon="star" size={pz} />
        </div>
      </div>
      <div style={{ position: "absolute", left: sq ? 10 : 0, top: sq ? 40 : 10 }}>
        <Bear pose="victoire" size={sq ? 190 : 330} enterAt={voCue("niveaux", "cadre")} from="left" />
      </div>
    </Frame>
  );
};
