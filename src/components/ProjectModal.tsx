import { AnimatePresence, motion } from "motion/react";
import { useEffect } from "react";
import { ExternalLink, Github, X } from "lucide-react";
import type { Project } from "@/data/portfolio";
import { ProjectPreview } from "@/components/ProjectCard";

export function ProjectModal({
  project,
  onClose,
}: {
  project: Project | null;
  onClose: () => void;
}) {
  useEffect(() => {
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = project ? "hidden" : "";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [project, onClose]);

  return (
    <AnimatePresence>
      {project ? (
        <motion.div
          className="fixed inset-0 z-[95] flex items-start justify-center overflow-y-auto bg-background/85 p-4 backdrop-blur-sm sm:p-8"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label={`${project.name} details`}
        >
          <motion.div
            initial={{ opacity: 0, y: 24, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.98 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            onClick={(event) => event.stopPropagation()}
            className="glass-panel my-auto w-full max-w-3xl rounded-3xl p-5 sm:p-7"
          >
            <div className="flex items-start justify-between gap-4">
              <div>
                <span className="font-mono text-[10px] tracking-[0.25em] text-primary uppercase">
                  Project details
                </span>
                <h3 className="mt-2 font-display text-2xl font-semibold">{project.name}</h3>
                <p className="mt-1 text-sm text-muted-foreground">{project.tagline}</p>
              </div>
              <button
                onClick={onClose}
                aria-label="Close project details"
                className="grid size-9 shrink-0 place-items-center rounded-full border border-border transition-colors hover:border-primary/50 hover:text-primary"
              >
                <X className="size-4" />
              </button>
            </div>

            <div className="mt-6 overflow-hidden rounded-2xl">
              <ProjectPreview project={project} />
            </div>

            <div className="mt-6 grid gap-6 sm:grid-cols-2">
              <Block title="Problem" body={project.problem} />
              <Block title="Solution" body={project.solution} />
              <Block title="Development approach" body={project.approach} />
              <div>
                <h4 className="font-mono text-[11px] tracking-[0.2em] text-primary uppercase">
                  Key features
                </h4>
                <ul className="mt-3 space-y-1.5">
                  {project.highlights.map((item) => (
                    <li key={item} className="flex gap-2 text-sm text-muted-foreground">
                      <span className="mt-1.5 size-1 shrink-0 rounded-full bg-primary" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <div className="mt-6">
              <h4 className="font-mono text-[11px] tracking-[0.2em] text-primary uppercase">
                Technologies
              </h4>
              <ul className="mt-3 flex flex-wrap gap-2">
                {project.tech.map((tech) => (
                  <li
                    key={tech}
                    className="rounded-lg border border-border bg-background/40 px-2.5 py-1 font-mono text-[11px] text-muted-foreground"
                  >
                    {tech}
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-7 flex flex-wrap gap-2">
              {project.github ? (
                <a
                  href={project.github}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="inline-flex items-center gap-2 rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-primary-foreground"
                >
                  <Github className="size-4" aria-hidden />
                  View on GitHub
                </a>
              ) : null}
              {project.demo ? (
                <a
                  href={project.demo}
                  target="_blank"
                  rel="noreferrer noopener"
                  className="inline-flex items-center gap-2 rounded-full border border-border px-5 py-2.5 text-sm font-semibold transition-colors hover:border-primary/50 hover:text-primary"
                >
                  <ExternalLink className="size-4" aria-hidden />
                  Live demo
                </a>
              ) : null}
            </div>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}

function Block({ title, body }: { title: string; body: string }) {
  return (
    <div>
      <h4 className="font-mono text-[11px] tracking-[0.2em] text-primary uppercase">{title}</h4>
      <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{body}</p>
    </div>
  );
}
