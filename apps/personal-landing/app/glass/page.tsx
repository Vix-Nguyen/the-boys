import "./glass.css";
import { profile, metrics, experiences, strengths, skillGroups, education } from "../data";

export const metadata = { title: "Vi Nguyen — Glassmorphism" };

export default function GlassPage() {
  return (
    <main className="glass-page">
      <div className="wrap">
        <section className="hero panel">
          <span className="chip">{profile.location} · {profile.tagline}</span>
          <h1>{profile.name}</h1>
          <p className="lede">{profile.lede}</p>
          <div className="actions">
            <a href={`mailto:${profile.email}`} className="btn solid">Email me</a>
            <a href={profile.github} className="btn" target="_blank" rel="noreferrer">GitHub</a>
            <a href={profile.linkedin} className="btn" target="_blank" rel="noreferrer">LinkedIn</a>
          </div>
        </section>

        <section className="bento" aria-label="Career metrics">
          {metrics.map((m) => (
            <div className="tile panel" key={m.label}>
              <div className="num">{m.value}</div>
              <div className="cap">{m.label}</div>
            </div>
          ))}
        </section>

        <h2 className="section-title">Experience</h2>
        <section className="xp-list">
          {experiences.map((x) => (
            <article className="xp panel" key={`${x.company}-${x.role}`}>
              <div className="xp-head">
                <span className="xp-date">{x.period}</span>
                <h3>{x.role}</h3>
              </div>
              <p className="co">{x.company}</p>
              <ul>
                {x.bullets.map((b) => <li key={b}>{b}</li>)}
              </ul>
            </article>
          ))}
        </section>

        <h2 className="section-title">Strengths</h2>
        <section className="grid-2">
          {strengths.map((s) => (
            <article className="s-card panel" key={s.title}>
              <h3>{s.title}</h3>
              <p>{s.body}</p>
            </article>
          ))}
        </section>

        <h2 className="section-title">Skills</h2>
        <section className="grid-2 skills-grid" style={{ display: "grid", gridTemplateColumns: "repeat(2,1fr)", gap: 18 }}>
          {skillGroups.map((g) => (
            <article className="skill-block panel" key={g.group}>
              <h3>{g.group}</h3>
              <div className="pills">
                {g.skills.map((sk) => <span className="pill" key={sk}>{sk}</span>)}
              </div>
            </article>
          ))}
        </section>

        <section className="edu panel">
          <div>
            <h2>{education.degree} from {education.shortSchool}.</h2>
            <p>{education.highlights.join(" · ")}</p>
            <a href={`mailto:${profile.email}`} className="btn solid">Let&apos;s talk</a>
          </div>
          <div className="logo-badge" aria-label={education.school}>
            <img src={education.logo} alt="HCMUT logo" />
            <span>{education.shortSchool}</span>
          </div>
        </section>
      </div>
    </main>
  );
}
