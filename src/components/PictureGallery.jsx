import { useMemo, useState } from 'react';
import { GALLERY_ITEMS } from '../data/gallery';
import { Badge } from './ui/Badge';
import Button from './ui/Button';
import { Dialog } from './ui/Dialog';

const GALLERY_FILTERS = ['All', 'Hardware & Systems', 'Database & Web', 'Photography'];

const CloseXIcon = () => (
  <svg
    width="18"
    height="18"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2.4"
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
  >
    <path d="M18 6 6 18" />
    <path d="M6 6l12 12" />
  </svg>
);

const PictureGallery = () => {
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedIndex, setSelectedIndex] = useState(null);

  const visibleItems = useMemo(() => {
    if (activeCategory === 'All') return GALLERY_ITEMS;
    return GALLERY_ITEMS.filter((item) => item.category === activeCategory);
  }, [activeCategory]);

  const activePhoto =
    selectedIndex !== null && visibleItems[selectedIndex]
      ? visibleItems[selectedIndex]
      : null;

  const handleStep = (delta) => {
    if (selectedIndex === null || visibleItems.length === 0) return;
    setSelectedIndex(
      (selectedIndex + delta + visibleItems.length) % visibleItems.length
    );
  };

  return (
    <section aria-labelledby="gallery-heading" className="space-y-6">
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[var(--border)] pb-4">
        <div>
          <h1 id="gallery-heading" className="fluid-h1 font-extrabold text-[var(--heading)]">
            Visual Gallery
          </h1>
          <p className="mt-1 max-w-[62ch] text-sm text-[var(--text-muted)] sm:text-base">
            Schematics, database normalization diagrams, and field photography from coursework and web assignments.
          </p>
        </div>

        <div className="flex flex-wrap gap-2" role="group" aria-label="Filter gallery items">
          {GALLERY_FILTERS.map((cat) => {
            const active = activeCategory === cat;
            return (
              <Button
                key={cat}
                variant={active ? 'primary' : 'outline'}
                size="sm"
                aria-pressed={active}
                onClick={() => {
                  setActiveCategory(cat);
                  setSelectedIndex(null);
                }}
              >
                {cat}
              </Button>
            );
          })}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {visibleItems.map((item, idx) => (
          <figure
            key={item.id}
            className="flex flex-col justify-between overflow-hidden rounded-lg border border-[var(--border)] bg-[var(--surface)]"
          >
            <div className="aspect-[4/3] w-full overflow-hidden border-b border-[var(--border)] bg-[#ffffff]">
              <img
                src={`${import.meta.env.BASE_URL}${item.image}`}
                alt={item.title}
                width={item.width}
                height={item.height}
                loading="lazy"
                className="h-full w-full object-cover"
              />
            </div>

            <figcaption className="flex flex-1 flex-col justify-between gap-3 p-4">
              <div className="space-y-1.5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <Badge variant="slate">{item.course}</Badge>
                  <span className="font-mono text-xs text-[var(--text-muted)]">
                    {item.category}
                  </span>
                </div>
                <h2 className="text-base font-bold text-[var(--heading)]">
                  {item.title}
                </h2>
                <p className="text-xs leading-relaxed text-[var(--text-muted)]">
                  {item.caption}
                </p>
              </div>

              <Button
                variant="outline"
                size="sm"
                onClick={() => setSelectedIndex(idx)}
              >
                Open Full View
              </Button>
            </figcaption>
          </figure>
        ))}
      </div>

      <Dialog
        isOpen={Boolean(activePhoto)}
        onClose={() => setSelectedIndex(null)}
        labelledBy="gallery-modal-title"
        maxWidth="max-w-3xl"
      >
        {activePhoto && (
          <>
            <div className="flex items-center justify-between gap-4 border-b border-[var(--border)] bg-[var(--rail-bg)] px-5 py-3.5 text-[var(--rail-text)]">
              <div className="min-w-0">
                <p className="font-mono text-xs text-[var(--rail-muted)]">
                  {activePhoto.course} · {selectedIndex + 1} of {visibleItems.length}
                </p>
                <h3 id="gallery-modal-title" className="truncate text-base font-bold">
                  {activePhoto.title}
                </h3>
              </div>
                <button
                  type="button"
                  aria-label="Close picture preview"
                  onClick={() => setSelectedIndex(null)}
                  className="inline-flex min-h-11 min-w-11 items-center justify-center rounded-md border border-[var(--control-border)] bg-[var(--surface)] text-[var(--text)] transition-colors hover:bg-[var(--surface-alt)]"
                >
                  <CloseXIcon />
                </button>
            </div>

            <div className="space-y-4 p-5">
              <div className="overflow-hidden rounded-md border border-[var(--border)] bg-[#ffffff]">
                <img
                  src={`${import.meta.env.BASE_URL}${activePhoto.image}`}
                  alt={activePhoto.title}
                  width={activePhoto.width}
                  height={activePhoto.height}
                  className="mx-auto max-h-[60dvh] w-auto object-contain"
                />
              </div>

              <p className="text-sm text-[var(--text)]">{activePhoto.caption}</p>

              <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border)] pt-3">
                <Button variant="outline" size="sm" onClick={() => handleStep(-1)}>
                  Previous Image
                </Button>
                <Button variant="outline" size="sm" onClick={() => handleStep(1)}>
                  Next Image
                </Button>
              </div>
            </div>
          </>
        )}
      </Dialog>
    </section>
  );
};

export default PictureGallery;
