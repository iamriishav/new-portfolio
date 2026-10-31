import { Linkedin, Github, Mail, ArrowUp, Heart } from "lucide-react";
import { useState, useEffect } from "react";

const SOCIAL = [
  {
    icon: Linkedin,
    href: "https://linkedin.com/in/iamriishav",
    label: "LinkedIn",
  },
  {
    icon: Github,
    href: "https://github.com/iamriishav",
    label: "GitHub",
  },
  {
    icon: Mail,
    href: "mailto:rajakrishav395@gmail.com",
    label: "Email",
  },
] as const;

const QUICK_LINKS = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Work" },
  { id: "contact", label: "Contact" },
] as const;

export default function Footer() {
  const [showScrollTop, setShowScrollTop] = useState(false);
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    let raf = 0;
    const onScroll = () => {
      if (raf) return;
      raf = window.requestAnimationFrame(() => {
        const top = window.scrollY;
        const max =
          document.documentElement.scrollHeight - window.innerHeight;
        setShowScrollTop(top > 500);
        setProgress(max > 0 ? Math.min(1, Math.max(0, top / max)) : 0);
        raf = 0;
      });
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: "smooth" });
  };

  const radius = 18;
  const circumference = 2 * Math.PI * radius;
  const dashoffset = circumference * (1 - progress);

  return (
    <footer className="border-t border-rule">
      <div className="container grid grid-cols-1 gap-12 py-16 min-[960px]:grid-cols-12">
        <div className="min-[960px]:col-span-7">
          <p className="wordmark">
            rishav<span className="wordmark__tld">.dev</span>
          </p>
          <p className="measure mt-4 text-ink-2">
            Senior Quality Engineer building automation, test frameworks, and
            tooling that keeps shipping software easy. Bengaluru, IN. Open to
            new opportunities.
          </p>
        </div>

        <nav
          aria-label="Footer"
          className="min-[960px]:col-span-2 min-[960px]:col-start-9"
        >
          <p className="text-sm text-ink-3">Quick links</p>
          <ul className="mt-3 grid grid-cols-2 gap-x-6 min-[960px]:grid-cols-1">
            {QUICK_LINKS.map((link) => (
              <li key={link.id}>
                <button
                  type="button"
                  onClick={() => scrollTo(link.id)}
                  className="nav__link px-0"
                >
                  {link.label}
                </button>
              </li>
            ))}
          </ul>
        </nav>

        <div className="min-[960px]:col-span-2 min-[960px]:col-start-11">
          <p className="text-sm text-ink-3">Online</p>
          <div className="mt-3 flex gap-2">
            {SOCIAL.map((s) => (
              <a
                key={s.label}
                href={s.href}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={s.label}
                className="icon-link"
              >
                <s.icon aria-hidden />
              </a>
            ))}
          </div>
        </div>
      </div>

      <div className="container">
        <div className="flex flex-col gap-2 border-t border-rule py-6 text-sm text-ink-3 sm:flex-row sm:justify-between sm:pr-20">
          <p>© {new Date().getFullYear()} Rishav Kumar Rajak.</p>
          <p className="inline-flex items-center gap-1.5">
            Made with
            <Heart className="h-3.5 w-3.5 text-ink-2" role="img" aria-label="love" />
            and lots of coffee.
          </p>
        </div>
      </div>

      {showScrollTop && (
        <button
          type="button"
          onClick={() =>
            window.scrollTo({ top: 0, behavior: "smooth" })
          }
          aria-label="Scroll to top"
          className="to-top"
        >
          <svg
            viewBox="0 0 48 48"
            className="absolute inset-0 h-full w-full -rotate-90"
            aria-hidden
          >
            <circle
              cx="24"
              cy="24"
              r={radius}
              fill="none"
              className="to-top__track"
              strokeWidth="2"
            />
            <circle
              cx="24"
              cy="24"
              r={radius}
              fill="none"
              className="to-top__value"
              strokeWidth="2"
              strokeLinecap="round"
              strokeDasharray={circumference}
              strokeDashoffset={dashoffset}
            />
          </svg>
          <ArrowUp className="relative h-4 w-4" aria-hidden />
        </button>
      )}
    </footer>
  );
}
