import type { Config } from "tailwindcss";

// Every colour is a token from client/src/tokens.css; <alpha-value> keeps the
// opacity modifiers the shadcn primitives use (bg-primary/90) working.
const token = (name: string) =>
  `color-mix(in oklab, var(${name}) calc(<alpha-value> * 100%), transparent)`;

export default {
  darkMode: ["class"],
  content: ["./client/index.html", "./client/src/**/*.{js,jsx,ts,tsx}"],
  corePlugins: {
    container: false,
  },
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-body)"],
        display: ["var(--font-display)"],
        mono: ["var(--font-outlier)"],
      },
      fontSize: {
        display: ["var(--text-display)", { lineHeight: "1.02" }],
        "display-s": ["var(--text-display-s)", { lineHeight: "1.05" }],
        section: ["var(--text-section)", { lineHeight: "1.05" }],
        title: ["var(--text-title)", { lineHeight: "1.2" }],
        lead: ["var(--text-lead)", { lineHeight: "1.45" }],
      },
      letterSpacing: {
        display: "var(--tracking-display)",
      },
      maxWidth: {
        container: "var(--container)",
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "var(--radius-pill)",
        sm: "calc(var(--radius-pill) - 2px)",
        card: "var(--radius-card)",
        pill: "var(--radius-pill)",
      },
      transitionTimingFunction: {
        out: "var(--ease-out)",
        in: "var(--ease-in)",
        "in-out": "var(--ease-in-out)",
      },
      transitionDuration: {
        micro: "var(--dur-micro)",
        short: "var(--dur-short)",
        long: "var(--dur-long)",
      },
      zIndex: {
        raised: "var(--z-raised)",
        sticky: "var(--z-sticky)",
        "sticky-nav": "var(--z-sticky-nav)",
        toast: "var(--z-toast)",
      },
      colors: {
        // Console's own names. Its --color-accent and --color-muted are
        // exposed as signal and ink-3 so they don't collide with shadcn's
        // accent (a hover surface) and muted (a quiet background).
        paper: {
          DEFAULT: token("--color-paper"),
          2: token("--color-paper-2"),
          3: token("--color-paper-3"),
        },
        ink: {
          DEFAULT: token("--color-ink"),
          2: token("--color-ink-2"),
          3: token("--color-muted"),
        },
        rule: {
          DEFAULT: token("--color-rule"),
          2: token("--color-rule-2"),
        },
        signal: {
          DEFAULT: token("--color-accent"),
          ink: token("--color-accent-ink"),
          soft: token("--color-accent-soft"),
        },
        cool: {
          DEFAULT: token("--color-cool"),
          soft: token("--color-cool-soft"),
        },
        ok: {
          DEFAULT: token("--color-ok"),
          soft: token("--color-ok-soft"),
        },
        bad: {
          DEFAULT: token("--color-bad"),
          soft: token("--color-bad-soft"),
        },
        // shadcn's names, pointed at the same tokens in index.css.
        background: token("--background"),
        foreground: token("--foreground"),
        card: {
          DEFAULT: token("--card"),
          foreground: token("--card-foreground"),
        },
        popover: {
          DEFAULT: token("--popover"),
          foreground: token("--popover-foreground"),
        },
        primary: {
          DEFAULT: token("--primary"),
          foreground: token("--primary-foreground"),
        },
        secondary: {
          DEFAULT: token("--secondary"),
          foreground: token("--secondary-foreground"),
        },
        muted: {
          DEFAULT: token("--muted"),
          foreground: token("--muted-foreground"),
        },
        accent: {
          DEFAULT: token("--accent"),
          foreground: token("--accent-foreground"),
        },
        destructive: {
          DEFAULT: token("--destructive"),
          foreground: token("--destructive-foreground"),
        },
        border: token("--border"),
        input: token("--input"),
        ring: token("--ring"),
        chart: {
          "1": token("--chart-1"),
          "2": token("--chart-2"),
          "3": token("--chart-3"),
          "4": token("--chart-4"),
          "5": token("--chart-5"),
        },
        sidebar: {
          DEFAULT: token("--sidebar-background"),
          foreground: token("--sidebar-foreground"),
          primary: token("--sidebar-primary"),
          "primary-foreground": token("--sidebar-primary-foreground"),
          accent: token("--sidebar-accent"),
          "accent-foreground": token("--sidebar-accent-foreground"),
          border: token("--sidebar-border"),
          ring: token("--sidebar-ring"),
        },
      },
      keyframes: {
        "accordion-down": {
          from: {
            height: "0",
          },
          to: {
            height: "var(--radix-accordion-content-height)",
          },
        },
        "accordion-up": {
          from: {
            height: "var(--radix-accordion-content-height)",
          },
          to: {
            height: "0",
          },
        },
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
      },
    },
  },
  plugins: [require("tailwindcss-animate"), require("@tailwindcss/typography")],
} satisfies Config;
