type Status = "current" | "previous" | "education";

interface Experience {
  title: string;
  company: string;
  location?: string;
  period: string;
  duration?: string;
  status: Status;
  description: string;
  skills: readonly string[];
}

const EXPERIENCES: readonly Experience[] = [
  {
    title: "Lead Quality Engineer",
    company: "Persistent Systems",
    location: "Client: Cisco, Bengaluru",
    period: "Nov 2024 to Present",
    duration: "Current role",
    status: "current",
    description:
      "Owning automation for Configuration Template and Configuration Backup & Restore. I run regression on daily builds, triage critical defects, and ship internal tooling that keeps the team unblocked.",
    skills: ["GUI Automation", "Regression", "Python", "API Testing", "Defect Management"],
  },
  {
    title: "Software Engineer Trainee",
    company: "Cisco",
    location: "Bengaluru",
    period: "Nov 2023 to Nov 2024",
    duration: "1 year",
    status: "previous",
    description:
      "Worked across Performance Monitoring, Faults, Grouping, and Inventory. Built and maintained the CelVM regression environment, automated 150+ flows, and managed golden-config backups & build image upgrades.",
    skills: ["GUI Automation", "Git", "Python", "Linux"],
  },
  {
    title: "B.Tech, Information Technology",
    company: "Birsa Institute of Technology, Sindri",
    location: "Dhanbad, Jharkhand",
    period: "Aug 2019 to May 2023",
    duration: "GPA 8.06 / 10",
    status: "education",
    description:
      "Built a strong CS foundation across data structures, algorithms, databases, and software engineering: the toolkit I rely on for systems thinking and test design today.",
    skills: ["Software Engineering", "DSA", "Databases", "IT"],
  },
];

export default function ExperienceSection() {
  return (
    <section id="experience" className="section-tail">
      <div className="container">
        <div className="stack stack--4-7 seam">
          <div className="stack__pane">
            <h2>Where I’ve been.</h2>
            <p className="lead text-ink-2">
              The roles and learnings that shaped how I approach quality
              engineering today.
            </p>
          </div>

          <ol className="trail stack__body">
            {EXPERIENCES.map((exp) => (
              <li key={exp.title} className="trail__entry" data-status={exp.status}>
                <div className="trail__meta">
                  <span className="measured text-cool">{exp.period}</span>
                  {exp.duration && (
                    <span className="text-ink-3">{exp.duration}</span>
                  )}
                </div>

                <h3 className="mt-5">{exp.title}</h3>
                <p className="mt-2 text-ink-2">
                  {exp.company}
                  {exp.location ? (
                    <span className="block text-sm text-ink-3">
                      {exp.location}
                    </span>
                  ) : null}
                </p>

                <p className="measure mt-5 text-ink-3">{exp.description}</p>

                <ul className="tags mt-5" aria-label={`${exp.title} skills`}>
                  {exp.skills.map((s) => (
                    <li key={s}>{s}</li>
                  ))}
                </ul>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </section>
  );
}
