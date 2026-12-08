import { useState } from 'react';
import { Badge } from './ui/Badge';
import Button from './ui/Button';
import Input from './ui/Input';
import { Label } from './ui/Label';
import Select from './ui/Select';
import Textarea from './ui/Textarea';

const INITIAL_SURVEY = {
  visitorName: '',
  role: 'Instructor / Reviewer',
  rating: '5',
  favoriteSection: 'Projects',
  comment: '',
};

const GuestbookSurvey = () => {
  const [formState, setFormState] = useState(INITIAL_SURVEY);
  const [errorText, setErrorText] = useState('');
  const [entries, setEntries] = useState([]);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormState((prev) => ({ ...prev, [name]: value }));
    if (errorText) setErrorText('');
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    if (!formState.visitorName.trim() || !formState.comment.trim()) {
      setErrorText('Enter both your name and a short feedback note before posting.');
      return;
    }

    const newEntry = {
      id: `${Date.now()}`,
      ...formState,
      visitorName: formState.visitorName.trim(),
      comment: formState.comment.trim(),
      postedAt: new Date().toLocaleTimeString(),
    };

    setEntries((prev) => [newEntry, ...prev]);
    setFormState(INITIAL_SURVEY);
    setErrorText('');
  };

  return (
    <section
      id="guestbook"
      aria-labelledby="guestbook-heading"
      className="section-anchor space-y-5"
    >
      <div className="border-b border-[var(--border)] pb-4">
        <h2 id="guestbook-heading" className="fluid-h2 font-bold text-[var(--heading)]">
          Portfolio Survey &amp; Guestbook
        </h2>
        <p className="mt-1 max-w-[65ch] text-sm text-[var(--text-muted)]">
          Leave structured feedback on layout clarity, navigation, or project documentation. Entries preview live in your current browser session only and are not saved to a database.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
        <form
          onSubmit={handleSubmit}
          noValidate
          className="space-y-4 rounded-lg border border-[var(--border)] bg-[var(--surface)] p-5 lg:col-span-7"
        >
          {errorText && (
            <div
              role="alert"
              className="rounded-md border border-[var(--danger-border)] bg-[var(--danger-bg)] px-4 py-3 text-sm font-semibold text-[var(--danger-text)]"
            >
              {errorText}
            </div>
          )}

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div>
              <Label htmlFor="guest-name">Your Name (required)</Label>
              <Input
                id="guest-name"
                name="visitorName"
                type="text"
                placeholder="Your Name"
                value={formState.visitorName}
                onChange={handleChange}
                required
              />
            </div>

            <div>
              <Label htmlFor="guest-role">Visitor Role</Label>
              <Select
                id="guest-role"
                name="role"
                value={formState.role}
                onChange={handleChange}
              >
                <option value="Instructor / Reviewer">Instructor / Reviewer</option>
                <option value="Recruiter / Hiring Lead">Recruiter / Hiring Lead</option>
                <option value="Fellow Student">Fellow Student</option>
                <option value="Developer">Developer</option>
              </Select>
            </div>
          </div>

          <div className="space-y-4">
            <fieldset>
              <legend className="mb-1.5 block text-sm font-semibold text-[var(--text)]">
                Overall Clarity Rating
              </legend>
              <div className="flex flex-wrap gap-2">
                {['1', '2', '3', '4', '5'].map((score) => (
                  <label
                    key={score}
                    className="inline-flex min-h-11 min-w-11 items-center justify-center gap-1.5 rounded-md border border-[var(--control-border)] bg-[var(--bg)] px-3 text-sm font-semibold text-[var(--text)]"
                  >
                    <input
                      type="radio"
                      name="rating"
                      value={score}
                      checked={formState.rating === score}
                      onChange={handleChange}
                      className="h-4 w-4 accent-[#2c3e50] dark:accent-[#ecf0f1]"
                    />
                    {score}
                  </label>
                ))}
              </div>
            </fieldset>

            <div>
              <Label htmlFor="guest-favorite">Most Helpful Section</Label>
              <Select
                id="guest-favorite"
                name="favoriteSection"
                value={formState.favoriteSection}
                onChange={handleChange}
              >
                <option value="Projects">GitHub Projects</option>
                <option value="Research">Research Papers</option>
                <option value="Certifications">Certifications</option>
                <option value="Gear">Workstation Gear</option>
                <option value="Gallery">Visual Gallery</option>
              </Select>
            </div>
          </div>

          <div>
            <Label htmlFor="guest-comment">Survey Comment (required)</Label>
            <Textarea
              id="guest-comment"
              name="comment"
              rows={3}
              placeholder="Share feedback on usability, contrast, or content..."
              value={formState.comment}
              onChange={handleChange}
              required
            />
          </div>

          <div className="flex flex-wrap items-center justify-between gap-3 pt-1">
            <span className="font-mono text-xs text-[var(--text-muted)]">
              Session-only preview (no backend storage)
            </span>
            <Button type="submit" variant="primary" size="md">
              Post Guestbook Note
            </Button>
          </div>
        </form>

        <div className="space-y-3 rounded-lg border border-[var(--border)] bg-[var(--surface)] p-5 lg:col-span-5">
          <div className="flex items-center justify-between border-b border-[var(--border)] pb-3">
            <h3 className="text-base font-bold text-[var(--heading)]">
              Session Entries
            </h3>
            <span className="font-mono text-xs text-[var(--text-muted)] tabular-nums">
              {entries.length} posted
            </span>
          </div>

          {entries.length === 0 ? (
            <div className="rounded-md border border-dashed border-[var(--border)] bg-[var(--bg)] p-5 text-sm text-[var(--text-muted)]">
              No guestbook entries posted in this session yet. Submit the survey form to preview your note here.
            </div>
          ) : (
            <ul className="space-y-3">
              {entries.map((entry) => (
                <li
                  key={entry.id}
                  className="space-y-1.5 rounded-md border border-[var(--border)] bg-[var(--bg)] p-4 text-sm"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="font-bold text-[var(--heading)]">
                      {entry.visitorName}
                    </span>
                    <Badge variant="slate">{entry.rating}/5</Badge>
                  </div>
                  <p className="font-mono text-xs text-[var(--text-muted)]">
                    {entry.role} · Favorite: {entry.favoriteSection} · {entry.postedAt}
                  </p>
                  <p className="pt-1 text-[var(--text)]">{entry.comment}</p>
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </section>
  );
};

export default GuestbookSurvey;
