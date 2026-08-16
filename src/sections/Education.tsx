import { motion } from "motion/react";
import { GraduationCap, Trophy } from "lucide-react";
import { SectionHeading } from "@/components/SectionHeading";
import { Reveal, StaggerGroup, staggerItem } from "@/components/Reveal";
import { achievement, certifications, education } from "@/data/portfolio";

export function Education() {
  return (
    <section id="education" className="relative py-24 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading eyebrow="Education" title="Academic background." />

        <StaggerGroup className="mt-12 grid gap-4 md:grid-cols-3">
          {education.map((item) => (
            <motion.article
              key={`${item.qualification}-${item.institution}`}
              variants={staggerItem}
              className="glass-panel card-hover rounded-2xl p-5"
            >
              <span className="grid size-9 place-items-center rounded-lg border border-primary/30 bg-primary/10 text-primary">
                <GraduationCap className="size-4" aria-hidden />
              </span>
              <h3 className="mt-4 font-display text-base font-semibold">{item.qualification}</h3>
              <p className="mt-1 text-sm text-muted-foreground">{item.institution}</p>
              <p className="mt-3 font-mono text-[11px] text-primary">
                {[item.period, item.result].filter(Boolean).join(" • ")}
              </p>
            </motion.article>
          ))}
        </StaggerGroup>

        <div className="mt-16">
          <SectionHeading eyebrow="Certifications & Achievements" title="Recognition." />

          <div className="mt-10 grid gap-5 lg:grid-cols-[1fr_0.9fr]">
            <StaggerGroup className="space-y-3">
              {certifications.map((cert) => (
                <motion.div
                  key={cert.title}
                  variants={staggerItem}
                  className="glass-panel card-hover flex items-start gap-4 rounded-2xl p-5"
                >
                  <span className="grid size-11 shrink-0 place-items-center rounded-xl border border-border bg-surface-2 p-2">
                    {"logo" in cert && cert.logo ? (
                      <img
                        src={cert.logo}
                        alt={`${cert.issuer} logo`}
                        width={28}
                        height={28}
                        loading="lazy"
                        className={
                          "monochrome" in cert && cert.monochrome
                            ? "size-full object-contain brightness-0 invert"
                            : "size-full object-contain"
                        }
                      />
                    ) : (
                      <span className="font-display text-[13px] font-bold tracking-tight text-primary">
                        {"wordmark" in cert ? cert.wordmark : cert.issuer}
                      </span>
                    )}
                  </span>

                  <div>
                    <h3 className="text-sm font-semibold">{cert.title}</h3>
                    <p className="mt-1 font-mono text-[11px] text-muted-foreground">
                      {cert.issuer}
                    </p>
                  </div>

                </motion.div>
              ))}
            </StaggerGroup>

            <Reveal delay={0.1}>
              <div className="relative h-full overflow-hidden rounded-3xl border border-accent/35 bg-accent/8 p-6">
                <div aria-hidden className="absolute -top-16 -right-10 size-40 rounded-full bg-accent/15 blur-3xl" />
                <span className="grid size-11 place-items-center rounded-xl border border-accent/40 bg-accent/15 text-accent">
                  <Trophy className="size-5" aria-hidden />
                </span>
                <h3 className="mt-5 font-display text-xl font-semibold">{achievement.title}</h3>
                <p className="mt-2 text-sm text-muted-foreground">{achievement.detail}</p>
              </div>
            </Reveal>
          </div>
        </div>
      </div>
    </section>
  );
}
