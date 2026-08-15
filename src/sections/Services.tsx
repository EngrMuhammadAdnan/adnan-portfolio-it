import { motion } from "motion/react";
import { Layers, Plug, Smartphone, Sparkles, type LucideIcon } from "lucide-react";
import { SectionHeading } from "@/components/SectionHeading";
import { StaggerGroup, staggerItem } from "@/components/Reveal";
import { services } from "@/data/portfolio";

const iconMap: Record<string, LucideIcon> = { Sparkles, Smartphone, Layers, Plug };

export function Services() {
  return (
    <section className="relative py-24 sm:py-28">
      <div className="mx-auto max-w-6xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Services"
          title="What I can help you build."
          description="Focused on the areas I actively work in — AI applications, mobile products and the backends behind them."
        />

        <StaggerGroup className="mt-12 grid gap-5 md:grid-cols-2">
          {services.map((service) => {
            const Icon = iconMap[service.icon] ?? Sparkles;
            return (
              <motion.article
                key={service.title}
                variants={staggerItem}
                data-cursor="hover"
                className="group glass-panel card-hover rounded-2xl p-6"
              >
                <div className="flex items-center gap-3">
                  <span className="grid size-10 place-items-center rounded-xl border border-primary/30 bg-primary/10 text-primary transition-transform duration-300 group-hover:-translate-y-0.5">
                    <Icon className="size-5" aria-hidden />
                  </span>
                  <h3 className="font-display text-base font-semibold">{service.title}</h3>
                </div>
                <ul className="mt-5 grid gap-2 sm:grid-cols-2">
                  {service.items.map((item) => (
                    <li key={item} className="flex gap-2 text-sm text-muted-foreground">
                      <span className="mt-1.5 size-1 shrink-0 rounded-full bg-primary/70" />
                      {item}
                    </li>
                  ))}
                </ul>
              </motion.article>
            );
          })}
        </StaggerGroup>
      </div>
    </section>
  );
}
