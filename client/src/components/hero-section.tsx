import { Download } from "lucide-react";

const RESUME_URL = "/Rishav_Kumar_Rajak_Resume.pdf";
const RESUME_FILE_NAME = "Rishav_Kumar_Rajak_Resume.pdf";

const STATS = [
  { number: 300, suffix: "+", label: "Automation scripts", caption: "shipped to date" },
  { number: 60, suffix: "+", label: "Defects caught", caption: "incl. P1 blockers" },
  { number: 40, suffix: "%", label: "Coverage uplift", caption: "on owned modules" },
  { number: 20, suffix: "%", label: "Manual effort saved", caption: "through automation" },
] as const;

const RECORD = {
  period: "Nov 2023 to Present",
  who: "Rishav Kumar Rajak",
  why: "Designing test frameworks and automation that catch problems before your users ever do.",
} as const;

export default function HeroSection() {
  const scrollToId = (id: string) =>
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });

  const handleDownloadResume = () => {
    const link = document.createElement("a");
    link.href = RESUME_URL;
    link.download = RESUME_FILE_NAME;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const [lead, ...rest] = STATS;

  return (
    <section id="home" className="hero">
      <div className="container hero__grid">
        <div className="hero__text">
          <h1 className="hero__head">
            <span>Hi, I’m Rishav.</span>
            <span>I engineer quality.</span>
          </h1>
          <p className="lead mt-8 text-ink-2">
            Senior Quality Engineer at Persistent Systems, embedded with the
            Cisco team.
          </p>
          <div className="hero__actions">
            <button
              type="button"
              onClick={() => scrollToId("contact")}
              className="btn btn--primary"
            >
              Get in touch
            </button>
            <button
              type="button"
              onClick={handleDownloadResume}
              className="btn"
            >
              <Download aria-hidden />
              Download resume
            </button>
          </div>
        </div>

        <div className="record" aria-labelledby="impact-title">
          <div className="record__head">
            <h2 id="impact-title" className="record__title">
              Impact, measured.
            </h2>
            <p className="measured text-sm text-cool">{RECORD.period}</p>
          </div>

          <div className="record__lead">
            <p className="reading">
              {lead.number}
              {lead.suffix}
            </p>
            <p>
              <span className="block text-ink">{lead.label}</span>
              <span className="block text-sm text-ink-3">{lead.caption}</span>
            </p>
          </div>

          {rest.map((s) => (
            <div key={s.label} className="record__cell">
              <p className="measured record__value">
                {s.number}
                {s.suffix}
              </p>
              <p className="record__label">
                <span className="block text-ink">{s.label}</span>
                <span className="block text-ink-3">{s.caption}</span>
              </p>
            </div>
          ))}

          <dl className="record__foot">
            <dt>Who</dt>
            <dd>
              <button
                type="button"
                onClick={() => scrollToId("about")}
                className="link-button link text-signal"
              >
                {RECORD.who}
              </button>
            </dd>
            <dt>Why</dt>
            <dd className="text-ink">{RECORD.why}</dd>
          </dl>
        </div>
      </div>
    </section>
  );
}
