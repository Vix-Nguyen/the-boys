import "./vintage.css";
import { profile, metrics, experiences, strengths, skillGroups, education } from "../data";

export const metadata = { title: "Vi Nguyen — Vintage" };

export default function VintagePage() {
  return (
    <main className="vintage-page">
      <div className="wrap">
        <header className="masthead">
          <p className="kicker">The Engineering Chronicle</p>
          <h1>{profile.name}</h1>
          <p className="est">{profile.role} · {profile.location}</p>
        </header>

        <section className="intro">
          <p>{profile.lede}</p>
          <p>
            Four years building enterprise web systems, AI workflows, and automation-heavy
            internal tools across logistics, manufacturing, and commerce.
          </p>
          <div className="actions">
            <a href={`mailto:${profile.email}`} className="btn primary">Email me</a>
            <a href={profile.github} className="btn" target="_blank" rel="noreferrer">GitHub</a>
            <a href={profile.linkedin} className="btn" target="_blank" rel="noreferrer">LinkedIn</a>
          </div>
        </section>

        <section className="sec">
          <h2>By the Numbers</h2>
          <div className="ledger">
            {metrics.map((m) => (
              <div className="fig" key={m.label}>
                <div className="num">{m.value}</div>
                <div className="cap">{m.label}</div>
              </div>
            ))}
          </div>
        </section>

        <section className="sec">
          <h2>Experience</h2>
          {experiences.map((x) => (
            <article className="article" key={`${x.company}-${x.role}`}>
              <div className="when">{x.period}</div>
              <div>
                <h3>{x.role}</h3>
                <div className="co">{x.company}</div>
                <ul>{x.bullets.map((b) => <li key={b}>{b}</li>)}</ul>
              </div>
            </article>
          ))}
        </section>

        <section className="sec">
          <h2>Strengths</h2>
          <div className="strengths">
            {strengths.map((s) => (
              <div className="strength" key={s.title}>
                <h3>{s.title}</h3>
                <p>{s.body}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="sec">
          <h2>Skills</h2>
          <div className="skills">
            {skillGroups.map((g) => (
              <div className="skill-entry" key={g.group}>
                <div className="k">{g.group}</div>
                <div className="v">{g.skills.map((sk) => <span key={sk}>{sk}</span>)}</div>
              </div>
            ))}
          </div>
        </section>

        <section className="v-closing">
          <div className="crest" aria-label={education.school}>
            <img src={education.logo} alt="HCMUT logo" />
            <span>{education.shortSchool}</span>
          </div>
          <h2>{education.degree}, {education.shortSchool}</h2>
          <p>{education.highlights.join(" · ")}</p>
          <a href={`mailto:${profile.email}`} className="btn primary">Let&apos;s talk</a>
        </section>
      </div>
    </main>
  );
}
