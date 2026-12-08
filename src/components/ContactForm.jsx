import { useRef, useState } from 'react';
import { PROFILE } from '../data/profile';
import Button from './ui/Button';
import { buttonVariants } from './ui/buttonVariants';
import { Card, CardContent, CardHeader, CardTitle } from './ui/Card';
import Input from './ui/Input';
import { Label } from './ui/Label';
import Select from './ui/Select';
import Textarea from './ui/Textarea';

const INITIAL_FORM_DATA = {
  name: '',
  email: '',
  inquiryType: 'Internship',
  message: '',
  requestResume: false,
  contactMethod: 'Email',
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const EMAIL_ENDPOINT = `https://formsubmit.co/ajax/${PROFILE.email}`;

const validateFields = (data) => {
  const errors = {};
  if (!data.name.trim()) {
    errors.name = 'Enter your full name.';
  }
  if (!data.email.trim()) {
    errors.email = 'Enter your email address.';
  } else if (!EMAIL_PATTERN.test(data.email.trim())) {
    errors.email = 'Enter a valid email address, such as email@example.com.';
  }
  if (!data.message.trim()) {
    errors.message = 'Add a short message describing your inquiry.';
  }
  return errors;
};

const ContactForm = () => {
  const [formData, setFormData] = useState(INITIAL_FORM_DATA);
  const [fieldErrors, setFieldErrors] = useState({});
  const [hasSubmittedError, setHasSubmittedError] = useState(false);
  const [sendState, setSendState] = useState('idle');
  const [sendFeedback, setSendFeedback] = useState('');
  const [lastPayload, setLastPayload] = useState(null);

  const nameInputRef = useRef(null);
  const emailInputRef = useRef(null);
  const messageInputRef = useRef(null);
  const errorSummaryRef = useRef(null);

  const handleChange = (event) => {
    const { name, value, type, checked } = event.target;
    const nextValue = type === 'checkbox' ? checked : value;

    setFormData((prev) => {
      const updated = { ...prev, [name]: nextValue };
      if (fieldErrors[name]) {
        const nextErrors = validateFields(updated);
        setFieldErrors((curr) => ({ ...curr, [name]: nextErrors[name] }));
      }
      return updated;
    });
  };

  const handleBlur = (event) => {
    const { name, value } = event.target;
    if (!value.trim()) return;
    const nextErrors = validateFields(formData);
    setFieldErrors((prev) => ({ ...prev, [name]: nextErrors[name] }));
  };

  const handleReset = () => {
    setFormData(INITIAL_FORM_DATA);
    setFieldErrors({});
    setHasSubmittedError(false);
    setSendState('idle');
    setSendFeedback('');
    setLastPayload(null);
    nameInputRef.current?.focus();
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    const errors = validateFields(formData);

    if (Object.keys(errors).length > 0) {
      setFieldErrors(errors);
      setHasSubmittedError(true);
      setSendState('idle');
      setSendFeedback('');
      window.requestAnimationFrame(() => {
        errorSummaryRef.current?.focus();
      });
      return;
    }

    setFieldErrors({});
    setHasSubmittedError(false);
    setSendState('sending');
    setSendFeedback('');
    setLastPayload({ ...formData });

    try {
      const response = await fetch(EMAIL_ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: formData.name.trim(),
          email: formData.email.trim(),
          _replyto: formData.email.trim(),
          _subject: `[Portfolio] ${formData.inquiryType} from ${formData.name.trim()}`,
          inquiryType: formData.inquiryType,
          preferredChannel: formData.contactMethod,
          resumeRequested: formData.requestResume ? 'Yes' : 'No',
          message: formData.message.trim(),
        }),
      });

      const result = await response.json();
      if (!response.ok || result.success === 'false' || result.success === false) {
        throw new Error(result.message || `Email relay returned status ${response.status}`);
      }

      setSendState('sent');
      setSendFeedback(
        `Email dispatched to ${PROFILE.email} (${new Date().toLocaleTimeString()}).`
      );
      setFormData(INITIAL_FORM_DATA);
    } catch (err) {
      setSendState('error');
      setSendFeedback(
        err instanceof Error
          ? err.message
          : 'Unable to dispatch via email relay right now.'
      );
    }
  };

  const focusFieldById = (id) => {
    if (id === 'contact-name') nameInputRef.current?.focus();
    if (id === 'contact-email') emailInputRef.current?.focus();
    if (id === 'contact-message') messageInputRef.current?.focus();
  };

  const errorEntries = [
    fieldErrors.name && { id: 'contact-name', label: fieldErrors.name },
    fieldErrors.email && { id: 'contact-email', label: fieldErrors.email },
    fieldErrors.message && { id: 'contact-message', label: fieldErrors.message },
  ].filter(Boolean);

  const fallbackMailto = lastPayload
    ? `mailto:${PROFILE.email}?subject=${encodeURIComponent(
        `[Portfolio] ${lastPayload.inquiryType} from ${lastPayload.name}`
      )}&body=${encodeURIComponent(
        `From: ${lastPayload.name} (${lastPayload.email})\nPreferred Channel: ${lastPayload.contactMethod}\n\n${lastPayload.message}`
      )}`
    : `mailto:${PROFILE.email}`;

  return (
    <section aria-labelledby="contact-heading" className="space-y-6">
      <div className="border-b border-[var(--border)] pb-4">
        <h1 id="contact-heading" className="fluid-h1 font-extrabold text-[var(--heading)]">
          Email Me &amp; Inquiries
        </h1>
        <p className="mt-1 max-w-[62ch] text-sm text-[var(--text-muted)] sm:text-base">
          Send an email directly to {PROFILE.email} for internships, software projects, or academic collaborations.
        </p>
      </div>

      <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-start">
        <Card className="lg:col-span-4">
          <CardHeader>
            <CardTitle>Direct Channels</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4 pt-3 text-sm">
            <div>
              <p className="font-mono text-xs text-[var(--text-muted)]">Email</p>
              <a
                href={`mailto:${PROFILE.email}`}
                className="inline-flex min-h-11 items-center font-semibold text-[var(--heading)] underline underline-offset-4"
              >
                {PROFILE.email}
              </a>
            </div>

            <div>
              <p className="font-mono text-xs text-[var(--text-muted)]">Phone</p>
              <p className="mt-0.5 font-medium text-[var(--text)]">{PROFILE.phone}</p>
            </div>

            <div>
              <p className="font-mono text-xs text-[var(--text-muted)]">GitHub</p>
              <a
                href={PROFILE.githubUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-11 items-center font-semibold text-[var(--heading)] underline underline-offset-4"
              >
                github.com/BluPizarra
              </a>
            </div>

            <div>
              <p className="font-mono text-xs text-[var(--text-muted)]">LinkedIn</p>
              <a
                href={PROFILE.linkedinUrl}
                target="_blank"
                rel="noreferrer"
                className="inline-flex min-h-11 items-center font-semibold text-[var(--heading)] underline underline-offset-4"
              >
                Bludylan Cyrus Pizarra
              </a>
            </div>
          </CardContent>
        </Card>

        <Card className="lg:col-span-8">
          <CardHeader className="flex flex-row flex-wrap items-start justify-between gap-4 border-b border-[var(--border)] pb-4">
            <div>
              <CardTitle>Send Direct Email</CardTitle>
              <p className="mt-1 text-sm text-[var(--text-muted)]">
                Dispatches via FormSubmit AJAX directly to {PROFILE.email}.
              </p>
            </div>

            <Button
              variant="outline"
              size="sm"
              onClick={() => nameInputRef.current?.focus()}
            >
              Focus Name
            </Button>
          </CardHeader>

          <CardContent className="pt-5">
            <form onSubmit={handleSubmit} className="space-y-5" noValidate>
              {hasSubmittedError && errorEntries.length > 0 && (
                <div
                  ref={errorSummaryRef}
                  role="alert"
                  tabIndex={-1}
                  aria-labelledby="contact-error-summary-title"
                  className="rounded-md border border-[var(--danger-border)] bg-[var(--danger-bg)] p-4 text-sm text-[var(--danger-text)]"
                >
                  <h2 id="contact-error-summary-title" className="font-bold">
                    Please fix the following before sending:
                  </h2>
                  <ul className="mt-2 list-disc space-y-1 pl-5">
                    {errorEntries.map((err) => (
                      <li key={err.id}>
                        <a
                          href={`#${err.id}`}
                          className="inline-flex min-h-11 items-center font-semibold underline underline-offset-2"
                          onClick={(event) => {
                            event.preventDefault();
                            focusFieldById(err.id);
                          }}
                        >
                          {err.label}
                        </a>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <Label htmlFor="contact-name">Full Name (required)</Label>
                  <Input
                    ref={nameInputRef}
                    id="contact-name"
                    type="text"
                    name="name"
                    placeholder="Your Name"
                    value={formData.name}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    aria-invalid={Boolean(fieldErrors.name)}
                    aria-describedby={fieldErrors.name ? 'contact-name-error' : undefined}
                    required
                  />
                  {fieldErrors.name && (
                    <p
                      id="contact-name-error"
                      className="mt-1.5 text-xs font-semibold text-[var(--danger-text)]"
                    >
                      {fieldErrors.name}
                    </p>
                  )}
                </div>

                <div>
                  <Label htmlFor="contact-email">Email Address (required)</Label>
                  <Input
                    ref={emailInputRef}
                    id="contact-email"
                    type="email"
                    name="email"
                    placeholder="email@example.com"
                    value={formData.email}
                    onChange={handleChange}
                    onBlur={handleBlur}
                    aria-invalid={Boolean(fieldErrors.email)}
                    aria-describedby={fieldErrors.email ? 'contact-email-error' : undefined}
                    required
                  />
                  {fieldErrors.email && (
                    <p
                      id="contact-email-error"
                      className="mt-1.5 text-xs font-semibold text-[var(--danger-text)]"
                    >
                      {fieldErrors.email}
                    </p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <Label htmlFor="inquiry-type">Inquiry Purpose</Label>
                  <Select
                    id="inquiry-type"
                    name="inquiryType"
                    value={formData.inquiryType}
                    onChange={handleChange}
                  >
                    <option value="Internship">Internship / OJT Opportunity</option>
                    <option value="Collaboration">Project Collaboration</option>
                    <option value="Web Development">Web / Software Build</option>
                    <option value="General">General Inquiry</option>
                  </Select>
                </div>

                <fieldset>
                  <legend className="mb-1.5 block text-sm font-semibold text-[var(--text)]">
                    Preferred Reply Channel
                  </legend>
                  <div className="flex flex-wrap gap-2">
                    {['Email', 'LinkedIn', 'GitHub'].map((channel) => (
                      <label
                        key={channel}
                        className="inline-flex min-h-11 items-center gap-2 rounded-md border border-[var(--control-border)] bg-[var(--bg)] px-3 py-2 text-sm font-medium text-[var(--text)]"
                      >
                        <input
                          type="radio"
                          name="contactMethod"
                          value={channel}
                          checked={formData.contactMethod === channel}
                          onChange={handleChange}
                          className="h-4 w-4 accent-[#2c3e50] dark:accent-[#ecf0f1]"
                        />
                        {channel}
                      </label>
                    ))}
                  </div>
                </fieldset>
              </div>

              <div>
                <Label htmlFor="contact-message">Message (required)</Label>
                <Textarea
                  ref={messageInputRef}
                  id="contact-message"
                  name="message"
                  rows={4}
                  placeholder="Share details regarding the role, project scope, or timeline..."
                  value={formData.message}
                  onChange={handleChange}
                  onBlur={handleBlur}
                  aria-invalid={Boolean(fieldErrors.message)}
                  aria-describedby={
                    fieldErrors.message ? 'contact-message-error' : undefined
                  }
                  required
                />
                {fieldErrors.message && (
                  <p
                    id="contact-message-error"
                    className="mt-1.5 text-xs font-semibold text-[var(--danger-text)]"
                  >
                    {fieldErrors.message}
                  </p>
                )}
              </div>

              <div>
                <label className="inline-flex min-h-11 items-center gap-2.5 text-sm font-medium text-[var(--text)]">
                  <input
                    type="checkbox"
                    name="requestResume"
                    checked={formData.requestResume}
                    onChange={handleChange}
                    className="h-4 w-4 accent-[#2c3e50] dark:accent-[#ecf0f1]"
                  />
                  Include link to Resume (PDF) in follow-up
                </label>
              </div>

              <div className="flex flex-wrap gap-3 pt-1">
                <Button
                  type="submit"
                  variant="primary"
                  disabled={sendState === 'sending'}
                >
                  {sendState === 'sending' ? 'Sending Email...' : 'Send Email'}
                </Button>
                <a
                  href={fallbackMailto}
                  className={buttonVariants({ variant: 'outline' })}
                >
                  Open Mail Client
                </a>
                <Button type="button" variant="ghost" onClick={handleReset}>
                  Clear Form
                </Button>
              </div>

              {sendState === 'sent' && (
                <div
                  role="status"
                  aria-live="polite"
                  className="rounded-md border border-[var(--success-border)] bg-[var(--success-bg)] p-4 text-sm text-[var(--success-text)]"
                >
                  <p className="font-bold">Email Sent</p>
                  <p className="mt-1">{sendFeedback}</p>
                </div>
              )}

              {sendState === 'error' && (
                <div
                  role="alert"
                  className="rounded-md border border-[var(--danger-border)] bg-[var(--danger-bg)] p-4 text-sm text-[var(--danger-text)]"
                >
                  <p className="font-bold">Email Relay Issue</p>
                  <p className="mt-1">
                    {sendFeedback}. You can send the pre-filled message immediately via{' '}
                    <a href={fallbackMailto} className="font-bold underline">
                      your default email app
                    </a>
                    .
                  </p>
                </div>
              )}
            </form>
          </CardContent>
        </Card>
      </div>
    </section>
  );
};

export default ContactForm;
