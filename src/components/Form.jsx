import { useState } from 'react';
import { AlertCircle, CheckCircle2, RotateCcw, Send } from 'lucide-react';
import { Button } from './Button';

const INITIAL_VALUES = {
  name: '',
  email: '',
  subject: '',
  message: '',
};

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validateFields(values) {
  const errors = {};

  if (!values.name.trim()) {
    errors.name = 'Please enter your name.';
  } else if (values.name.trim().length < 2) {
    errors.name = 'Name must be at least 2 characters.';
  }

  if (!values.email.trim()) {
    errors.email = 'Please enter your email address.';
  } else if (!EMAIL_PATTERN.test(values.email.trim())) {
    errors.email = 'Please enter a valid email address.';
  }

  if (!values.subject.trim()) {
    errors.subject = 'Please add a short subject.';
  } else if (values.subject.trim().length < 3) {
    errors.subject = 'Subject should be at least 3 characters.';
  }

  if (!values.message.trim()) {
    errors.message = 'Please enter a message.';
  } else if (values.message.trim().length < 15) {
    errors.message = 'Message must be at least 15 characters.';
  }

  return errors;
}

/**
 * Reusable controlled Form component with client-side validation,
 * field-level error feedback, and conditional submission confirmation.
 */
export function Form({
  submitLabel = 'Send Message',
  onSubmitSuccess,
  className = '',
}) {
  const [values, setValues] = useState(INITIAL_VALUES);
  const [errors, setErrors] = useState({});
  const [status, setStatus] = useState('idle'); // 'idle' | 'submitted' | 'error'
  const [submittedSnapshot, setSubmittedSnapshot] = useState(null);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setValues((prev) => ({ ...prev, [name]: value }));

    if (errors[name]) {
      setErrors((prev) => {
        const next = { ...prev };
        delete next[name];
        return next;
      });
    }

    if (status !== 'idle') {
      setStatus('idle');
    }
  };

  const handleSubmit = (event) => {
    event.preventDefault();
    const validationErrors = validateFields(values);

    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setStatus('error');
      return;
    }

    const payload = {
      name: values.name.trim(),
      email: values.email.trim(),
      subject: values.subject.trim(),
      message: values.message.trim(),
    };

    setErrors({});
    setSubmittedSnapshot(payload);
    setStatus('submitted');
    setValues(INITIAL_VALUES);

    if (onSubmitSuccess) {
      onSubmitSuccess(payload);
    }
  };

  const handleReset = () => {
    setValues(INITIAL_VALUES);
    setErrors({});
    setStatus('idle');
    setSubmittedSnapshot(null);
  };

  return (
    <form className={`form ${className}`} onSubmit={handleSubmit} noValidate>
      {status === 'submitted' && submittedSnapshot && (
        <div className="form__alert form__alert--success" role="status" aria-live="polite">
          <CheckCircle2 size={18} style={{ flexShrink: 0, marginTop: '2px' }} aria-hidden="true" />
          <div>
            <strong>Message validated and ready!</strong> Thanks, {submittedSnapshot.name}. This
            portfolio demonstrates frontend form state and validation; reach out directly via
            LinkedIn or GitHub for live correspondence.
          </div>
        </div>
      )}

      {status === 'error' && Object.keys(errors).length > 0 && (
        <div className="form__alert form__alert--error" role="alert">
          <AlertCircle size={18} style={{ flexShrink: 0, marginTop: '2px' }} aria-hidden="true" />
          <div>Please review the highlighted fields before submitting.</div>
        </div>
      )}

      <div className="form__row">
        <div className="form__field">
          <label htmlFor="contact-name" className="form__label">
            <span>
              Your Name <span className="form__required">*</span>
            </span>
          </label>
          <input
            id="contact-name"
            name="name"
            type="text"
            className={`form__control ${errors.name ? 'form__control--error' : ''}`}
            placeholder="e.g. Ananya Sharma"
            value={values.name}
            onChange={handleChange}
            aria-invalid={Boolean(errors.name)}
            aria-describedby={errors.name ? 'contact-name-error' : undefined}
          />
          {errors.name && (
            <span id="contact-name-error" className="form__error">
              <AlertCircle size={13} aria-hidden="true" />
              {errors.name}
            </span>
          )}
        </div>

        <div className="form__field">
          <label htmlFor="contact-email" className="form__label">
            <span>
              Email Address <span className="form__required">*</span>
            </span>
          </label>
          <input
            id="contact-email"
            name="email"
            type="email"
            className={`form__control ${errors.email ? 'form__control--error' : ''}`}
            placeholder="you@example.com"
            value={values.email}
            onChange={handleChange}
            aria-invalid={Boolean(errors.email)}
            aria-describedby={errors.email ? 'contact-email-error' : undefined}
          />
          {errors.email && (
            <span id="contact-email-error" className="form__error">
              <AlertCircle size={13} aria-hidden="true" />
              {errors.email}
            </span>
          )}
        </div>
      </div>

      <div className="form__field">
        <label htmlFor="contact-subject" className="form__label">
          <span>
            Subject <span className="form__required">*</span>
          </span>
        </label>
        <input
          id="contact-subject"
          name="subject"
          type="text"
          className={`form__control ${errors.subject ? 'form__control--error' : ''}`}
          placeholder="Project collaboration, internship inquiry, or question"
          value={values.subject}
          onChange={handleChange}
          aria-invalid={Boolean(errors.subject)}
          aria-describedby={errors.subject ? 'contact-subject-error' : undefined}
        />
        {errors.subject && (
          <span id="contact-subject-error" className="form__error">
            <AlertCircle size={13} aria-hidden="true" />
            {errors.subject}
          </span>
        )}
      </div>

      <div className="form__field">
        <label htmlFor="contact-message" className="form__label">
          <span>
            Message <span className="form__required">*</span>
          </span>
          <span style={{ fontSize: '0.75rem', color: 'var(--text-dim)' }}>
            {values.message.trim().length} chars
          </span>
        </label>
        <textarea
          id="contact-message"
          name="message"
          className={`form__control form__textarea ${errors.message ? 'form__control--error' : ''}`}
          placeholder="Share a brief note about what you would like to discuss..."
          value={values.message}
          onChange={handleChange}
          aria-invalid={Boolean(errors.message)}
          aria-describedby={errors.message ? 'contact-message-error' : undefined}
        />
        {errors.message && (
          <span id="contact-message-error" className="form__error">
            <AlertCircle size={13} aria-hidden="true" />
            {errors.message}
          </span>
        )}
      </div>

      <div style={{ display: 'flex', gap: '0.75rem', flexWrap: 'wrap' }}>
        <Button type="submit" variant="primary" size="md">
          <Send size={15} aria-hidden="true" />
          {submitLabel}
        </Button>
        <Button type="button" variant="ghost" size="md" onClick={handleReset}>
          <RotateCcw size={15} aria-hidden="true" />
          Clear
        </Button>
      </div>
    </form>
  );
}
