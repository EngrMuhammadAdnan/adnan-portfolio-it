import { motion } from "motion/react";
import { Briefcase } from "lucide-react";
import { SectionHeading } from "@/components/SectionHeading";
import { experience } from "@/data/portfolio";

export function Experience() {
  return (
    <section id="experience" className="relative py-24 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Experience"
          title="Where I've worked."
          description="Internship, freelance and independent client work across software, web and mobile development."
        />

        <ol className="relative mt-12 space-y-8 border-l border-border pl-6 sm:pl-10">
          {experience.map((item, index) => (
            <motion.li
              key={item.company}
              initial={{ opacity: 0, x: -18 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.55, delay: index * 0.08, ease: [0.22, 1, 0.36, 1] }}
              className="relative"
            >
              <span className="absolute -left-[calc(1.5rem+9px)] top-1.5 grid size-[18px] place-items-center rounded-full border border-primary/50 bg-background sm:-left-[calc(2.5rem+9px)]">
                <span className="size-1.5 rounded-full bg-primary" />
              </span>

              <div className="glass-panel card-hover rounded-2xl p-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3 className="font-display text-base font-semibold">{item.company}</h3>
                  <span className="rounded-full border border-border px-2.5 py-0.5 font-mono text-[11px] text-muted-foreground">
                    {item.period}
                  </span>
                </div>
                <p className="mt-1 inline-flex items-center gap-2 text-sm text-primary">
                  <Briefcase className="size-3.5" aria-hidden />
                  {item.role}
                </p>
                <ul className="mt-4 space-y-1.5">
                  {item.points.map((point) => (
                    <li key={point} className="flex gap-2 text-sm text-muted-foreground">
                      <span className="mt-1.5 size-1 shrink-0 rounded-full bg-primary/70" />
                      {point}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.li>
          ))}
        </ol>
      </div>
    </section>
  );
}
