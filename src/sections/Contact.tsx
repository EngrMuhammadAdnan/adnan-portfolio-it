import { useState } from "react";
import { motion } from "motion/react";
import { Github, Linkedin, Loader2, Mail, MapPin, Phone, Send } from "lucide-react";
import { toast } from "sonner";
import { SectionHeading } from "@/components/SectionHeading";
import { Reveal } from "@/components/Reveal";
import { Magnetic } from "@/components/Magnetic";
import { profile } from "@/data/portfolio";
import { contactSchema, sendContactMessage, type ContactValues } from "@/utils/contact";

const empty: ContactValues = { name: "", email: "", subject: "", message: "" };

const fields = [
  { name: "name", label: "Name", type: "text", placeholder: "Your full name" },
  { name: "email", label: "Email", type: "email", placeholder: "you@company.com" },
  { name: "subject", label: "Subject", type: "text", placeholder: "What is this about?" },
] as const;

export function Contact() {
  const [values, setValues] = useState<ContactValues>(empty);
  const [errors, setErrors] = useState<Partial<Record<keyof ContactValues, string>>>({});
  const [sending, setSending] = useState(false);

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    if (sending) return;

    const parsed = contactSchema.safeParse(values);
    if (!parsed.success) {
      const next: Partial<Record<keyof ContactValues, string>> = {};
      for (const issue of parsed.error.issues) {
        const key = issue.path[0] as keyof ContactValues;
        if (!next[key]) next[key] = issue.message;
      }
      setErrors(next);
      toast.error("Please fix the highlighted fields.");
      return;
    }

    setErrors({});
    setSending(true);
    try {
      const result = await sendContactMessage(parsed.data);
      if (result.mode === "sent") {
        toast.success("Message sent", {
          description: "Thanks for reaching out — I'll reply as soon as I can.",
        });
        setValues(empty);
      } else {
        toast.info("Opening your email app", {
          description: `Your message is pre-filled and addressed to ${profile.email}.`,
        });
      }
    } catch (error) {
      toast.error("Message not sent", {
        description:
          error instanceof Error ? error.message : "Something went wrong. Please try again.",
      });
    } finally {
      setSending(false);
    }
  };

  const update = (key: keyof ContactValues, value: string) => {
    setValues((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) setErrors((prev) => ({ ...prev, [key]: undefined }));
  };

  return (
    <section id="contact" className="relative overflow-hidden py-24 sm:py-28">
      <div aria-hidden className="pointer-events-none absolute inset-0 hero-glow opacity-70" />
      <div className="relative mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Contact"
          title="Let's Build Something Intelligent."
          description="Have a project, idea, or opportunity? Let's discuss how we can turn it into a practical software solution."
        />

        <div className="mt-12 grid gap-6 lg:grid-cols-[0.85fr_1.15fr]">
          <Reveal className="space-y-3">
            {[
              { Icon: Mail, label: "Email", value: profile.email, href: `mailto:${profile.email}` },
              {
                Icon: Phone,
                label: "Phone",
                value: profile.phone,
                href: `tel:${profile.phone.replace(/\s/g, "")}`,
              },
              {
                Icon: Linkedin,
                label: "LinkedIn",
                value: "linkedin.com/in/muhammadadnan",
                href: profile.linkedin,
              },
              {
                Icon: Github,
                label: "GitHub",
                value: "github.com/muhammadadnan",
                href: profile.github,
              },
              { Icon: MapPin, label: "Location", value: profile.location, href: "" },
            ].map(({ Icon, label, value, href }) => {
              const content = (
                <span className="flex items-center gap-4">
                  <span className="grid size-10 shrink-0 place-items-center rounded-xl border border-primary/30 bg-primary/10 text-primary">
                    <Icon className="size-4" aria-hidden />
                  </span>
                  <span className="min-w-0">
                    <span className="block font-mono text-[10px] tracking-[0.2em] text-muted-foreground uppercase">
                      {label}
                    </span>
                    <span className="block truncate text-sm">{value}</span>
                  </span>
                </span>
              );
              return href ? (
                <a
                  key={label}
                  href={href}
                  target={href.startsWith("http") ? "_blank" : undefined}
                  rel="noreferrer noopener"
                  className="glass-panel card-hover block rounded-2xl p-4"
                >
                  {content}
                </a>
              ) : (
                <div key={label} className="glass-panel rounded-2xl p-4">
                  {content}
                </div>
              );
            })}
          </Reveal>

          <Reveal delay={0.1}>
            <form onSubmit={handleSubmit} noValidate className="glass-panel rounded-3xl p-5 sm:p-7">
              <div className="grid gap-4 sm:grid-cols-2">
                {fields.map((field, index) => (
                  <div key={field.name} className={index === 2 ? "sm:col-span-2" : undefined}>
                    <label
                      htmlFor={field.name}
                      className="mb-1.5 block font-mono text-[11px] tracking-[0.15em] text-muted-foreground uppercase"
                    >
                      {field.label}
                    </label>
                    <input
                      id={field.name}
                      name={field.name}
                      type={field.type}
                      value={values[field.name]}
                      onChange={(event) => update(field.name, event.target.value)}
                      placeholder={field.placeholder}
                      aria-invalid={Boolean(errors[field.name])}
                      aria-describedby={errors[field.name] ? `${field.name}-error` : undefined}
                      className="w-full rounded-xl border border-input bg-background/50 px-4 py-3 text-sm outline-none transition-colors placeholder:text-muted-foreground/60 focus:border-primary/60 focus:ring-2 focus:ring-primary/20"
                    />
                    {errors[field.name] ? (
                      <p id={`${field.name}-error`} className="mt-1.5 text-xs text-destructive">
                        {errors[field.name]}
                      </p>
                    ) : null}
                  </div>
                ))}

                <div className="sm:col-span-2">
                  <label
                    htmlFor="message"
                    className="mb-1.5 block font-mono text-[11px] tracking-[0.15em] text-muted-foreground uppercase"
                  >
                    Message
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows={6}
                    value={values.message}
                    onChange={(event) => update("message", event.target.value)}
                    placeholder="Tell me about your project, idea or role…"
                    aria-invalid={Boolean(errors.message)}
                    aria-describedby={errors.message ? "message-error" : undefined}
                    className="w-full resize-y rounded-xl border border-input bg-background/50 px-4 py-3 text-sm outline-none transition-colors placeholder:text-muted-foreground/60 focus:border-primary/60 focus:ring-2 focus:ring-primary/20"
                  />
                  {errors.message ? (
                    <p id="message-error" className="mt-1.5 text-xs text-destructive">
                      {errors.message}
                    </p>
                  ) : null}
                </div>
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                <p className="max-w-xs text-xs text-muted-foreground">
                  Messages are delivered straight to {profile.email}.
                </p>
                <Magnetic strength={0.14}>
                  <motion.button
                    type="submit"
                    disabled={sending}
                    whileTap={{ scale: 0.97 }}
                    className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-shadow hover:shadow-[var(--shadow-glow)] disabled:opacity-60"
                  >
                    {sending ? (
                      <Loader2 className="size-4 animate-spin" aria-hidden />
                    ) : (
                      <Send className="size-4" aria-hidden />
                    )}
                    {sending ? "Sending…" : "Send Message"}
                  </motion.button>
                </Magnetic>
              </div>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
