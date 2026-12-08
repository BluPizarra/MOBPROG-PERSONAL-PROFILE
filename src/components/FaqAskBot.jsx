import { useContext, useEffect, useRef, useState } from 'react';
import { ThemeContext } from '../context/themeContextValue';
import { PORTFOLIO_FAQS } from '../data/faqs';

const QuestionIcon = () => (
  <svg
    width="18"
    height="18"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.1"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <circle cx="12" cy="12" r="10" />
    <path d="M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3" />
    <path d="M12 17h.01" />
  </svg>
);

const ArrowUpIcon = () => (
  <svg
    width="18"
    height="18"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="m18 15-6-6-6 6" />
  </svg>
);

const ChevronIcon = ({ expanded }) => (
  <svg
    width="16"
    height="16"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.2"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
    style={{
      transform: expanded ? 'rotate(180deg)' : 'rotate(0deg)',
      transition: 'transform 150ms ease',
    }}
  >
    <path d="m6 9 6 6 6-6" />
  </svg>
);

const FaqAskBot = () => {
  const { state } = useContext(ThemeContext);
  const [isOpen, setIsOpen] = useState(false);
  const [openFaqId, setOpenFaqId] = useState(PORTFOLIO_FAQS[0].id);
  const triggerRef = useRef(null);
  const closeRef = useRef(null);

  useEffect(() => {
    if (!isOpen) return undefined;

    const frame = window.requestAnimationFrame(() => {
      closeRef.current?.focus();
    });

    const onKeyDown = (event) => {
      if (event.key === 'Escape') {
        setIsOpen(false);
        triggerRef.current?.focus();
      }
    };

    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.cancelAnimationFrame(frame);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen]);

  const toggleQuestion = (id) => {
    setOpenFaqId((prev) => (prev === id ? null : id));
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  // CSS-in-JS accent styling synced with active light/dark theme
  const primaryDockStyle = {
    backgroundColor: state.darkMode ? '#ecf0f1' : '#2c3e50',
    color: state.darkMode ? '#2c3e50' : '#ecf0f1',
    borderColor: state.darkMode ? '#bdc3c7' : '#34495e',
    boxShadow: 'var(--shadow-elevated)',
  };

  return (
    <aside
      aria-label="Quick navigation and Frequently Asked Questions"
      className="fixed bottom-4 right-4 z-[80] flex flex-col items-end gap-2.5"
    >
      {isOpen && (
        <section
          id="ask-faq-drawer"
          aria-labelledby="ask-faq-title"
          className="flex max-h-[70dvh] w-[min(23rem,calc(100vw-2rem))] flex-col overflow-hidden rounded-lg border border-[var(--border)] bg-[var(--surface)] text-[var(--text)] shadow-[var(--shadow-modal)]"
        >
          <div className="flex items-center justify-between gap-3 border-b border-[var(--border)] bg-[var(--rail-bg)] px-4 py-3 text-[var(--rail-text)]">
            <div>
              <h2 id="ask-faq-title" className="text-sm font-bold text-[#ecf0f1]">
                Ask FAQ
              </h2>
              <p className="font-mono text-[11px] text-[#bdc3c7]">
                Select a question to reveal its answer
              </p>
            </div>
            <button
              ref={closeRef}
              type="button"
              onClick={() => {
                setIsOpen(false);
                triggerRef.current?.focus();
              }}
              className="min-h-11 rounded-md border border-[var(--rail-border)] bg-[var(--rail-surface)] px-3 text-xs font-semibold text-[#ecf0f1] hover:border-[var(--rail-muted)]"
            >
              Close
            </button>
          </div>

          <div className="divide-y divide-[var(--border)] overflow-y-auto p-3">
            {PORTFOLIO_FAQS.map((faq) => {
              const expanded = openFaqId === faq.id;
              return (
                <div key={faq.id} className="py-1.5 first:pt-0 last:pb-0">
                  <button
                    type="button"
                    aria-expanded={expanded}
                    aria-controls={`faq-answer-${faq.id}`}
                    onClick={() => toggleQuestion(faq.id)}
                    className="flex min-h-11 w-full items-center justify-between gap-2 rounded-md px-2.5 py-2 text-left text-sm font-semibold text-[var(--heading)] transition-colors hover:bg-[var(--surface-alt)]"
                  >
                    <span>{faq.question}</span>
                    <ChevronIcon expanded={expanded} />
                  </button>

                  {expanded && (
                    <div
                      id={`faq-answer-${faq.id}`}
                      className="mt-1 rounded-md border border-[var(--border)] bg-[var(--bg)] px-3 py-2.5 text-xs leading-relaxed text-[var(--text)]"
                    >
                      {faq.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>
      )}

      <div className="flex items-center gap-2">
        <button
          type="button"
          onClick={scrollToTop}
          aria-label="Back to top"
          className="inline-flex min-h-11 items-center gap-1.5 rounded-md border border-[var(--control-border)] bg-[var(--surface)] px-3.5 py-2.5 text-sm font-semibold text-[var(--text)] shadow-[var(--shadow-elevated)] transition-colors duration-150 hover:bg-[var(--surface-alt)]"
        >
          <ArrowUpIcon />
          <span>Top</span>
        </button>

        <button
          ref={triggerRef}
          type="button"
          aria-expanded={isOpen}
          aria-controls="ask-faq-drawer"
          onClick={() => setIsOpen((prev) => !prev)}
          style={primaryDockStyle}
          className="inline-flex min-h-11 items-center gap-2 rounded-md border px-4 py-2.5 text-sm font-bold transition-transform duration-150 hover:opacity-95"
        >
          <QuestionIcon />
          <span>{isOpen ? 'Hide FAQ' : 'Ask FAQ'}</span>
        </button>
      </div>
    </aside>
  );
};

export default FaqAskBot;
