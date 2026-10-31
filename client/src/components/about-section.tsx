import profileImage from "@assets/profile_1752401362177.webp";

const STATEMENT =
  "Quality isn’t a checkbox at the end. It’s a mindset I build in from the first commit: resilient automation, fast feedback, and software that holds up in the real world.";

const FACTS = [
  { term: "Employer", label: "Persistent Systems", tone: "text-ink" },
  { term: "Based in", label: "Bengaluru, IN", tone: "text-ink" },
  { term: "Experience", label: "2+ years", tone: "measured text-cool" },
  { term: "Status", label: "Open to roles", tone: "text-signal" },
] as const;

export default function AboutSection() {
  return (
    <section id="about" className="section-l">
      <div className="container">
        <p className="statement">{STATEMENT}</p>

        <div className="stack stack--5-6 mt-24">
          <figure className="stack__pane m-0">
            <div
              className="portrait"
              data-slot="portrait"
              data-alt="Rishav Kumar Rajak, head and shoulders, in good light"
            >
              <img
                src={profileImage}
                alt="Rishav Kumar Rajak"
                width={804}
                height={1074}
                loading="lazy"
                draggable={false}
              />
            </div>
            <figcaption className="mt-3 text-sm text-ink-2">
              Currently Senior QE, Persistent Systems
            </figcaption>
          </figure>

          <div className="stack__body">
            <h2>The engineer behind the tests.</h2>
            <p className="measure mt-6 text-ink-2">
              I’m a quality engineer with{" "}
              <span className="text-ink">2+ years</span> of experience turning
              fragile, manual workflows into resilient automation. I care about
              test clarity, fast feedback loops, and shipping software that
              holds up under real-world conditions.
            </p>
            <p className="measure mt-4 text-ink-2">
              Right now I’m embedded with the{" "}
              <span className="text-ink">Cisco</span> team via Persistent
              Systems, owning automation for configuration templates and backup
              &amp; restore, running regression on daily builds, and building
              internal tooling that keeps the team unblocked.
            </p>

            <dl className="facts mt-10">
              {FACTS.map((f) => (
                <div key={f.term}>
                  <dt>{f.term}</dt>
                  <dd className={f.tone}>{f.label}</dd>
                </div>
              ))}
            </dl>
          </div>
        </div>
      </div>
    </section>
  );
}
