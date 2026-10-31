import { useEffect, useRef, useState } from "react";
import { Github } from "lucide-react";
import cabImage from "@assets/pro-cab_1752402845053.webp";
import lawyericImage from "@assets/pro-lawyeric_1752402845054.webp";
import quoteImage from "@assets/pro-quote_1752402845055.webp";
import weatherImage from "@assets/pro-weather_1752402863492.webp";

interface Project {
  name: string;
  tagline: string;
  description: string;
  technologies: readonly string[];
  image: string;
  github: string;
  live: string;
}

const PROJECTS: readonly Project[] = [
  {
    name: "Skyline Weather",
    tagline: "Real-time forecasts",
    description:
      "A real-time weather app with city-specific search, built on React and the OpenWeatherMap API, with a responsive UI and cleanly separated data and presentation layers.",
    technologies: ["React.js", "CSS", "OpenWeatherMap API", "Responsive"],
    image: weatherImage,
    github: "https://github.com/iamriishav/skyline",
    live: "https://skylineweather.vercel.app/",
  },
  {
    name: "Daily Quotes",
    tagline: "A dose of inspiration",
    description:
      "A small daily-inspiration app that pulls a fresh quote from a public API on every load: lightweight, fast, and made to brighten the morning.",
    technologies: ["HTML", "CSS", "JavaScript", "REST API"],
    image: quoteImage,
    github: "https://github.com/iamriishav/yourdailyquotes",
    live: "https://yourdailyquotes.netlify.app/",
  },
  {
    name: "Lawyeric",
    tagline: "Legal docs, simplified",
    description:
      "A web platform for legal document preparation and delivery, built end-to-end with PHP and MySQL, from auth and forms to document generation.",
    technologies: ["HTML", "CSS", "JavaScript", "PHP", "MySQL"],
    image: lawyericImage,
    github: "https://github.com/iamriishav/lawyeric",
    live: "https://lawyeric.000webhostapp.com/",
  },
  {
    name: "RideWithMe",
    tagline: "Cars on demand",
    description:
      "A car-rental web application supporting both personal and business bookings, backed by a full PHP/MySQL stack and a responsive Tailwind front end.",
    technologies: ["HTML", "CSS", "JavaScript", "PHP", "MySQL", "Tailwind"],
    image: cabImage,
    github: "https://github.com/iamriishav/RideWithMe-CabService",
    live: "https://ridewithmecabservice.000webhostapp.com/",
  },
];

const shotId = (name: string) =>
  `project-${name.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`;

export default function ProjectsSection() {
  const [active, setActive] = useState(0);
  const shotRefs = useRef<(HTMLElement | null)[]>([]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActive(Number((entry.target as HTMLElement).dataset.index));
          }
        }
      },
      { rootMargin: "-45% 0px -45% 0px" }
    );
    shotRefs.current.forEach((el) => el && observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <section id="projects" className="band-deep section-s">
      <div className="container stack stack--4-8">
        <div className="stack__pane">
          <h2>Things I’ve shipped.</h2>
          <p className="lead text-ink-2">
            A few side projects, prototypes, and experiments, built to explore
            new corners of the stack.
          </p>
          <ul className="index hidden min-[960px]:block" aria-label="Projects">
            {PROJECTS.map((project, i) => (
              <li key={project.name}>
                <a
                  href={`#${shotId(project.name)}`}
                  aria-current={i === active ? "true" : undefined}
                  className="index__link"
                >
                  {project.name}
                  <span className="block text-sm text-ink-3">
                    {project.tagline}
                  </span>
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="shots stack__body">
          {PROJECTS.map((project, i) => (
            <article
              key={project.name}
              id={shotId(project.name)}
              ref={(el) => {
                shotRefs.current[i] = el;
              }}
              data-index={i}
              className="shot"
            >
              <div
                className="shot__frame"
                data-slot={`project-${i + 1}`}
                data-kind="product"
                data-alt={`${project.name}, its main screen`}
              >
                <img
                  src={project.image}
                  alt={`Screenshot of ${project.name}`}
                  width={1920}
                  height={1080}
                  loading="lazy"
                />
              </div>

              <div className="shot__head">
                <h3>{project.name}</h3>
                <p className="text-sm text-ink-3 min-[960px]:hidden">
                  {project.tagline}
                </p>
              </div>
              <p className="measure mt-3 text-ink-3">{project.description}</p>
              <ul className="tags mt-4" aria-label={`${project.name} stack`}>
                {project.technologies.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>

              <div className="shot__actions">
                <a
                  href={project.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="link font-medium"
                >
                  Visit live
                </a>
                <a
                  href={project.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={`${project.name} source`}
                  className="icon-link"
                >
                  <Github aria-hidden />
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
