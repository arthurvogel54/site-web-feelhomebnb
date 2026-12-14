import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { Card, Icon, IconName, Pastille, Reveal, Title, useLayout, useSpring } from "../components/kit";
import { COLORS, FONT } from "../theme";
import { sec } from "../timings";

const STEP = sec(5); // chaque étape dure 5 s
const STEPS: { icon: IconName; label: string }[] = [
  { icon: "user", label: "Je rejoins le club" },
  { icon: "share", label: "Je recommande" },
  { icon: "track", label: "Je suis l'avancement" },
  { icon: "gift", label: "Je suis récompensé" },
];
const clamp = { extrapolateLeft: "clamp", extrapolateRight: "clamp" } as const;

const Typed: React.FC<{ text: string; at: number; speed?: number }> = ({ text, at, speed = 1.6 }) => {
  const f = useCurrentFrame();
  const n = Math.max(0, Math.min(text.length, Math.floor((f - at) / speed)));
  return (
    <span>
      {text.slice(0, n)}
      {n < text.length && f >= at && <span style={{ opacity: 0.5 }}>|</span>}
    </span>
  );
};

const Field: React.FC<{ label: string; value: string; at: number; fs: number }> = ({ label, value, at, fs }) => (
  <div style={{ marginBottom: fs * 0.5 }}>
    <div style={{ fontFamily: FONT, fontWeight: 500, fontSize: fs * 0.7, color: COLORS.muted, marginBottom: 4 }}>{label}</div>
    <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: fs, color: COLORS.text, background: COLORS.bg2, borderRadius: 12, padding: `${fs * 0.35}px ${fs * 0.6}px`, minHeight: fs * 1.2 }}>
      <Typed text={value} at={at} />
    </div>
  </div>
);

const CodeBadge: React.FC<{ fs: number; at: number }> = ({ fs, at }) => {
  const s = useSpring(at, 10, 180);
  return (
    <div style={{ display: "inline-flex", alignItems: "center", gap: 14, background: COLORS.orange, color: COLORS.white, borderRadius: 999, padding: `${fs * 0.4}px ${fs * 0.9}px`, fontFamily: FONT, fontWeight: 900, fontSize: fs, scale: `${s}`, letterSpacing: "0.04em" }}>
      <Icon name="key" size={fs * 1.1} />
      CERCLE-ARC-042
    </div>
  );
};

