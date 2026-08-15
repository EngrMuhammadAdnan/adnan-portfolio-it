import { motion } from "motion/react";
import {
  Brain,
  Code2,
  Database,
  Server,
  Smartphone,
  Wrench,
  type LucideIcon,
} from "lucide-react";
import { SectionHeading } from "@/components/SectionHeading";
import { StaggerGroup, staggerItem } from "@/components/Reveal";
import { skillGroups } from "@/data/portfolio";

const iconMap: Record<string, LucideIcon> = {
  Brain,
  Code2,
  Smartphone,
  Server,
  Database,
  Wrench,
};

export function Skills() {
  return (
    <section id="skills" className="relative py-24 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Technical Skills"
          title="The stack I build with."
          description="Tools and technologies I use across AI systems, mobile applications and full-stack development."
        />

        <StaggerGroup className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((group) => {
            const Icon = iconMap[group.icon] ?? Code2;
            return (
              <motion.div
                key={group.category}
                variants={staggerItem}
                data-cursor="hover"
                className="group glass-panel card-hover rounded-2xl p-5"
              >
                <div className="flex items-center gap-3">
                  <span className="grid size-9 place-items-center rounded-lg border border-primary/30 bg-primary/10 text-primary transition-transform duration-300 group-hover:scale-110 group-hover:rotate-6">
                    <Icon className="size-4" aria-hidden />
                  </span>
                  <h3 className="font-display text-sm font-semibold tracking-tight">
                    {group.category}
                  </h3>
                </div>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <li
                      key={skill}
                      className="rounded-lg border border-border bg-background/40 px-2.5 py-1 font-mono text-[11px] text-muted-foreground transition-all duration-200 hover:-translate-y-0.5 hover:border-primary/50 hover:text-primary"
                    >
                      {skill}
                    </li>
                  ))}
                </ul>
              </motion.div>
            );
          })}
        </StaggerGroup>
      </div>
    </section>
  );
}
