import { PROFILE } from '../data/profile';
import { AI_ATTRIBUTION, RESOURCE_CREDITS } from '../data/resources';
import { Badge } from './ui/Badge';

const CURRENT_YEAR = new Date().getFullYear();

const ResourcesFooter = () => (
  <>
    <section
      id="resources"
      aria-labelledby="resources-heading"
      className="section-anchor space-y-5"
    >
      <div className="border-b border-[var(--border)] pb-4">
        <h2 id="resources-heading" className="fluid-h2 font-bold text-[var(--heading)]">
          Resource Documentation &amp; AI Attribution
        </h2>
        <p className="mt-1 max-w-[65ch] text-sm text-[var(--text-muted)]">
          External references, official product documentation, APIs, and AI-assisted development notes credited for this portfolio.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
        {RESOURCE_CREDITS.map((res) => (
          <article
            key={res.id}
            className="flex flex-col justify-between gap-3 rounded-lg border border-[var(--border)] bg-[var(--surface)] p-4"
          >
            <div className="space-y-2">
              <Badge variant="muted">{res.category}</Badge>
              <h3 className="text-base font-bold text-[var(--heading)]">
                {res.title}
              </h3>
              <p className="text-xs leading-relaxed text-[var(--text-muted)]">
                {res.notes}
              </p>
            </div>
            <a
              href={res.url}
              target="_blank"
              rel="noreferrer"
              className="inline-flex min-h-11 items-center font-mono text-xs font-semibold text-[var(--heading)] underline underline-offset-4"
            >
              Visit Source
            </a>
          </article>
        ))}
      </div>

      <div className="rounded-lg border border-[var(--border)] bg-[var(--surface)] p-5 text-sm">
        <div className="flex flex-wrap items-center justify-between gap-2 border-b border-[var(--border)] pb-3">
          <h3 className="text-base font-bold text-[var(--heading)]">
            AI Development Assistance Record
          </h3>
          <Badge variant="slate">{AI_ATTRIBUTION.tool}</Badge>
        </div>
        <p className="mt-3 text-[var(--text)]">{AI_ATTRIBUTION.purpose}</p>
        <p className="mt-2 font-mono text-xs text-[var(--text-muted)]">
          Prompt Scope: {AI_ATTRIBUTION.promptSummary}
        </p>
        <div className="mt-3">
          <a
            href={AI_ATTRIBUTION.repositoryUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex min-h-11 items-center font-mono text-xs font-semibold text-[var(--heading)] underline underline-offset-4"
          >
            Inspect Source &amp; Commit History on GitHub (customize_my_website)
          </a>
        </div>
      </div>
    </section>

    <footer className="mt-14 border-t-2 border-[var(--slate-steel)] bg-[var(--rail-bg)] text-[var(--rail-text)]">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-5 py-6">
        <div className="space-y-1">
          <p className="text-base font-bold text-[#ecf0f1]">
            {PROFILE.fullName}
          </p>
          <p className="text-xs text-[#bdc3c7]">
            {PROFILE.role} · {PROFILE.institution} · {PROFILE.campus}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <a
            href={PROFILE.githubUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex min-h-11 items-center rounded-md px-3 text-sm font-semibold text-[#ecf0f1] hover:bg-[var(--rail-surface)]"
          >
            GitHub
          </a>
          <a
            href={PROFILE.linkedinUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex min-h-11 items-center rounded-md px-3 text-sm font-semibold text-[#ecf0f1] hover:bg-[var(--rail-surface)]"
          >
            LinkedIn
          </a>
          <a
            href={`mailto:${PROFILE.email}`}
            className="inline-flex min-h-11 items-center rounded-md px-3 text-sm font-semibold text-[#ecf0f1] hover:bg-[var(--rail-surface)]"
          >
            Email
          </a>
        </div>
      </div>

      <div className="border-t border-[var(--rail-border)] px-5 pb-16 pt-3 text-center font-mono text-xs text-[#bdc3c7] lg:pb-4">
        &copy; {CURRENT_YEAR} {PROFILE.displayName} · Built with React, Vite &amp; Tailwind CSS
      </div>
    </footer>
  </>
);

export default ResourcesFooter;
