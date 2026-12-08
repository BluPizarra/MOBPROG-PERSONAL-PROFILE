import { AI_ATTRIBUTION, RESOURCE_CREDITS } from '../data/resources';
import { Badge } from './ui/Badge';

const CreditsPage = () => (
  <section aria-labelledby="resources-heading" className="space-y-6">
    <div className="border-b border-[var(--border)] pb-4">
      <h1 id="resources-heading" className="fluid-h1 font-extrabold text-[var(--heading)]">
        Resource Documentation &amp; AI Attribution
      </h1>
      <p className="mt-1 max-w-[65ch] text-sm text-[var(--text-muted)] sm:text-base">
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
            <h2 className="text-base font-bold text-[var(--heading)]">
              {res.title}
            </h2>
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
        <h2 className="text-base font-bold text-[var(--heading)]">
          AI Development Assistance Record
        </h2>
        <Badge variant="slate">{AI_ATTRIBUTION.tool}</Badge>
      </div>
      <p className="mt-3 text-[var(--text)]">{AI_ATTRIBUTION.purpose}</p>
      <p className="mt-2 font-mono text-xs text-[var(--text-muted)]">
        Prompt Scope: {AI_ATTRIBUTION.promptSummary}
      </p>
      <div className="mt-3 flex flex-wrap gap-x-6 gap-y-2">
        <a
          href={AI_ATTRIBUTION.repositoryUrl}
          target="_blank"
          rel="noreferrer"
          className="inline-flex min-h-11 items-center font-mono text-xs font-semibold text-[var(--heading)] underline underline-offset-4"
        >
          Inspect Source &amp; Commit History on GitHub (customize_my_website)
        </a>
        {AI_ATTRIBUTION.chatLinks.map((chat) => (
          <a
            key={chat.url}
            href={chat.url}
            target="_blank"
            rel="noreferrer"
            className="inline-flex min-h-11 items-center font-mono text-xs font-semibold text-[var(--heading)] underline underline-offset-4"
          >
            {chat.label}
          </a>
        ))}
      </div>
    </div>
  </section>
);

export default CreditsPage;
