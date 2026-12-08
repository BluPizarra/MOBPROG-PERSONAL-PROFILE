import { useContext, useState } from 'react';
import { ThemeContext } from '../context/themeContextValue';
import { SKILL_GROUPS, STACK_CATEGORIES } from '../data/profile';
import { Badge } from './ui/Badge';
import { Card, CardContent, CardHeader, CardTitle } from './ui/Card';

const AboutStackSkills = () => {
  const { state } = useContext(ThemeContext);
  const [activeStackId, setActiveStackId] = useState(STACK_CATEGORIES[0].id);

  const activeCategory =
    STACK_CATEGORIES.find((cat) => cat.id === activeStackId) ||
    STACK_CATEGORIES[0];

  // CSS-in-JS dynamic style object synchronized with active theme state
  const activeTabStyle = {
    backgroundColor: state.darkMode ? '#ecf0f1' : '#2c3e50',
    color: state.darkMode ? '#2c3e50' : '#ecf0f1',
    borderColor: state.darkMode ? '#ecf0f1' : '#2c3e50',
  };

  return (
    <div className="space-y-14">
      {/* Tech Stack Section */}
      <section id="stack" aria-labelledby="stack-heading" className="section-anchor space-y-5">
        <div className="flex flex-wrap items-end justify-between gap-4 border-b border-[var(--border)] pb-4">
          <div>
            <h2 id="stack-heading" className="fluid-h2 font-bold text-[var(--heading)]">
              Technical Stack
            </h2>
            <p className="mt-1 max-w-[60ch] text-sm text-[var(--text-muted)]">
              Languages, web frameworks, databases, and embedded hardware used across coursework and personal builds.
            </p>
          </div>

          <div role="tablist" aria-label="Technology stack categories" className="flex flex-wrap gap-2">
            {STACK_CATEGORIES.map((category) => {
              const isSelected = category.id === activeStackId;
              return (
                <button
                  key={category.id}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  style={isSelected ? activeTabStyle : undefined}
                  onClick={() => setActiveStackId(category.id)}
                  className="min-h-11 rounded-md border border-[var(--control-border)] bg-[var(--surface)] px-3.5 py-2 text-xs font-semibold text-[var(--text)] transition-colors duration-150 hover:bg-[var(--surface-alt)]"
                >
                  {category.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="rounded-lg border border-[var(--border)] bg-[var(--surface)] p-5 sm:p-6">
          <div className="mb-5 flex flex-wrap items-baseline justify-between gap-2">
            <h3 className="text-lg font-bold text-[var(--heading)]">
              {activeCategory.label}
            </h3>
            <p className="text-sm text-[var(--text-muted)]">{activeCategory.summary}</p>
          </div>

          <ul className="grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {activeCategory.items.map((tool) => (
              <li
                key={tool.name}
                className="flex flex-col justify-between gap-1 rounded-md border border-[var(--border)] bg-[var(--bg)] p-4"
              >
                <span className="text-base font-bold text-[var(--heading)]">
                  {tool.name}
                </span>
                <span className="font-mono text-xs text-[var(--text-muted)]">
                  {tool.role}
                </span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* Core Skills Section */}
      <section id="skills" aria-labelledby="skills-heading" className="section-anchor space-y-5">
        <div className="border-b border-[var(--border)] pb-4">
          <h2 id="skills-heading" className="fluid-h2 font-bold text-[var(--heading)]">
            Skills &amp; Engineering Practice
          </h2>
          <p className="mt-1 max-w-[62ch] text-sm text-[var(--text-muted)]">
            Applied competencies across frontend engineering, accessible UI design, database modeling, and digital hardware.
          </p>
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
    </div>
  );
};

export default AboutStackSkills;
