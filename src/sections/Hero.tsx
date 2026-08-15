import { motion } from "motion/react";
import { ArrowDownRight, Github, Linkedin, Mail, Sparkles } from "lucide-react";
import { Magnetic } from "@/components/Magnetic";
import { profile } from "@/data/portfolio";
import adnanAsset from "@/assets/adnan.jpg.asset.json";

const floatingSymbols = [
  { text: "{ }", top: "18%", left: "8%", delay: 0 },
  { text: "</>", top: "68%", left: "12%", delay: 0.6 },
  { text: "RAG", top: "26%", left: "88%", delay: 1.1 },
  { text: "AI", top: "74%", left: "84%", delay: 1.6 },
];

function scrollTo(id: string) {
  document.getElementById(id)?.scrollIntoView({ behavior: "smooth", block: "start" });
}

export function Hero() {
  return (
    <section id="home" className="relative overflow-hidden pt-32 pb-20 sm:pt-40 sm:pb-28">
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="absolute inset-0 hero-glow" />
        <div className="absolute inset-0 grid-backdrop opacity-40" />
        {floatingSymbols.map((symbol) => (
          <motion.span
            key={symbol.text}
            className="absolute hidden font-mono text-sm text-primary/25 lg:block"
            style={{ top: symbol.top, left: symbol.left }}
            animate={{ y: [0, -14, 0], opacity: [0.25, 0.6, 0.25] }}
            transition={{
              duration: 7,
              repeat: Infinity,
              delay: symbol.delay,
              ease: "easeInOut",
            }}
          >
            {symbol.text}
          </motion.span>
        ))}
      </div>

      <div className="relative mx-auto grid max-w-6xl items-center gap-14 px-5 sm:px-8 lg:grid-cols-[1.15fr_0.85fr]">
        <div>
          <motion.span
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 rounded-full border border-border bg-surface/60 px-3.5 py-1.5 font-mono text-xs tracking-wide text-muted-foreground"
          >
            <Sparkles className="size-3.5 text-primary" aria-hidden />
            {profile.badge}
          </motion.span>

          <h1 className="mt-6 text-4xl leading-[1.08] font-semibold sm:text-5xl lg:text-6xl">
            {profile.headline.map((line, index) => (
              <motion.span
                key={line}
                className={index === 1 ? "block text-gradient" : "block"}
                initial={{ opacity: 0, y: 24 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.7, delay: 0.1 + index * 0.12, ease: [0.22, 1, 0.36, 1] }}
              >
                {line}
              </motion.span>
            ))}
          </h1>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.36 }}
            className="mt-6 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg"
          >
            {profile.intro}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.46 }}
            className="mt-9 flex flex-wrap items-center gap-3"
          >
            <Magnetic strength={0.2}>
              <button
                onClick={() => scrollTo("projects")}
                data-cursor-label="Work"
                className="group inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-semibold text-primary-foreground transition-shadow hover:shadow-[var(--shadow-glow)]"
              >
                View My Work
                <ArrowDownRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
              </button>
            </Magnetic>
            <Magnetic strength={0.16}>
              <button
                onClick={() => scrollTo("contact")}
                className="inline-flex items-center gap-2 rounded-full border border-border bg-surface/60 px-6 py-3 text-sm font-semibold transition-colors hover:border-primary/50 hover:text-primary"
              >
                Let's Connect
              </button>
            </Magnetic>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="mt-9 flex flex-wrap items-center gap-6"
          >
            <span className="inline-flex items-center gap-2 text-sm text-muted-foreground">
              <span className="relative flex size-2">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-primary/70" />
                <span className="relative inline-flex size-2 rounded-full bg-primary" />
              </span>
              {profile.availability}
            </span>
            <div className="flex items-center gap-2">
              {[
                { href: profile.github, label: "GitHub", Icon: Github },
                { href: profile.linkedin, label: "LinkedIn", Icon: Linkedin },
                { href: `mailto:${profile.email}`, label: "Email", Icon: Mail },
              ].map(({ href, label, Icon }) => (
                <a
                  key={label}
                  href={href}
                  target={href.startsWith("mailto") ? undefined : "_blank"}
                  rel="noreferrer noopener"
                  aria-label={label}
                  className="grid size-10 place-items-center rounded-full border border-border bg-surface/60 text-muted-foreground transition-all hover:-translate-y-0.5 hover:border-primary/50 hover:text-primary"
                >
                  <Icon className="size-4" aria-hidden />
                </a>
              ))}
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.22, 1, 0.36, 1] }}
          className="relative mx-auto w-full max-w-sm"
        >
          <div className="absolute -inset-4 -z-10 rounded-[2rem] bg-primary/10 blur-2xl" />
          <div className="glass-panel overflow-hidden rounded-[1.75rem] p-3">
            <img
              src={adnanAsset.url}
              alt="Portrait of Muhammad Adnan, Software Engineer and AI Developer"
              width={512}
              height={512}
              loading="eager"
              className="w-full rounded-[1.4rem] object-cover"
            />
            <div className="flex items-center justify-between gap-3 px-2 pt-3 pb-1">
              <div>
                <p className="font-display text-sm font-semibold">{profile.name}</p>
                <p className="font-mono text-[11px] text-muted-foreground">
                  {profile.roles.join(" • ")}
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
