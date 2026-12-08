import { PROFILE } from '../data/profile';
import AcademicCredentialCard from './AcademicCredentialCard';
import { buttonVariants } from './ui/buttonVariants';

const HeroSection = ({ onContactClick }) => {
  const resumeHref = `${import.meta.env.BASE_URL}${PROFILE.resumeFile}`;

  return (
    <section
      id="hero"
      aria-labelledby="hero-heading"
      className="section-anchor grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-stretch"
    >
      <div className="flex flex-col justify-between gap-6 rounded-lg border border-[var(--border)] bg-[var(--surface)] p-6 sm:p-8 lg:col-span-7">
        <div className="space-y-4">
          <p className="font-mono text-sm font-medium text-[var(--text-muted)]">
            {PROFILE.role} · {PROFILE.institution}
          </p>

          <h1
            id="hero-heading"
            className="fluid-h1 font-extrabold text-[var(--heading)]"
          >
            {PROFILE.fullName}
          </h1>

          <p className="max-w-[60ch] text-base leading-relaxed text-[var(--text)] sm:text-lg">
            {PROFILE.tagline}
          </p>

          <p className="max-w-[62ch] text-sm leading-relaxed text-[var(--text-muted)] sm:text-base">
            {PROFILE.bio}
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-3 pt-2">
          <a
            href="#contact"
            onClick={(event) => {
              event.preventDefault();
              onContactClick();
            }}
            className={buttonVariants({ variant: 'primary', size: 'lg' })}
          >
            Contact Me
          </a>

          <a
            href={resumeHref}
            download={PROFILE.resumeFile}
            className={buttonVariants({ variant: 'outline', size: 'lg' })}
          >
            Download Resume
          </a>

          <a
            href={PROFILE.githubUrl}
            target="_blank"
            rel="noreferrer"
            className={buttonVariants({ variant: 'ghost', size: 'md' })}
          >
            GitHub
          </a>

          <a
            href={PROFILE.linkedinUrl}
            target="_blank"
            rel="noreferrer"
            className={buttonVariants({ variant: 'ghost', size: 'md' })}
          >
            LinkedIn
          </a>
        </div>
      </div>

      <div className="lg:col-span-5">
        <AcademicCredentialCard />
      </div>
    </section>
  );
};

export default HeroSection;
