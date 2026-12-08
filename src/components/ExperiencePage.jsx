import { useMemo, useState } from 'react';
import { CERTIFICATIONS } from '../data/certifications';
import { PROFILE, SKILL_GROUPS } from '../data/profile';
import { Badge } from './ui/Badge';
import Button from './ui/Button';
import { buttonVariants } from './ui/buttonVariants';
import { Card, CardContent, CardHeader, CardTitle } from './ui/Card';

const ISSUERS = ['All', 'LinkedIn Learning', 'DataCamp', 'The Linux Foundation'];

const ACADEMIC_TIMELINE = [
  {
    id: 'apc-bsit',
    period: '2025 - Expected 2029',
    title: 'Bachelor of Science in Information Technology',
    org: `${PROFILE.institution}, ${PROFILE.campus}`,
    details:
      `GPA ${PROFILE.gpa}. Coursework in Data Structures & Algorithms, Object-Oriented Programming, Web & Mobile Programming, Database Management, Information Security, Computer Organization, and Embedded Systems.`,
  },
  {
    id: 'tshs-stem',
    period: 'Graduated 2025',
    title: 'Senior High School · STEM Strand (With Honors)',
    org: 'Taguig Science High School, Taguig City',
    details:
      'Completed quantitative and experimental STEM capstone research including CARE-Bot hospital escort robotics, MediGO automation planning, and wastewater coagulation trials.',
  },
];

const ExperiencePage = () => {
  const [issuerFilter, setIssuerFilter] = useState('All');

  const visibleCerts = useMemo(() => {
    if (issuerFilter === 'All') return CERTIFICATIONS;
    return CERTIFICATIONS.filter((cert) => cert.issuer === issuerFilter);
  }, [issuerFilter]);

  return (
    <div className="space-y-12">
      <section aria-labelledby="experience-heading" className="space-y-5">
        <div className="border-b border-[var(--border)] pb-4">
          <h1
            id="experience-heading"
            className="fluid-h1 font-extrabold text-[var(--heading)]"
          >
            Experience, Skills &amp; Certifications
          </h1>
          <p className="mt-1 max-w-[65ch] text-sm text-[var(--text-muted)] sm:text-base">
            Academic progression, core engineering competencies, and verified technical credentials from LinkedIn Learning, DataCamp, and The Linux Foundation.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          {ACADEMIC_TIMELINE.map((item) => (
            <article
              key={item.id}
              className="rounded-lg border border-[var(--border)] bg-[var(--surface)] p-5"
            >
              <p className="font-mono text-xs font-semibold text-[var(--text-muted)]">
                {item.period}
              </p>
              <h2 className="mt-1 text-lg font-bold text-[var(--heading)]">
                {item.title}
              </h2>
              <p className="mt-0.5 text-sm font-semibold text-[var(--text)]">
                {item.org}
              </p>
              <p className="mt-2.5 text-sm leading-relaxed text-[var(--text-muted)]">
                {item.details}
              </p>
            </article>
          ))}
        </div>
      </section>

      <section aria-labelledby="skills-heading" className="space-y-5">
        <div className="border-b border-[var(--border)] pb-3">
          <h2 id="skills-heading" className="fluid-h2 font-bold text-[var(--heading)]">
            Skills &amp; Engineering Practice
          </h2>
        </div>

        <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
          {SKILL_GROUPS.map((group) => (
            <Card key={group.id} className="flex flex-col justify-between">
              <CardHeader className="space-y-2 pb-3">
                <CardTitle>{group.title}</CardTitle>
                <p className="text-sm leading-relaxed text-[var(--text-muted)]">
                  {group.description}
                </p>
              </CardHeader>
              <CardContent className="pt-1">
                <div className="flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <Badge key={skill} variant="default">
                      {skill}
                    </Badge>
                  ))}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </section>

      <section aria-labelledby="certifications-heading" className="space-y-5">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[var(--border)] pb-4">
          <div>
            <h2
              id="certifications-heading"
              className="fluid-h2 font-bold text-[var(--heading)]"
            >
              Certifications
            </h2>
            <p className="mt-1 text-sm text-[var(--text-muted)]">
              Verified credentials recorded on LinkedIn and resume documentation.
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
    </div>
  );
};

export default ExperiencePage;
