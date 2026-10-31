import { useState, useEffect, useCallback, useRef } from "react";

const NAV_ITEMS = [
  { id: "home", label: "Home" },
  { id: "about", label: "About" },
  { id: "experience", label: "Experience" },
  { id: "projects", label: "Work" },
  { id: "contact", label: "Contact" },
] as const;

const RESUME_URL = "/Rishav_Kumar_Rajak_Resume.pdf";

const SOCIAL_LINKS = [
  { href: "https://github.com/iamriishav", label: "GitHub" },
  { href: "https://linkedin.com/in/iamriishav", label: "LinkedIn" },
  { href: "mailto:rajakrishav395@gmail.com", label: "Email" },
] as const;

type NavMode = "top" | "bar" | "hidden";

export default function Navigation() {
  const [activeSection, setActiveSection] = useState<string>("home");
  const [mode, setMode] = useState<NavMode>("top");
  const navigationTargetRef = useRef<string | null>(null);
  const scrollEndTimerRef = useRef<number | null>(null);
  const lastScrollYRef = useRef(0);

  useEffect(() => {
    let raf = 0;

    const getVisibleSection = () => {
      let found: string = "home";
      for (const item of NAV_ITEMS) {
        const el = document.getElementById(item.id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= 140 && rect.bottom > 140) {
          found = item.id;
          break;
        }
      }
      return found;
    };

    const onScroll = () => {
      if (raf) return;
      raf = window.requestAnimationFrame(() => {
        const y = window.scrollY;
        const delta = y - lastScrollYRef.current;
        if (y <= 40) setMode("top");
        else if (delta > 4) setMode("hidden");
        else if (delta < -4) setMode("bar");
        lastScrollYRef.current = y;

        if (navigationTargetRef.current) {
          if (scrollEndTimerRef.current !== null) {
            window.clearTimeout(scrollEndTimerRef.current);
          }
          scrollEndTimerRef.current = window.setTimeout(() => {
            navigationTargetRef.current = null;
            scrollEndTimerRef.current = null;
            setActiveSection(getVisibleSection());
          }, 150);
        } else {
          setActiveSection(getVisibleSection());
        }

        raf = 0;
      });
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (raf) window.cancelAnimationFrame(raf);
      if (scrollEndTimerRef.current !== null) {
        window.clearTimeout(scrollEndTimerRef.current);
      }
    };
  }, []);

  const scrollToSection = useCallback((id: string) => {
    const section = document.getElementById(id);
    if (!section) return;

    navigationTargetRef.current = id;
    setActiveSection(id);

    if (scrollEndTimerRef.current !== null) {
      window.clearTimeout(scrollEndTimerRef.current);
    }
    scrollEndTimerRef.current = window.setTimeout(() => {
      navigationTargetRef.current = null;
      scrollEndTimerRef.current = null;
    }, 1200);

    section.scrollIntoView({ behavior: "smooth" });
  }, []);

  return (
    <header className="nav" data-mode={mode} role="banner">
      <div className="nav__banner">
        <div className="container flex h-full items-center justify-between gap-6">
          <p className="flex items-center gap-4">
            <span className="chip chip--person" role="status">
              Available for new opportunities
            </span>
            <span className="nav__place text-ink-3">Bengaluru, IN</span>
          </p>
          <ul className="nav__social items-center gap-5">
            {SOCIAL_LINKS.map((s) => (
              <li key={s.label}>
                <a
                  href={s.href}
                  target={s.href.startsWith("http") ? "_blank" : undefined}
                  rel="noopener noreferrer"
                  className="link"
                >
                  {s.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <div className="nav__bar">
        <nav
          aria-label="Primary"
          className="container flex h-full items-center justify-between gap-6"
        >
          <button
            type="button"
            onClick={() => scrollToSection("home")}
            className="wordmark"
            aria-label="Go to top"
          >
            rishav<span className="wordmark__tld">.dev</span>
          </button>

          <ul className="hidden items-center gap-2 min-[960px]:flex">
            {NAV_ITEMS.slice(1).map((item) => {
              const active = activeSection === item.id;
              return (
                <li key={item.id}>
                  <button
                    type="button"
                    onClick={() => scrollToSection(item.id)}
                    aria-current={active ? "page" : undefined}
                    className="nav__link"
                  >
                    {item.label}
                  </button>
                </li>
              );
            })}
          </ul>

          <div className="flex items-center gap-2">
            <a href={RESUME_URL} download className="nav__link">
              Resume
            </a>
            <button
              type="button"
              onClick={() => scrollToSection("contact")}
              className="btn"
            >
              Get in touch
            </button>
          </div>
        </nav>
      </div>
    </header>
  );
}
