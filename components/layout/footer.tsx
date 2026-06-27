import { Mail } from "lucide-react";
import { GitHubIcon, LinkedInIcon } from "@/components/ui/icons";
import { personal } from "@/data/personal";
import { navItems } from "@/data/navigation";

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-zinc-200 dark:border-zinc-800 bg-zinc-50 dark:bg-zinc-950">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-8 mb-10">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-3">
              <div className="w-7 h-7 rounded-md flex items-center justify-center bg-[var(--accent)] text-[var(--accent-contrast)] font-bold text-xs">
                WH
              </div>
              <span className="font-semibold text-zinc-900 dark:text-zinc-50 text-sm">
                Wajih Hassyaoui
              </span>
            </div>
            <p className="text-xs text-zinc-500 dark:text-zinc-400 leading-relaxed max-w-[220px]">
              Freelance Full-Stack Developer based in Tunisia. Building
              scalable web and mobile products for clients.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <p className="text-xs font-semibold text-zinc-900 dark:text-zinc-50 uppercase tracking-widest mb-3">
              Navigation
            </p>
            <ul className="flex flex-col gap-2">
              {navItems.map((item) => (
                <li key={item.sectionId}>
                  <a
                    href={item.href}
                    className="text-sm text-zinc-500 dark:text-zinc-400 hover:text-zinc-800 dark:hover:text-zinc-200 transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Social */}
          <div>
            <p className="text-xs font-semibold text-zinc-900 dark:text-zinc-50 uppercase tracking-widest mb-3">
              Connect
            </p>
            <div className="flex flex-col gap-2">
              <a
                href={personal.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm text-zinc-500 dark:text-zinc-400 hover:text-zinc-800 dark:hover:text-zinc-200 transition-colors"
              >
                <GitHubIcon size={14} />
                GitHub
              </a>
              <a
                href={personal.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm text-zinc-500 dark:text-zinc-400 hover:text-zinc-800 dark:hover:text-zinc-200 transition-colors"
              >
                <LinkedInIcon size={14} />
                LinkedIn
              </a>
              <a
                href={`mailto:${personal.email}`}
                className="inline-flex items-center gap-2 text-sm text-zinc-500 dark:text-zinc-400 hover:text-zinc-800 dark:hover:text-zinc-200 transition-colors"
              >
                <Mail size={14} />
                Email
              </a>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-6 border-t border-zinc-200 dark:border-zinc-800">
          <p className="text-xs text-zinc-400 dark:text-zinc-600">
            © {year} Wajih Hassyaoui. All rights reserved.
          </p>
          <p className="text-xs text-zinc-400 dark:text-zinc-600">
            Designed and built by{" "}
            <span className="text-[var(--accent)]">Wajih Hassyaoui</span>
          </p>
        </div>
      </div>
    </footer>
  );
}
