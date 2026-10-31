import { useState, useRef } from "react";
import {
  Mail,
  Phone,
  MapPin,
  Linkedin,
  Loader2,
  Send,
  CheckCircle2,
  Github,
} from "lucide-react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";

const CONTACT_ENDPOINT =
  "https://getform.io/f/b62f13c8-b83c-471f-9e18-40359e5186f2";

const DIRECT_CONTACTS = [
  {
    icon: Mail,
    label: "Email",
    value: "rajakrishav395@gmail.com",
    href: "mailto:rajakrishav395@gmail.com",
  },
  {
    icon: Phone,
    label: "Phone",
    value: "+91 94727 42873",
    href: "tel:+919472742873",
  },
  {
    icon: MapPin,
    label: "Location",
    value: "Bengaluru, India",
    href: null as string | null,
  },
] as const;

const SOCIAL = [
  { icon: Linkedin, label: "LinkedIn", href: "https://linkedin.com/in/iamriishav" },
  { icon: Github, label: "GitHub", href: "https://github.com/iamriishav" },
] as const;

const FIELD =
  "h-12 rounded-pill border-ink-3 bg-paper-3 px-4 text-base text-ink placeholder:text-ink-3 hover:bg-paper md:text-base";

export default function ContactSection() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: "",
  });
  const formRef = useRef<HTMLFormElement>(null);

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    setFormData((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    const form = e.currentTarget;
    const body = new FormData(form);

    try {
      const response = await fetch(CONTACT_ENDPOINT, {
        method: "POST",
        body,
        headers: { Accept: "application/json" },
      });

      if (!response.ok) throw new Error("Form submission failed");
      setSubmitted(true);
      setFormData({ name: "", email: "", subject: "", message: "" });
      form.reset();
      setTimeout(() => setSubmitted(false), 3500);
    } catch (err) {
      alert("There was an error submitting the form. Please try again later.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="band-raised section-s">
      <div className="container stack stack--5-6">
        <div className="stack__pane">
          <h2>Let’s build something solid together.</h2>
          <p className="lead text-ink-2">
            Whether it’s test automation, quality engineering, or an
            interesting product opportunity, my inbox is always open.
          </p>

          <div className="pt-4">
            <p className="font-medium text-ink">Reach out directly</p>
            <p className="mt-1 text-sm text-ink-3">
              Fastest channels. I usually respond within 24 hours.
            </p>
            <dl className="direct mt-6">
              {DIRECT_CONTACTS.map((c) => (
                <div key={c.label}>
                  <dt>
                    <c.icon aria-hidden />
                    {c.label}
                  </dt>
                  <dd>
                    {c.href ? (
                      <a
                        href={c.href}
                        target={c.href.startsWith("http") ? "_blank" : undefined}
                        rel="noopener noreferrer"
                        className="link"
                      >
                        {c.value}
                      </a>
                    ) : (
                      c.value
                    )}
                  </dd>
                </div>
              ))}
            </dl>
          </div>

          <div className="pt-2">
            <p className="text-sm text-ink-3">Or find me online</p>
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

        <div className="stack__body">
          {submitted ? (
            <div className="flex min-h-96 flex-col justify-center" role="status">
              <CheckCircle2 className="h-8 w-8 text-ok" aria-hidden />
              <h3 className="mt-6">Message sent.</h3>
              <p className="mt-2 text-ink-2">
                Thanks for reaching out. I’ll get back to you within 24
                hours.
              </p>
            </div>
          ) : (
            <form
              ref={formRef}
              onSubmit={handleSubmit}
              autoComplete="off"
              className="flex flex-col gap-6"
            >
              <input type="hidden" name="_gotcha" />

              <h3>Tell me what you’re working on.</h3>

              <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                <div>
                  <label htmlFor="name" className="field-label">
                    Full name
                  </label>
                  <Input
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    placeholder="Your name"
                    required
                    minLength={2}
                    autoComplete="name"
                    className={FIELD}
                  />
                </div>
                <div>
                  <label htmlFor="email" className="field-label">
                    Email
                  </label>
                  <Input
                    id="email"
                    name="email"
                    type="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    placeholder="you@example.com"
                    required
                    autoComplete="email"
                    className={FIELD}
                  />
                </div>
              </div>

              <div>
                <label htmlFor="subject" className="field-label">
                  Subject
                </label>
                <Input
                  id="subject"
                  name="subject"
                  value={formData.subject}
                  onChange={handleInputChange}
                  placeholder="What’s this about?"
                  required
                  minLength={5}
                  className={FIELD}
                />
              </div>

              <div>
                <label htmlFor="message" className="field-label">
                  Message
                </label>
                <Textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleInputChange}
                  placeholder="Tell me about your project, role, or idea…"
                  className={`${FIELD} h-auto min-h-36 py-3`}
                  required
                  minLength={10}
                />
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                aria-busy={isSubmitting || undefined}
                className="btn btn--primary w-full"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="keep-motion animate-spin" aria-hidden />
                    Sending…
                  </>
                ) : (
                  <>
                    <Send aria-hidden />
                    Send message
                  </>
                )}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
