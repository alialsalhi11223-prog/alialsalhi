import { useState, type FormEvent } from 'react';

interface Props {
  lang: 'ar' | 'en';
  inquiryTypes: string[];
  labels: {
    name: string;
    project: string;
    field: string;
    email: string;
    inquiryType: string;
    message: string;
    send: string;
    sending: string;
    success: string;
    error: string;
    notConfigured: string;
  };
  /**
   * Formspree (or compatible) form endpoint, e.g. "https://formspree.io/f/xxxxxxx".
   * Leave empty until configured — see HOSTING.md / README for setup steps.
   */
  endpoint: string;
}

type Status = 'idle' | 'sending' | 'success' | 'error' | 'not-configured';

export default function ContactForm({ lang, inquiryTypes, labels, endpoint }: Props) {
  const [status, setStatus] = useState<Status>('idle');

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (!endpoint) {
      setStatus('not-configured');
      return;
    }

    setStatus('sending');
    const form = e.currentTarget;
    const data = new FormData(form);

    try {
      const res = await fetch(endpoint, {
        method: 'POST',
        body: data,
        headers: { Accept: 'application/json' },
      });
      if (res.ok) {
        setStatus('success');
        form.reset();
      } else {
        setStatus('error');
      }
    } catch {
      setStatus('error');
    }
  }

  const inputClass =
    'w-full rounded-xl border border-line bg-paper px-4 py-3.5 text-ink placeholder:text-stone-light transition-shadow focus:border-accent focus:outline-none focus:ring-4 focus:ring-accent/10';

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-5" dir={lang === 'ar' ? 'rtl' : 'ltr'}>
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <input name="name" required placeholder={labels.name} className={inputClass} />
        <input name="email" type="email" required placeholder={labels.email} className={inputClass} />
      </div>
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <input name="project" placeholder={labels.project} className={inputClass} />
        <input name="field" placeholder={labels.field} className={inputClass} />
      </div>
      <select name="inquiryType" className={inputClass} defaultValue="">
        <option value="" disabled>
          {labels.inquiryType}
        </option>
        {inquiryTypes.map((type) => (
          <option key={type} value={type}>
            {type}
          </option>
        ))}
      </select>
      <textarea name="message" required rows={5} placeholder={labels.message} className={inputClass} />

      <button
        type="submit"
        disabled={status === 'sending'}
        className="btn-primary w-fit px-8 py-3.5 text-sm font-medium text-paper disabled:opacity-60"
      >
        {status === 'sending' ? labels.sending : labels.send}
      </button>

      {status === 'success' && <p className="text-sm text-accent">{labels.success}</p>}
      {status === 'error' && <p className="text-sm text-red-700">{labels.error}</p>}
      {status === 'not-configured' && <p className="text-sm text-stone">{labels.notConfigured}</p>}
    </form>
  );
}
