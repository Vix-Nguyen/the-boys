import "./brutalist.css";
import { profile, metrics, experiences, strengths, skillGroups, education } from "./data";

function DoodlePanel() {
  return (
    <div className="doodle-panel" aria-label="Doodle workflow diagram">
      <div className="doodle-card card-a">React UI</div>
      <div className="doodle-card card-b">Django API</div>
      <div className="doodle-card card-c">AI Flow</div>
      <div className="doodle-card card-d">Cloud Ship</div>
      <svg className="doodle-lines" viewBox="0 0 420 300" role="img" aria-label="Hand drawn workflow arrows">
        <path d="M95 86 C145 40 190 55 232 88" />
        <path d="M255 110 C310 120 332 152 326 198" />
        <path d="M217 222 C170 262 110 236 94 182" />
        <path d="M125 170 C162 148 204 146 246 168" />
        <circle cx="88" cy="76" r="22" />
        <circle cx="328" cy="210" r="18" />
      </svg>
      <span className="scribble scribble-one">ship useful things</span>
      <span className="scribble scribble-two">less ceremony</span>
    </div>
  );
}

export default function BrutalistHome() {
  return (
    <main className="brutalist-page">
      <div className="wrap">
        <section className="hero">
          <div className="hero-copy">
            <p className="eyebrow">{profile.location} · {profile.tagline}</p>
            <h1>{profile.name}</h1>
            <p className="lede">{profile.lede}</p>
            <div className="hero-actions" aria-label="Contact links">
              <a href={`mailto:${profile.email}`} className="button primary">Email me</a>
              <a href={profile.github} className="button" target="_blank" rel="noreferrer">GitHub</a>
              <a href={profile.linkedin} className="button" target="_blank" rel="noreferrer">LinkedIn</a>
            </div>
          </div>
          <DoodlePanel />
        </section>

        <section className="metric-strip" aria-label="Career proof metrics">
          {metrics.map((m) => (
            <article className="metric" key={m.label}>
              <strong>{m.value}</strong>
              <span>{m.label}</span>
            </article>
          ))}
        </section>

        <section className="section-block">
          <div className="section-heading">
            <span>01</span>
            <h2>Experience that already shipped</h2>
            <p className="section-note">
              Selected work from logistics, manufacturing, accounting, e-commerce, and internal AI tools.
            </p>
          </div>
          <div className="timeline">
            {experiences.map((item) => (
              <article className={`timeline-item ${item.accent}`} key={`${item.company}-${item.role}`}>
                <div>
                  <p className="period">{item.period}</p>
                  <h3>{item.role}</h3>
                  <p className="company">{item.company}</p>
                </div>
                <ul>
                  {item.bullets.map((bullet) => (
                    <li key={bullet}>{bullet}</li>
                  ))}
                </ul>
              </article>
            ))}
          </div>
        </section>

        <section className="section-block">
          <div className="section-heading">
            <span>02</span>
            <h2>Where I am strongest</h2>
            <p className="section-note">Practical engineering areas where I can contribute quickly.</p>
          </div>
          <div className="strength-grid">
            {strengths.map((s) => (
              <article className="brutal-card" key={s.title}>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="section-block skill-section">
          <div className="section-heading">
            <span>03</span>
            <h2>Skill wall</h2>
            <p className="section-note">Tools I have used across shipped products and internal systems.</p>
          </div>
          <div className="skill-wall">
            {skillGroups.map((g) => (
              <article className="skill-group" key={g.group}>
                <h3>{g.group}</h3>
                <div>
                  {g.skills.map((skill) => (
                    <span className="skill-pill" key={skill}>{skill}</span>
                  ))}
                </div>
              </article>
            ))}
          </div>
        </section>

        <section className="closing">
          <div className="education-copy">
            <p className="eyebrow">Education + extras</p>
            <h2>{education.degree} from {education.shortSchool}.</h2>
            <p>{education.highlights.join(". ")}.</p>
          </div>
          <div className="university-card" aria-label={education.school}>
            <img src={education.logo} alt="HCMUT logo" />
            <span>{education.shortSchool}</span>
          </div>
          <a href={`mailto:${profile.email}`} className="button primary">Let&apos;s talk</a>
        </section>
      </div>
    </main>
  );
}
