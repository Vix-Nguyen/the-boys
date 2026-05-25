const metrics = [
  ["4", "years of experience"],
  ["14", "departments supported"],
  ["100", "internal users"],
  ["400", "daily transactions"],
  ["97%", "test coverage"]
];

const experiences = [
  {
    role: "Founding Software Engineer",
    company: "Glacis Inc",
    period: "12/2025 - 04/2026",
    accent: "yellow",
    bullets: [
      "Built an AI logistics platform with workflow automation, SOPs, and a real-time Control Tower.",
      "Created workflow versioning so teams could edit, roll back, and ship safely.",
      "Improved production security, including prompt-injection, XSS, CSP, and multi-tenant auth risks.",
      "Added WorkOS SSO for enterprise onboarding."
    ]
  },
  {
    role: "Software Engineer",
    company: "Bosch Global Software Technologies Vietnam",
    period: "02/2024 - 11/2025",
    accent: "mint",
    bullets: [
      "Built Django systems for manufacturing, accounting, and warehouse teams across 14 departments.",
      "Created React/TypeScript interfaces for internal LLM tools used by leadership and finance teams.",
      "Improved FastAPI services with Redis for more reliable backend performance.",
      "Shipped production apps with VMs, OpenShift, Azure DevOps, and deployment scripts."
    ]
  },
  {
    role: "Back-end Developer",
    company: "Novobi JSC",
    period: "04/2022 - 09/2023",
    accent: "coral",
    bullets: [
      "Developed 12 Odoo modules for inventory, manufacturing, sales, purchase, and e-commerce.",
      "Connected Odoo with Shopify, Amazon, and eBay through custom APIs.",
      "Trained 6 client stakeholders and helped build a 97% coverage testing setup."
    ]
  }
];

const strengths = [
  ["AI workflow systems", "Workflow builders, LLM tools, prompt-injection mitigation, and automation logic."],
  ["Internal tools", "Manufacturing, accounting, warehouse, and leadership-facing systems people actually used."],
  ["Full-stack delivery", "React, TypeScript, Django, FastAPI, Tailwind, Alpine.js, REST APIs, and testing."],
  ["Cloud deployments", "Docker, Kubernetes, AWS, Azure, OpenShift, Azure DevOps, VMs, and release scripts."]
];

const skillGroups = [
  ["Backend", ["Python", "Django", "FastAPI", "Odoo", "Go Fiber", "REST APIs"]],
  ["Frontend", ["React", "TypeScript", "JavaScript", "Alpine.js", "Tailwind CSS", "React Flow"]],
  ["AI + Workflow", ["Agentic workflows", "LLM tools", "Automation systems", "Prompt-injection mitigation"]],
  ["Cloud + DevOps", ["Docker", "Kubernetes", "AWS", "Azure", "OpenShift", "Azure DevOps"]],
  ["Data", ["PostgreSQL", "MySQL", "SQL Server", "Redis"]]
];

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

export default function Home() {
  return (
    <main>
      <section className="hero">
        <div className="hero-copy">
          <p className="eyebrow">Ho Chi Minh City · Full-stack · AI automation</p>
          <h1>Vi Nguyen</h1>
          <p className="lede">
            I build web systems and AI workflow tools with React, TypeScript, Python,
            Django, FastAPI, and cloud deployment experience.
          </p>
          <div className="hero-actions" aria-label="Contact links">
            <a href="mailto:nguyenvipy@gmail.com" className="button primary">Email me</a>
            <a href="https://github.com/Vix-Nguyen" className="button" target="_blank" rel="noreferrer">GitHub</a>
            <a href="https://linkedin.com/in/vi-nguyen-nguyen" className="button" target="_blank" rel="noreferrer">LinkedIn</a>
          </div>
        </div>
        <DoodlePanel />
      </section>

      <section className="metric-strip" aria-label="Career proof metrics">
        {metrics.map(([value, label]) => (
          <article className="metric" key={label}>
            <strong>{value}</strong>
            <span>{label}</span>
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
          <p className="section-note">
            Practical engineering areas where I can contribute quickly.
          </p>
        </div>
        <div className="strength-grid">
          {strengths.map(([title, body]) => (
            <article className="brutal-card" key={title}>
              <h3>{title}</h3>
              <p>{body}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="section-block skill-section">
        <div className="section-heading">
          <span>03</span>
          <h2>Skill wall</h2>
          <p className="section-note">
            Tools I have used across shipped products and internal systems.
          </p>
        </div>
        <div className="skill-wall">
          {skillGroups.map(([group, skills]) => (
            <article className="skill-group" key={group as string}>
              <h3>{group}</h3>
              <div>
                {(skills as string[]).map((skill) => (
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
          <h2>Computer Science graduate from HCMUT.</h2>
          <p>
            Azure Data Engineer Associate. TOEIC 870. Zalo AI Challenge 2020 honorable mention,
            Top 12.
          </p>
        </div>
        <div className="university-card" aria-label="Ho Chi Minh City University of Technology">
          <img src="/hcmut-logo.svg" alt="HCMUT logo" />
          <span>HCMUT</span>
        </div>
        <a href="mailto:nguyenvipy@gmail.com" className="button primary">Let&apos;s talk</a>
      </section>
    </main>
  );
}
