import { useMemo, useState } from 'react';
import { RESEARCH_PAPERS } from '../data/research';
import { Badge } from './ui/Badge';
import Button from './ui/Button';
import { Dialog } from './ui/Dialog';

const RESEARCH_CATEGORIES = [
  'All',
  'Quantitative & Math',
  'STEM & Robotics',
  'Business & Robotics',
  'Social Science',
];

const ResearchSection = () => {
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [activePaper, setActivePaper] = useState(null);

  const visiblePapers = useMemo(() => {
    if (selectedCategory === 'All') return RESEARCH_PAPERS;
    return RESEARCH_PAPERS.filter((paper) => paper.category === selectedCategory);
  }, [selectedCategory]);

  return (
    <section id="research" aria-labelledby="research-heading" className="section-anchor space-y-5">
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[var(--border)] pb-4">
        <div>
          <h2 id="research-heading" className="fluid-h2 font-bold text-[var(--heading)]">
            Research Papers &amp; Academic Studies
          </h2>
          <p className="mt-1 max-w-[65ch] text-sm text-[var(--text-muted)]">
            Six completed research manuscripts spanning quantitative regression modeling, projectile kinematics, hospital robotics, environmental STEM, and qualitative inquiry.
          </p>
        </div>

        <div className="flex flex-wrap gap-2" role="group" aria-label="Filter research papers by discipline">
          {RESEARCH_CATEGORIES.map((category) => {
            const active = selectedCategory === category;
            return (
              <Button
                key={category}
                variant={active ? 'primary' : 'outline'}
                size="sm"
                aria-pressed={active}
                onClick={() => setSelectedCategory(category)}
              >
                {category}
              </Button>
            );
          })}
        </div>
      </div>

      <div className="space-y-4">
        {visiblePapers.map((paper, index) => (
          <article
            key={paper.id}
            className="rounded-lg border border-[var(--border)] bg-[var(--surface)] p-5 transition-colors duration-150 hover:border-[var(--control-border)]"
          >
            <div className="flex flex-col gap-4 lg:flex-row lg:items-start lg:justify-between">
              <div className="space-y-2.5">
                <div className="flex flex-wrap items-center gap-2">
                  <Badge variant="slate">{paper.category}</Badge>
                  <Badge variant="muted">{paper.date}</Badge>
                  <span className="font-mono text-xs text-[var(--text-muted)]">
                    {paper.institution} · {paper.course}
                  </span>
                </div>

                <h3 className="text-lg font-bold leading-snug text-[var(--heading)]">
                  {index === 0 && selectedCategory === 'All'
                    ? paper.title
                    : paper.title}
                </h3>

                <p className="max-w-[75ch] text-sm leading-relaxed text-[var(--text)]">
                  {paper.abstract}
                </p>

                <div className="flex flex-wrap gap-2 pt-1">
                  {paper.tags.map((tag) => (
                    <Badge key={tag} variant="default">
                      {tag}
                    </Badge>
                  ))}
                </div>
              </div>

              <div className="flex shrink-0 flex-col items-start gap-2 lg:items-end">
                <Button
                  variant="outline"
                  size="md"
                  onClick={() => setActivePaper(paper)}
                >
                  Read Findings
                </Button>
                <span className="font-mono text-xs text-[var(--text-muted)]">
                  {paper.authors.length === 1
                    ? 'Sole Author'
                    : `${paper.authors.length} Co-Authors`}
                </span>
              </div>
            </div>
          </article>
        ))}
      </div>

      <Dialog
        isOpen={Boolean(activePaper)}
        onClose={() => setActivePaper(null)}
        labelledBy="research-modal-title"
        maxWidth="max-w-2xl"
      >
        {activePaper && (
          <>
            <div className="flex items-start justify-between gap-4 border-b border-[var(--border)] bg-[var(--rail-bg)] px-5 py-4 text-[var(--rail-text)]">
              <div className="space-y-1">
                <p className="font-mono text-xs text-[var(--rail-muted)]">
                  {activePaper.institution} · {activePaper.date}
                </p>
                <h3 id="research-modal-title" className="text-lg font-bold leading-snug">
                  {activePaper.title}
                </h3>
              </div>
              <Button variant="outline" size="sm" onClick={() => setActivePaper(null)}>
                Close
              </Button>
            </div>

            <div className="space-y-5 p-5 text-sm leading-relaxed">
              <div className="grid grid-cols-1 gap-3 rounded-md border border-[var(--border)] bg-[var(--bg)] p-4 sm:grid-cols-2">
                <div>
                  <p className="font-mono text-xs font-semibold text-[var(--text-muted)]">
                    Course / Track
                  </p>
                  <p className="mt-0.5 font-medium text-[var(--text)]">
                    {activePaper.course}
                  </p>
                </div>
                <div>
                  <p className="font-mono text-xs font-semibold text-[var(--text-muted)]">
                    Adviser / Instructor
                  </p>
                  <p className="mt-0.5 font-medium text-[var(--text)]">
                    {activePaper.adviser}
                  </p>
                </div>
              </div>

              <div>
                <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                  Abstract
                </h4>
                <p className="mt-1.5 text-[var(--text)]">{activePaper.abstract}</p>
              </div>

              <div>
                <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                  Key Findings
                </h4>
                <ul className="mt-2 list-disc space-y-1.5 pl-5 text-[var(--text)]">
                  {activePaper.findings.map((finding) => (
                    <li key={finding}>{finding}</li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="font-mono text-xs font-semibold uppercase tracking-wider text-[var(--text-muted)]">
                  Proponents
                </h4>
                <p className="mt-1.5 text-[var(--text-muted)]">
                  {activePaper.authors.join(' · ')}
                </p>
              </div>
            </div>
          </>
        )}
      </Dialog>
    </section>
  );
};

export default ResearchSection;
