import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { Card, Frame, Icon, IconName, Illu, Pastille, Reveal, useLayout } from "../components/kit";
import { COLORS, FONT } from "../theme";
import { SCENES } from "../timings";
import { voCue } from "../vo";

const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

const Chip: React.FC<{ children: React.ReactNode; fs: number; solid?: boolean }> = ({ children, fs, solid }) => (
  <div style={{ display: "inline-flex", alignItems: "center", gap: 8, borderRadius: 999, padding: `${fs * 0.35}px ${fs * 0.75}px`, fontFamily: FONT, fontWeight: 800, fontSize: fs, background: solid ? COLORS.orange : COLORS.bg2, color: solid ? COLORS.white : COLORS.text, whiteSpace: "nowrap" }}>
    {children}
  </div>
);

/** 6. Comment ça marche — 4 étapes, frise qui se remplit */
export const S6Etapes: React.FC = () => {
  const f = useCurrentFrame();
  const { sq } = useLayout();
  const starts = [voCue("etapes", "Vous", 0), voCue("etapes", "Vous", 1), voCue("etapes", "Vous", 2), voCue("etapes", "êtes")];
  const active = starts.reduce((a, s, i) => (f >= s ? i : a), -1);
  const fs = sq ? 18 : 22;
  const statuses = ["Reçue", "RDV pris", "Signée"];
  const stIdx = Math.min(2, Math.max(0, Math.floor((f - starts[2] - 8) / 18)));
  const STEPS: { icon: IconName; n: string; title: string; body: React.ReactNode }[] = [
    { icon: "user", n: "Étape 1", title: "Je rejoins le club", body: <><Chip fs={fs}><Icon name="doc" size={fs * 1.1} color={COLORS.orange} /> Contrat d&apos;une page</Chip><Chip fs={fs} solid><Icon name="key" size={fs * 1.1} /> C360-IMMO-54</Chip></> },
    { icon: "share", n: "Étape 2", title: "Je recommande", body: <><Chip fs={fs}>Marc Petit · Visite 360°</Chip><Chip fs={fs} solid><Icon name="share" size={fs * 1.1} /> Partager mon code</Chip></> },
    { icon: "track", n: "Étape 3", title: "Je suis l'avancement", body: <>{statuses.map((s, i) => <Chip key={s} fs={fs} solid={active >= 2 && i <= stIdx}>{s}</Chip>)}</> },
    { icon: "gift", n: "Étape 4", title: "Je suis récompensé", body: <><Chip fs={fs} solid>Jusqu&apos;à 500 €</Chip><Chip fs={fs}>−10 % pour mon contact</Chip></> },
  ];
  const fill = interpolate(f, [starts[0], starts[1], starts[2], starts[3]], [0.125, 0.375, 0.625, 0.875], clamp);
  return (
    <Frame bg="grey" index={6} total={SCENES.length} kicker="Comment ça marche" title={<>4 étapes, <span style={{ color: COLORS.orange }}>tout simplement</span></>}>
      <div style={{ display: "flex", flexDirection: "column", height: "100%", gap: sq ? 18 : 34 }}>
        {/* frise */}
        {!sq && (
          <div style={{ position: "relative", height: 60 }}>
            <div style={{ position: "absolute", left: "12.5%", right: "12.5%", top: 26, height: 8, borderRadius: 4, background: COLORS.white }}>
              <div style={{ height: "100%", borderRadius: 4, background: COLORS.orange, width: `${Math.max(0, (fill - 0.125) / 0.75) * 100}%` }} />
            </div>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(4, 1fr)" }}>
              {STEPS.map((s, i) => (
                <div key={s.n} style={{ display: "flex", justifyContent: "center" }}>
                  <div style={{ scale: `${i === active ? 1.12 : 1}` }}>
                    <Pastille icon={s.icon} size={60} bg={i <= active ? COLORS.orange : COLORS.white} fg={i <= active ? COLORS.white : COLORS.muted} />
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
        <div style={{ flex: 1, display: "grid", gridTemplateColumns: sq ? "1fr 1fr" : "repeat(4, 1fr)", gridTemplateRows: sq ? "1fr 1fr" : "1fr", gap: sq ? 16 : 30 }}>
          {STEPS.map((s, i) => (
            <Reveal key={s.n} at={starts[i] - 4} dy={40} style={{ height: "100%" }}>
              <Card style={{ height: "100%", padding: sq ? "20px 22px" : "34px 30px", border: `4px solid ${i === active ? COLORS.orange : "transparent"}`, display: "flex", flexDirection: "column" }}>
                <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: sq ? 16 : 20, letterSpacing: "0.14em", textTransform: "uppercase", color: COLORS.orange }}>{s.n}</div>
                <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: sq ? 24 : 32, color: COLORS.text, marginTop: 6, lineHeight: 1.1 }}>{s.title}</div>
                <Illu icon={s.icon} size={sq ? 62 : 96} mark={String(i + 1)} active={i <= active} style={{ flex: 1, marginTop: sq ? 10 : 20, minHeight: 0 }} />
                <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-start", gap: 10, paddingTop: 16 }}>{s.body}</div>
              </Card>
            </Reveal>
          ))}
        </div>
      </div>
    </Frame>
  );
};
