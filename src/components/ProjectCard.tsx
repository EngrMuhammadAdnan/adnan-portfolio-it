import { motion } from "motion/react";
import { ArrowUpRight, Github, ExternalLink } from "lucide-react";
import type { Project } from "@/data/portfolio";
import { cn } from "@/lib/utils";

export function ProjectPreview({ project }: { project: Project }) {
  return (
    <div
      className={cn(
        "relative flex aspect-16/10 items-center justify-center overflow-hidden rounded-xl border border-border",
        project.accent === "primary" ? "bg-primary/5" : "bg-accent/5",
      )}
    >
      <div aria-hidden className="absolute inset-0 grid-backdrop opacity-50" />
      <motion.div
        className="relative px-6 text-center"
        whileHover={{ scale: 1.04 }}
        transition={{ duration: 0.4 }}
      >
        <p
          className={cn(
            "font-mono text-[10px] tracking-[0.3em] uppercase",
            project.accent === "primary" ? "text-primary" : "text-accent",
          )}
        >
          {project.tech[0]}
        </p>
        <p className="mt-2 font-display text-lg font-semibold sm:text-xl">{project.name}</p>
        <p className="mt-1 text-xs text-muted-foreground">{project.tagline}</p>
      </motion.div>
    </div>
  );
}

export function ProjectCard({
  project,
  onOpen,
  featured = false,
}: {
  project: Project;
  onOpen: () => void;
  featured?: boolean;
}) {
  return (
    <motion.article
      layout
      data-cursor="hover"
      data-cursor-label="View"
      onClick={onOpen}
      whileHover={{ y: -8 }}
      transition={{ type: "spring", stiffness: 260, damping: 24 }}
      className={cn(
        "group glass-panel relative cursor-pointer overflow-hidden rounded-3xl p-5 transition-[border-color,box-shadow] duration-300 hover:border-primary/45 hover:shadow-[var(--shadow-glow)] sm:p-6",
        featured && "lg:col-span-2 lg:grid lg:grid-cols-[1.05fr_1fr] lg:items-center lg:gap-8",
      )}
    >
      <div className="overflow-hidden rounded-xl">
        <div className="transition-transform duration-500 group-hover:scale-[1.03]">
          <ProjectPreview project={project} />
        </div>
      </div>

      <div className={cn("pt-5", featured && "lg:pt-0")}>
        <div className="flex items-start justify-between gap-4">
          <div>
            {featured ? (
              <span className="font-mono text-[10px] tracking-[0.25em] text-primary uppercase">
                Featured project
              </span>
            ) : null}
            <h3
              className={cn(
                "font-display font-semibold",
                featured ? "mt-2 text-2xl sm:text-3xl" : "text-lg",
              )}
            >
              {project.name}
            </h3>
            <p className="mt-1 text-sm text-muted-foreground">{project.tagline}</p>
          </div>
          <ArrowUpRight className="mt-1 size-5 shrink-0 text-muted-foreground transition-all duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-primary" />
        </div>

        <p className="mt-4 text-sm leading-relaxed text-muted-foreground">{project.description}</p>

        <ul className="mt-4 flex flex-wrap gap-2">
          {project.tech.map((tech) => (
            <li
              key={tech}
              className="rounded-lg border border-border bg-background/40 px-2.5 py-1 font-mono text-[11px] text-muted-foreground transition-all duration-300 group-hover:border-primary/35 group-hover:text-foreground"
            >
              {tech}
            </li>
          ))}
        </ul>

        <div className="mt-5 flex flex-wrap items-center gap-2">
          {project.github ? (
            <a
              href={project.github}
              target="_blank"
              rel="noreferrer noopener"
              onClick={(event) => event.stopPropagation()}
              className="inline-flex items-center gap-1.5 rounded-full border border-border px-3.5 py-1.5 text-xs font-medium transition-colors hover:border-primary/50 hover:text-primary"
            >
              <Github className="size-3.5" aria-hidden />
              GitHub
            </a>
          ) : null}
          {project.demo ? (
            <a
              href={project.demo}
              target="_blank"
              rel="noreferrer noopener"
              onClick={(event) => event.stopPropagation()}
              className="inline-flex items-center gap-1.5 rounded-full border border-border px-3.5 py-1.5 text-xs font-medium transition-colors hover:border-primary/50 hover:text-primary"
            >
              <ExternalLink className="size-3.5" aria-hidden />
              Live Demo
            </a>
          ) : null}
          <span className="ml-auto font-mono text-[11px] text-muted-foreground">
            Click for details
          </span>
        </div>
      </div>
    </motion.article>
  );
}
