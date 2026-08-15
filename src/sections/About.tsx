import { Brain, Cpu, Smartphone } from "lucide-react";
import { SectionHeading } from "@/components/SectionHeading";
import { Reveal, StaggerGroup, staggerItem } from "@/components/Reveal";
import { about, skillGroups } from "@/data/portfolio";
import { motion } from "motion/react";

const icons = [Cpu, Brain, Smartphone];

export function About() {
  return (
    <section id="about" className="relative py-24 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="About Me"
          title="Engineering software with intelligence built in."
        />

        <div className="mt-12 grid gap-12 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="space-y-5">
            {about.paragraphs.map((paragraph, index) => (
              <Reveal key={paragraph} delay={index * 0.08}>
                <p className="text-base leading-relaxed text-muted-foreground">{paragraph}</p>
              </Reveal>
            ))}

            <Reveal delay={0.28}>
              <div className="flex flex-wrap gap-2 pt-2">
                {skillGroups[0]?.skills.slice(0, 6).map((skill) => (
                  <span
                    key={skill}
                    className="rounded-full border border-border bg-surface/60 px-3 py-1 font-mono text-xs text-muted-foreground"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </Reveal>
          </div>

          <StaggerGroup className="space-y-4">
            {about.focus.map((item, index) => {
              const Icon = icons[index] ?? Cpu;
              return (
                <motion.article
                  key={item.title}
                  variants={staggerItem}
                  className="glass-panel card-hover rounded-2xl p-5"
                >
                  <div className="flex items-start gap-4">
                    <span className="grid size-10 shrink-0 place-items-center rounded-xl border border-primary/30 bg-primary/10 text-primary">
                      <Icon className="size-5" aria-hidden />
                    </span>
                    <div>
                      <h3 className="font-display text-base font-semibold">{item.title}</h3>
                      <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                        {item.description}
                      </p>
                    </div>
                  </div>
                </motion.article>
              );
            })}
          </StaggerGroup>
        </div>
      </div>
    </section>
  );
}
