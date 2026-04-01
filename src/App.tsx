import { useMemo, useState } from "react";
import { ProfileCard } from "./components/ProfileCard";
import { ProfileDiff } from "./components/ProfileDiff";
import { PROFILES, REGION_LABELS, type RegionCode } from "./data/profiles";

type DemoMode = "focus" | "compare" | "diff";

const MODES: { id: DemoMode; label: string; hint: string }[] = [
  {
    id: "focus",
    label: "Market editor",
    hint: "Select a regional profile version to edit. Applications and profile views can route to different variants, modeled below.",
  },
  {
    id: "compare",
    label: "Dual market",
    hint: "Full-width comparison of two localized versions: same member, market-appropriate narrative and signals.",
  },
  {
    id: "diff",
    label: "Field delta",
    hint: "Structured diff of copy and emphasis between regions, useful for governance, audits, and clarity.",
  },
];

const REGIONS = Object.keys(REGION_LABELS) as RegionCode[];

const VALUE_PROPS = [
  {
    label: "Problem",
    title: "One static profile under-serves cross-border search",
    body: "The same person may need to emphasize SOC 2 and US GTM in one market and ICO / UK GDPR / EU residency in another. Those are very different stories that do not fit a single headline.",
  },
  {
    label: "Concept",
    title: "One identity, regional profile versions",
    body: "Maintain coherent variants per market (headline, location, work authorization, about, and how you frame the same roles) without duplicate accounts. Employment history stays one truthful record underneath.",
  },
  {
    label: "Outcome",
    title: "Clearer matching for hirers and members",
    body: "Better fit signals for regional roles, fewer misleading impressions, and a single source of truth tied to one member record.",
  },
];