/** contenu détaillé de chaque étape */
const Detail: React.FC<{ step: number; local: number; fs: number; sq: boolean }> = ({ step, local, fs, sq }) => {
  if (step === 0) {
    return (
      <div style={{ display: "flex", gap: fs * 1.4, alignItems: "center", flexDirection: sq ? "column" : "row" }}>
        <div style={{ width: sq ? 700 : 520 }}>
          <Field label="Nom" value="Claire Martin" at={10} fs={fs} />
          <Field label="Activité" value="Agence immobilière" at={40} fs={fs} />
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: fs * 0.8, alignItems: sq ? "center" : "flex-start" }}>
          <Reveal at={70} dy={20}>
            <div style={{ display: "flex", alignItems: "center", gap: 14, fontFamily: FONT, fontWeight: 800, fontSize: fs, color: COLORS.text }}>
              <Pastille icon="doc" size={fs * 1.7} /> Contrat d'une page
              <Icon name="check" size={fs * 1.2} color={COLORS.orange} />
            </div>
          </Reveal>
          <Reveal at={95} dy={20}>
            <div style={{ fontFamily: FONT, fontWeight: 500, fontSize: fs * 0.8, color: COLORS.muted, marginBottom: 8 }}>Mon code partenaire</div>
            <CodeBadge fs={fs} at={100} />
          </Reveal>
        </div>
      </div>
    );
  }
  if (step === 1) {
    return (
      <div style={{ display: "flex", gap: fs * 1.6, alignItems: "center", flexDirection: sq ? "column" : "row" }}>
        <Reveal at={6} dy={20}>
          <div style={{ fontFamily: FONT, fontWeight: 500, fontSize: fs * 0.8, color: COLORS.muted, marginBottom: 10 }}>Je partage mon code…</div>
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <CodeBadge fs={fs * 0.9} at={8} />
            <Pastille icon="share" size={fs * 2} />
          </div>
        </Reveal>
        <div style={{ fontFamily: FONT, fontWeight: 800, fontStyle: "italic", fontSize: fs, color: COLORS.orange, opacity: interpolate(local, [30, 40], [0, 1], clamp) }}>ou</div>
        <Reveal at={40} dy={20}>
          <div style={{ width: sq ? 640 : 520 }}>
            <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: fs, color: COLORS.text, marginBottom: fs * 0.6 }}>Nouvelle recommandation</div>
            <Field label="Contact" value="Sophie R." at={50} fs={fs * 0.9} />
            <Field label="Besoin" value="Visite virtuelle 360°" at={70} fs={fs * 0.9} />
          </div>
        </Reveal>
      </div>
    );
  }
  if (step === 2) {
    const statuses = ["Reçue", "RDV pris", "Signée", "Contrepartie versée"];
    const cur = Math.min(statuses.length - 1, Math.floor(Math.max(0, local - 10) / 30));
    return (
      <div style={{ width: sq ? 860 : 1000 }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: fs * 1.2 }}>
          <div style={{ fontFamily: FONT, fontWeight: 900, fontSize: fs * 1.05, color: COLORS.text }}>Recommandation · Sophie R.</div>
          <div style={{ fontFamily: FONT, fontWeight: 800, fontSize: fs * 0.85, color: COLORS.white, background: COLORS.orange, borderRadius: 999, padding: `${fs * 0.3}px ${fs * 0.8}px` }}>{statuses[cur]}</div>
        </div>
        <div style={{ display: "flex", alignItems: "center" }}>
          {statuses.map((st, i) => {
            const on = i <= cur;
            return (
              <React.Fragment key={st}>
                <div style={{ display: "flex", flexDirection: "column", alignItems: "center", width: sq ? 150 : 170 }}>
                  <div style={{ width: fs * 1.6, height: fs * 1.6, borderRadius: fs, background: on ? COLORS.orange : COLORS.bg2, display: "flex", alignItems: "center", justifyContent: "center" }}>
                    {on && <Icon name="check" size={fs} />}
                  </div>
                  <div style={{ fontFamily: FONT, fontWeight: on ? 800 : 500, fontSize: fs * 0.72, color: on ? COLORS.text : COLORS.muted, marginTop: 10, textAlign: "center" }}>{st}</div>
                </div>
                {i < statuses.length - 1 && (
                  <div style={{ flex: 1, height: 6, borderRadius: 3, background: COLORS.bg2, marginBottom: fs * 1.3, overflow: "hidden" }}>
                    <div style={{ height: "100%", background: COLORS.orange, width: `${interpolate(local, [10 + i * 30 + 18, 10 + (i + 1) * 30], [0, 100], clamp)}%` }} />
                  </div>
                )}
              </React.Fragment>
            );
          })}
        </div>
      </div>
    );
  }
  const gains = ["Agents clients : avoir sur vos prochaines commandes", "Prescripteurs : commission sur chaque client signé", "Prospects : offre de bienvenue"];
  return (
    <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: fs * 0.9 }}>
      <div style={{ display: "flex", gap: fs * 1.2, flexDirection: sq ? "column" : "row" }}>
        <Reveal at={6} dy={30}>
          <div style={{ display: "flex", alignItems: "center", gap: 18, background: COLORS.bg2, borderRadius: 20, padding: `${fs * 0.7}px ${fs}px` }}>
            <Pastille icon="user" size={fs * 1.8} />
            <div style={{ fontFamily: FONT, fontSize: fs, color: COLORS.text }}>
              <div style={{ fontWeight: 500, fontSize: fs * 0.75, color: COLORS.muted }}>Mon contact</div>
              <div style={{ fontWeight: 900 }}>
                <span style={{ color: COLORS.orange }}>−10 %</span> sur sa 1ʳᵉ prestation
              </div>
            </div>
          </div>
        </Reveal>
        <Reveal at={22} dy={30}>
          <div style={{ display: "flex", alignItems: "center", gap: 18, background: COLORS.bg2, borderRadius: 20, padding: `${fs * 0.7}px ${fs}px` }}>
            <Pastille icon="gift" size={fs * 1.8} />
            <div style={{ fontFamily: FONT, fontSize: fs, color: COLORS.text }}>
              <div style={{ fontWeight: 500, fontSize: fs * 0.75, color: COLORS.muted }}>Moi</div>
              <div style={{ fontWeight: 900 }}>
                Je touche ma <span style={{ color: COLORS.orange, fontStyle: "italic" }}>contrepartie</span>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
      <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "center", gap: 12, maxWidth: sq ? 900 : 1300 }}>
        {gains.map((g, i) => (
          <Reveal key={g} at={45 + i * 8} dy={16}>
            <div style={{ fontFamily: FONT, fontWeight: 500, fontSize: fs * 0.68, color: COLORS.text, border: `2px solid ${COLORS.line}`, borderRadius: 999, padding: `${fs * 0.3}px ${fs * 0.7}px` }}>{g}</div>
          </Reveal>
        ))}
      </div>
    </div>
  );
};

