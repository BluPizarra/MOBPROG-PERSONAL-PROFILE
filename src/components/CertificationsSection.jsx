import { useMemo, useState } from 'react';
import { CERTIFICATIONS } from '../data/certifications';
import { PROFILE } from '../data/profile';
import { Badge } from './ui/Badge';
import Button from './ui/Button';
import { buttonVariants } from './ui/buttonVariants';

const ISSUERS = ['All', 'LinkedIn Learning', 'DataCamp', 'The Linux Foundation'];

const CertificationsSection = () => {
  const [issuerFilter, setIssuerFilter] = useState('All');

  const visibleCerts = useMemo(() => {
    if (issuerFilter === 'All') return CERTIFICATIONS;
    return CERTIFICATIONS.filter((cert) => cert.issuer === issuerFilter);
  }, [issuerFilter]);

  return (
    <section
      id="certifications"
      aria-labelledby="certifications-heading"
      className="section-anchor space-y-5"
    >
      <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[var(--border)] pb-4">
        <div>
          <h2
            id="certifications-heading"
            className="fluid-h2 font-bold text-[var(--heading)]"
          >
            Certifications
          </h2>
          <p className="mt-1 max-w-[60ch] text-sm text-[var(--text-muted)]">
            Verified technical credentials listed on LinkedIn and resume records across web fundamentals, Python, data structures, and Linux.
          </p>
        </div>

        <a
          href={PROFILE.linkedinUrl}
          target="_blank"
          rel="noreferrer"
          className={buttonVariants({ variant: 'outline', size: 'sm' })}
        >
          View on LinkedIn
        </a>
      </div>

      <div className="flex flex-wrap gap-2" role="group" aria-label="Filter certifications by issuer">
        {ISSUERS.map((issuer) => {
          const active = issuerFilter === issuer;
          return (
            <Button
              key={issuer}
              variant={active ? 'primary' : 'outline'}
              size="sm"
              aria-pressed={active}
              onClick={() => setIssuerFilter(issuer)}
            >
              {issuer}
            </Button>
          );
        })}
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
        {visibleCerts.map((cert) => (
          <article
            key={cert.id}
            className="flex flex-col justify-between gap-4 rounded-lg border border-[var(--border)] bg-[var(--surface)] p-5"
          >
            <div className="space-y-2.5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <Badge variant="slate">{cert.issuer}</Badge>
                <span className="font-mono text-xs text-[var(--text-muted)]">
                  {cert.date}
                </span>
              </div>

              <h3 className="text-base font-bold leading-snug text-[var(--heading)]">
                {cert.title}
              </h3>

              <p className="text-sm leading-relaxed text-[var(--text-muted)]">
                {cert.summary}
              </p>
            </div>

            <div className="border-t border-[var(--border)] pt-3">
              <Badge variant="default">{cert.domain}</Badge>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
};

export default CertificationsSection;
