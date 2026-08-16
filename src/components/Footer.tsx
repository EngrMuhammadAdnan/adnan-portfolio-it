import { FileDown, Github, Linkedin, Mail } from "lucide-react";
import { profile } from "@/data/portfolio";

export function Footer() {
  return (
    <footer className="border-t border-border py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-6 px-5 text-center sm:px-8 md:flex-row md:justify-between md:text-left">
        <div>
          <p className="font-display text-base font-semibold">{profile.name}</p>
          <p className="mt-1 font-mono text-[11px] tracking-wide text-muted-foreground">
            Software Engineer • AI Developer
          </p>
        </div>

        <div className="flex items-center gap-2">
          {[
            { href: profile.github, label: "GitHub", Icon: Github },
            { href: profile.linkedin, label: "LinkedIn", Icon: Linkedin },
            { href: `mailto:${profile.email}`, label: "Email", Icon: Mail },
            { href: profile.cv, label: "Download CV", Icon: FileDown },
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

        <p className="text-xs text-muted-foreground">
          © 2026 {profile.name}. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
