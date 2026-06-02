import "./minimal.css";
import { profile, metrics, experiences, strengths, skillGroups } from "../data";

export const metadata = { title: "Vi Nguyen — Minimalist" };

export default function MinimalPage() {
  return (
    <div className="minimalist-page">
      <div className="wrap">

        {/* ── Hero ── */}
        <section className="m-hero">
          <span className="m-hero-eyebrow">{profile.location} · {profile.tagline}</span>
          <h1 className="m-hero-name">{profile.name}</h1>
          <p className="m-hero-role">{profile.role}</p>
          <div className="m-cta-row">
            <a href={`mailto:${profile.email}`} className="m-btn m-btn-solid">
              Email me
            </a>
            <a href={profile.github} target="_blank" rel="noreferrer" className="m-btn m-btn-ghost">
              {profile.githubLabel}
            </a>
            <a href={profile.linkedin} target="_blank" rel="noreferrer" className="m-btn m-btn-ghost">
              LinkedIn
            </a>
          </div>
        </section>

        {/* ── Metrics ── */}
        <div className="m-metrics" aria-label="Career metrics">
          {metrics.map((m) => (
            <div className="m-metric" key={m.label}>
              <span className="m-metric-val">{m.value}</span>
              <span className="m-metric-lbl">{m.label}</span>
            </div>
          ))}
        </div>

        {/* ── Experience ── */}
        <section className="m-section">
          <span className="m-section-label">Experience</span>
          {experiences.map((x) => (
            <div className="m-xp-entry" key={`${x.company}-${x.role}`}>
              <div className="m-xp-date">{x.period}</div>
              <div>
                <div className="m-xp-role">{x.role}</div>
                <div className="m-xp-company">{x.company}</div>
                <ul className="m-xp-bullets">
                  {x.bullets.map((b) => <li key={b}>{b}</li>)}
                </ul>
              </div>
            </div>
          ))}
        </section>

        {/* ── Strengths ── */}
        <section className="m-section">
          <span className="m-section-label">Strengths</span>
          <div className="m-strengths">
            {strengths.map((s) => (
              <div className="m-strength-panel" key={s.title}>
                <div className="m-strength-title">{s.title}</div>
                <p className="m-strength-body">{s.body}</p>
              </div>
            ))}
          </div>
        </section>

        {/* ── Skills ── */}
        <section className="m-section">
          <span className="m-section-label">Skills</span>
          <div className="m-skill-rows">
            {skillGroups.map((g) => (
              <div className="m-skill-row" key={g.group}>
                <div className="m-skill-group">{g.group}</div>
                <div className="m-skill-tags">
                  {g.skills.map((sk) => (
                    <span className="m-skill-tag" key={sk}>{sk}</span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </section>

        {/* ── Closing ── */}
        <section className="m-closing">
          <div className="m-closing-panel">
            <h2 className="m-closing-name">{profile.name}</h2>
            <p className="m-closing-meta">{profile.role} · {profile.location}</p>
            <a href={`mailto:${profile.email}`} className="m-btn m-btn-solid">
              Get in touch →
            </a>
          </div>
        </section>

      </div>
    </div>
  );
}
