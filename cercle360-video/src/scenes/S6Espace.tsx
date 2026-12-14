import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { Bear, Card, Icon, IconName, Pastille, Reveal, useLayout } from "../components/kit";
import { COLORS, FONT } from "../theme";
import { sec } from "../timings";
import { voCue } from "../vo";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

const Tile: React.FC<{ icon: IconName; label: string; value: React.ReactNode; at: number; fs: number }> = ({ icon, label, value, at, fs }) => (
  <Reveal at={at} dy={30}>
    <div style={{ background: COLORS.bg2, borderRadius: 20, padding: `${fs * 0.8}px ${fs * 0.9}px`, display: "flex", flexDirection: "column", gap: fs * 0.4 }}>
      <Pastille icon={icon} size={fs * 1.7} />
      <div style={{ fontFamily: FONT, fontWeight: 500, fontSize: fs * 0.72, color: COLORS.muted }}>{label}</div>
      <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: fs * 1.5, color: COLORS.text, lineHeight: 1 }}>{value}</div>
    </div>
  </Reveal>
);

/** 6. L'espace membre — maquette d'écran stylisée */
export const S6Espace: React.FC = () => {
  const f = useCurrentFrame();
  const { sq } = useLayout();
  const fs = sq ? 26 : 32;
  const count = (to: number, at: number) => Math.round(interpolate(f, [at, at + sec(1.6)], [0, to], { ...clamp, easing: (t) => 1 - Math.pow(1 - t, 3) }));
  const arrow = (at: number) => interpolate(f, [at, at + 12], [0, 1], clamp);
  const W = sq ? 820 : 1180;
  return (
    <AbsoluteFill style={{ background: COLORS.bg2 }}>
      <div style={{ position: "absolute", top: sq ? 60 : 90, left: sq ? 40 : 160 }}>
        <Reveal at={2} dy={60}>
          <Card style={{ width: W, overflow: "hidden" }}>
            {/* barre de fenêtre */}
            <div style={{ height: sq ? 40 : 48, background: COLORS.text, display: "flex", alignItems: "center", gap: 10, padding: "0 20px" }}>
              {[0, 1, 2].map((i) => (
                <div key={i} style={{ width: 12, height: 12, borderRadius: 6, background: i === 0 ? COLORS.orange : "#555" }} />
              ))}
              <div style={{ marginLeft: 18, fontFamily: FONT, fontWeight: 500, fontSize: sq ? 16 : 18, color: "#bbb" }}>Espace membre · Le Cercle 360</div>
            </div>
            <div style={{ padding: sq ? 28 : 40 }}>
              {/* bandeau */}
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: sq ? 24 : 34 }}>
                <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: fs * 1.5, color: COLORS.text }}>
                  Bonjour <span style={{ color: COLORS.orange, fontStyle: "italic", fontWeight: 800 }}>Claire</span>
                </div>
                <div style={{ display: "flex", alignItems: "center", gap: 10, background: COLORS.orange, color: COLORS.white, borderRadius: 999, padding: `${fs * 0.3}px ${fs * 0.8}px`, fontFamily: FONT, fontWeight: 900, fontSize: fs * 0.8 }}>
                  <Icon name="key" size={fs} /> CERCLE-ARC-042
                </div>
              </div>
              {/* tuiles */}
              <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)", gap: sq ? 14 : 22 }}>
                <Tile icon="star" label="Niveau" value={<span style={{ fontSize: fs * 1.05 }}>Ambassadeur</span>} at={voCue("espace", "niveau") - 4} fs={fs} />
                <Tile icon="share" label="Recommandations" value={count(12, voCue("espace", "recommandations"))} at={voCue("espace", "recommandations") - 4} fs={fs} />
                <Tile icon="check" label="Clients signés" value={count(4, voCue("espace", "clients"))} at={voCue("espace", "clients") - 4} fs={fs} />
                <Tile icon="gift" label="Avoirs" value={count(3, voCue("espace", "signés") + 4)} at={voCue("espace", "signés")} fs={fs} />
              </div>
              {/* liens */}
              <div style={{ display: "flex", gap: 18, marginTop: sq ? 24 : 32 }}>
                {[
                  { t: "Kit de communication", at: voCue("espace", "kit"), icon: "doc" as IconName },
                  { t: "Annuaire des membres", at: voCue("espace", "l'annuaire"), icon: "users" as IconName },
                ].map((l) => (
                  <div key={l.t} style={{ display: "flex", alignItems: "center", gap: 12, border: `3px solid ${arrow(l.at) > 0.5 ? COLORS.orange : COLORS.line}`, borderRadius: 16, padding: `${fs * 0.45}px ${fs * 0.8}px`, fontFamily: FONT, fontWeight: 800, fontSize: fs * 0.8, color: COLORS.text, position: "relative" }}>
                    <Icon name={l.icon} size={fs} color={COLORS.orange} /> {l.t}
                    <div style={{ position: "absolute", right: -26, top: -46, opacity: arrow(l.at), translate: `${(1 - arrow(l.at)) * 20}px ${(1 - arrow(l.at)) * -20}px` }}>
                      <svg width={44} height={44} viewBox="0 0 24 24" fill="none" stroke={COLORS.orange} strokeWidth={2.6} strokeLinecap="round" strokeLinejoin="round">
                        <path d="M20 4 L8 16 M8 9 V16 H15" />
                      </svg>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </Card>
        </Reveal>
      </div>
      <div style={{ position: "absolute", right: sq ? 30 : 110, bottom: sq ? 140 : 150 }}>
        <Bear pose="pouce" size={sq ? 230 : 420} enterAt={sec(2.4)} from="right" />
      </div>
    </AbsoluteFill>
  );
};
