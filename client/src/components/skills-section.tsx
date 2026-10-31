const SKILL_GROUPS = [
  {
    title: "Languages",
    skills: ["Python", "HTML", "CSS", "PHP", "SQL"],
  },
  {
    title: "Testing & Automation",
    skills: [
      "Selenium",
      "pyATS",
      "GUI Automation",
      "Regression",
      "Sanity",
      "API Automation",
    ],
  },
  {
    title: "Tools",
    skills: ["Jenkins", "Git", "GitHub", "Postman", "Jupyter", "VS Code", "Bruno"],
  },
  {
    title: "DevOps & Platforms",
    skills: ["Jenkins", "Git", "Linux", "Windows", "macOS"],
  },
  {
    title: "AI & Productivity",
    skills: ["ChatGPT", "Copilot", "Gemini", "Cursor", "Claude"],
  },
  {
    title: "Certifications",
    skills: ["CCNA", "AWS CCP", "CCAR-F", "Python Dev", "Automation Testing"],
  },
] as const;

export default function SkillsSection() {
  return (
    <section id="skills" className="section-m">
      <div className="container">
        <div className="stack stack--4-7 seam">
          <div className="stack__pane">
            <h2>A toolbox built for reliability.</h2>
            <p className="lead text-ink-2">
              The stack I reach for when designing test frameworks, automating
              flows, and shipping releases I can stand behind.
            </p>
          </div>

          <ul className="rows stack__body">
            {SKILL_GROUPS.map((group) => (
              <li key={group.title}>
                <h3>{group.title}</h3>
                <ul className="tags text-base" aria-label={group.title}>
                  {group.skills.map((s) => (
                    <li key={s}>{s}</li>
                  ))}
                </ul>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