export default function App() {
  const [mode, setMode] = useState<DemoMode>("focus");
  const [focusRegion, setFocusRegion] = useState<RegionCode>("US");
  const [applicationRegion, setApplicationRegion] = useState<RegionCode>("US");
  const [viewerRegion, setViewerRegion] = useState<RegionCode>("UK");

  const focusedProfile = useMemo(() => PROFILES[focusRegion], [focusRegion]);
  const applicationProfile = useMemo(() => PROFILES[applicationRegion], [applicationRegion]);
  const viewerProfile = useMemo(() => PROFILES[viewerRegion], [viewerRegion]);

  return (
    <div style={{ minHeight: "100vh", display: "flex", flexDirection: "column" }}>
      <header
        style={{
          background: "var(--card)",
          borderBottom: "1px solid var(--border)",
          padding: "0.85rem 1.5rem",
          display: "flex",
          alignItems: "flex-start",
          justifyContent: "space-between",
          flexWrap: "wrap",
          gap: "0.75rem",
        }}
      >
        <div>
          <div style={{ display: "flex", alignItems: "baseline", gap: "0.65rem", flexWrap: "wrap" }}>
            <span style={{ fontWeight: 700, fontSize: "1.2rem", color: "var(--in-blue)" }}>
              Regional profile versions
            </span>
            <span
              style={{
                fontSize: "0.7rem",
                fontWeight: 700,
                textTransform: "uppercase",
                letterSpacing: "0.07em",
                color: "var(--muted)",
              }}
            >
              Product concept · UI prototype
            </span>
          </div>
          <p style={{ margin: "0.35rem 0 0", fontSize: "0.8125rem", color: "var(--muted)", maxWidth: 620 }}>
            Independent exploration. Not affiliated with or endorsed by LinkedIn Corporation. This concept is
            not intended to support inventing or misrepresenting employers, titles, dates, or credentials.
          </p>
        </div>
      </header>

      <main className="demo-shell">
        <section className="hero">
          <p className="hero__eyebrow">Member &amp; employer value</p>
          <h1 className="hero__title">Geo-aware profiles for global hiring</h1>
          <p className="hero__lead">
            A credible way for professionals to present market-specific positioning (work authorization,
            regulatory context, and narrative) while preserving one identity. This prototype illustrates
            editing, comparison, and field-level differences across two example markets (US and UK). The
            mock data shows the same employment timeline with regional framing only, not alternate job
            facts.
          </p>
        </section>

        <aside className="trust-strip" role="note">
          <strong className="trust-strip__title">Integrity and scope</strong>
          <p className="trust-strip__body">
            A product like this should localize emphasis and language: what stays true is your verified
            employment and education history. Regional views may tune headline, location, open-to, about,
            and bullet emphasis for a market. They must not be used to fabricate roles, employers, dates,
            or qualifications. Real shipping would pair this with a single canonical experience record,
            clear disclosure, and policy enforcement against misrepresentation.
          </p>
        </aside>

        <div className="value-grid">
          {VALUE_PROPS.map((v) => (
            <article key={v.title} className="value-card">
              <p className="value-card__label">{v.label}</p>
              <h2 className="value-card__title">{v.title}</h2>
              <p>{v.body}</p>
            </article>
          ))}
        </div>

        <h2 className="section-title">Interactive prototype</h2>

        <div className="demo-mode-bar">
          <div>
            <div className="demo-mode-bar__label">View mode</div>
            <div className="segmented" role="group" aria-label="Prototype view mode">
              {MODES.map((m) => (
                <button
                  key={m.id}
                  type="button"
                  className="segmented__btn"
                  aria-pressed={mode === m.id}
                  onClick={() => setMode(m.id)}
                >
                  {m.label}
                </button>
              ))}
            </div>
            <p className="demo-mode-bar__hint">{MODES.find((x) => x.id === mode)?.hint}</p>
          </div>

          {mode === "focus" && (
            <div>
              <div className="demo-mode-bar__label">Regional version in editor</div>
              <div className="segmented" role="group" aria-label="Regional profile version">
                {REGIONS.map((code) => (
                  <button
                    key={code}
                    type="button"
                    className="segmented__btn"
                    aria-pressed={focusRegion === code}
                    onClick={() => setFocusRegion(code)}
                  >
                    {code === "US" ? "🇺🇸 " : "🇬🇧 "}
                    {REGION_LABELS[code]}
                  </button>
                ))}
              </div>
            </div>
          )}
        </div>

        {mode === "focus" && (
          <>
            <div className="focus-panel">
              <ProfileCard profile={focusedProfile} active />
            </div>

            <div className="scenario-strip">
              <div>
                <label htmlFor="apply-region">Job applications are associated with</label>
                <select
                  id="apply-region"
                  value={applicationRegion}
                  onChange={(e) => setApplicationRegion(e.target.value as RegionCode)}
                >
                  {REGIONS.map((code) => (
                    <option key={code} value={code}>
                      {REGION_LABELS[code]}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label htmlFor="viewer-region">Simulate profile visitor from</label>
                <select
                  id="viewer-region"
                  value={viewerRegion}
                  onChange={(e) => setViewerRegion(e.target.value as RegionCode)}
                >
                  {REGIONS.map((code) => (
                    <option key={code} value={code}>
                      {REGION_LABELS[code]}
                    </option>
                  ))}
                </select>
              </div>

              {applicationRegion !== viewerRegion && (
                <p className="scenario-note">
                  <strong>Asymmetric routing:</strong> applications to{" "}
                  <strong>{REGION_LABELS[applicationRegion]}</strong> carry the{" "}
                  {REGION_LABELS[applicationRegion]} variant; a profile view initiated from{" "}
                  <strong>{REGION_LABELS[viewerRegion]}</strong> presents the{" "}
                  {REGION_LABELS[viewerRegion]} variant. Identity (name, photo) stays unified in a real
                  product; copy and signals vary by market.
                </p>
              )}

              {applicationRegion === viewerRegion && focusRegion === applicationRegion && (
                <p className="scenario-note">
                  <strong>Aligned:</strong> you are editing the{" "}
                  <strong>{REGION_LABELS[focusRegion]}</strong> version, and both application and visitor
                  flows in this simulation use that same variant.
                </p>
              )}

              {applicationRegion === viewerRegion && focusRegion !== applicationRegion && (
                <p className="scenario-note scenario-note--warn">
                  <strong>Editor vs routed market:</strong> the canvas shows{" "}
                  <strong>{REGION_LABELS[focusRegion]}</strong>, while applications and visitors in this
                  simulation use <strong>{REGION_LABELS[applicationRegion]}</strong>. Switch the
                  regional toggle above to edit the version that matches those flows.
                </p>
              )}

              {applicationRegion !== viewerRegion && focusRegion !== applicationRegion && (
                <p className="scenario-note scenario-note--warn">
                  <strong>Editor note:</strong> the large canvas reflects{" "}
                  <strong>{REGION_LABELS[focusRegion]}</strong>; routing rules in the asymmetric case
                  above still apply independently.
                </p>
              )}

              <div style={{ gridColumn: "1 / -1" }}>
                <div className="demo-mode-bar__label" style={{ marginBottom: "0.5rem" }}>
                  Routed previews (compact)
                </div>
                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "1fr 1fr",
                    gap: "1rem",
                  }}
                  className="mini-preview-grid"
                >
                  <div>
                    <p className="mini-preview-label">Application payload · {REGION_LABELS[applicationRegion]}</p>
                    <ProfileCard profile={applicationProfile} compact />
                  </div>
                  <div>
                    <p className="mini-preview-label">Visitor session · {REGION_LABELS[viewerRegion]}</p>
                    <ProfileCard profile={viewerProfile} compact />
                  </div>
                </div>
              </div>
            </div>
          </>
        )}

        {mode === "compare" && (
          <div className="compare-grid">
            <div className="compare-col compare-col--US">
              <h3 className="compare-col__title">
                <span aria-hidden>🇺🇸</span> {REGION_LABELS.US}: revenue &amp; enterprise trust
              </h3>
              <ProfileCard profile={PROFILES.US} active />
            </div>
            <div className="compare-col compare-col--UK">
              <h3 className="compare-col__title">
                <span aria-hidden>🇬🇧</span> {REGION_LABELS.UK}: privacy &amp; regulatory depth
              </h3>
              <ProfileCard profile={PROFILES.UK} active />
            </div>
          </div>
        )}

        {mode === "diff" && <ProfileDiff />}

        <footer className="site-footer">
          <p>Prototype of the regional profile versions product feature.</p>
          <p style={{ margin: 0 }}>
            Illustrative copy only; it does not endorse misstating job experience or credentials.
          </p>
        </footer>
      </main>

      <style>{`
        @media (max-width: 700px) {
          .mini-preview-grid {
            grid-template-columns: 1fr !important;
          }
        }
      `}</style>
    </div>
  );
}