/** 5. Comment ça marche — frise horizontale qui se remplit */
export const S5Etapes: React.FC = () => {
  const f = useCurrentFrame();
  const { sq } = useLayout();
  const step = Math.min(3, Math.floor(f / STEP));
  const local = f - step * STEP;
  const fill = interpolate(f, [sec(0.4), STEP * 3 + sec(0.6)], [0, 100], clamp);
  const fs = sq ? 30 : 34;
  const cardIn = interpolate(local, [0, 10], [0, 1], clamp);
  const cardOut = step < 3 ? interpolate(local, [STEP - 10, STEP], [1, 0], clamp) : 1;
  return (
    <AbsoluteFill style={{ background: COLORS.white }}>
      <div style={{ position: "absolute", top: sq ? 50 : 70, left: 0, right: 0, textAlign: "center" }}>
        <Reveal at={2}>
          <Title size={sq ? 54 : 64}>
            Comment ça marche, en <span style={{ color: COLORS.orange }}>4 étapes</span>
          </Title>
        </Reveal>
      </div>
      {/* frise */}
      <div style={{ position: "absolute", top: sq ? 150 : 190, left: sq ? 60 : 200, right: sq ? 60 : 200 }}>
        <div style={{ position: "absolute", top: sq ? 34 : 40, left: "12.5%", right: "12.5%", height: 8, borderRadius: 4, background: COLORS.bg2 }}>
          <div style={{ height: "100%", width: `${fill}%`, background: COLORS.orange, borderRadius: 4 }} />
        </div>
        <div style={{ display: "flex" }}>
          {STEPS.map((s, i) => {
            const reached = f >= i * STEP;
            const active = i === step;
            return (
              <div key={s.label} style={{ flex: 1, display: "flex", flexDirection: "column", alignItems: "center", position: "relative" }}>
                <div style={{ scale: `${active ? 1.12 : 1}` }}>
                  <Pastille icon={s.icon} size={sq ? 76 : 88} bg={reached ? COLORS.orange : COLORS.bg2} fg={reached ? COLORS.white : COLORS.muted} />
                </div>
                <div style={{ marginTop: 12, fontFamily: FONT, fontWeight: active ? 900 : 800, fontSize: sq ? 22 : 28, color: reached ? COLORS.text : COLORS.muted, textAlign: "center", maxWidth: sq ? 230 : 320 }}>
                  <span style={{ color: COLORS.orange }}>{i + 1}.</span> {s.label}
                </div>
              </div>
            );
          })}
        </div>
      </div>
      {/* détail de l'étape active */}
      <div style={{ position: "absolute", top: sq ? 360 : 440, left: 0, right: 0, bottom: sq ? 130 : 140, display: "flex", justifyContent: "center", alignItems: "center" }}>
        <Card style={{ padding: sq ? "34px 40px" : "48px 64px", opacity: cardIn * cardOut, translate: `${(1 - cardIn) * 80 - (1 - cardOut) * 80}px 0` }}>
          <Detail step={step} local={local} fs={fs} sq={sq} />
        </Card>
      </div>
    </AbsoluteFill>
  );
};
