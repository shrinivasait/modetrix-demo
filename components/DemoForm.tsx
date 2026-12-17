'use client';
import { useEffect, useRef, useState, type FormEvent } from 'react';
import { checkDemo, DEMO_EMAIL, INTERESTS, type DemoErrors, type DemoRequest } from '../lib/demo';
import { Arrow } from './ui';

const EMPTY: DemoRequest = { name: '', email: '', company: '', interest: '', message: '' };
const ORDER = ['name', 'email', 'company', 'interest', 'message'] as const;

export default function DemoForm() {
  const [v, setV] = useState(EMPTY);
  const [errors, setErrors] = useState<DemoErrors>({});
  const [state, setState] = useState<'loading' | 'idle' | 'sending' | 'sent' | 'failed'>('loading');
  const form = useRef<HTMLFormElement>(null);
  const done = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const about = new URLSearchParams(location.search).get('about');
    const pick = about === 'design' ? 'Design' : about === 'studio' ? 'Studio' : '';
    if (pick) setV((x) => ({ ...x, interest: pick }));
    setState('idle');
  }, []);
  useEffect(() => { if (state === 'sent') { done.current?.focus({ preventScroll: true }); done.current?.scrollIntoView({ block: 'center' }); } }, [state]);

  const set = (k: keyof DemoRequest, value: string) => {
    setV((x) => ({ ...x, [k]: value }));
    if (errors[k]) setErrors((x) => ({ ...x, [k]: undefined }));
  };
  const show = (e: DemoErrors) => {
    setErrors(e); setState('idle');
    const first = ORDER.find((k) => e[k]);
    const el = first && form.current?.querySelector<HTMLElement>(`[name="${first}"]`);
    if (!el) return;
    el.focus({ preventScroll: true });
    // after the messages are drawn, bring the field clear of the menu bar (Safari ignores scroll-margin on focus)
    requestAnimationFrame(() => requestAnimationFrame(() => el.scrollIntoView({ block: 'nearest' })));
  };

  async function send(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (state === 'sending') return;
    const website = String(new FormData(e.currentTarget).get('website') ?? '');
    const { data, errors: found } = checkDemo(v);
    if (Object.keys(found).length) return show(found);
    // a bot-check script that failed to load stays on the page and would stall every retry
    if (state === 'failed') document.querySelectorAll('script[src*="/a-4-a/c.js"]').forEach((x) => x.remove());
    setState('sending');
    try {
      // the bot check runs before the request leaves and ignores the signal, so the wait is limited here too
      const stop = new AbortController();
      const late = new Promise<never>((_, no) => setTimeout(() => { stop.abort(); no(new Error('timeout')); }, 20000));
      const r = await Promise.race([late, fetch('/api/demo/', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ ...data, website }), signal: stop.signal })]);
      if (r.status === 201) return setState('sent');
      if (r.status === 422) return show((await r.json()).errors ?? {});
      setState('failed');
    } catch { setState('failed'); }
  }

  if (state === 'sent') {
    return (
      <div className="dm__card dm__done">
        <h2 ref={done} tabIndex={-1}>Thank you, {v.name.trim().split(/\s+/)[0]}.</h2>
        <p>We have your request and will write to <b>{v.email.trim()}</b> to set a time.</p>
        <a className="btn btn--ghost btn--lg" href="/">Back to the home page</a>
      </div>
    );
  }

  const mail = `mailto:${DEMO_EMAIL}?subject=${encodeURIComponent('MODETRIX demo')}&body=${encodeURIComponent(`Name: ${v.name}\nEmail: ${v.email}\nCompany: ${v.company}\nInterested in: ${v.interest}\n\n${v.message}`)}`;
  const field = (k: keyof DemoRequest) => ({
    id: `dm-${k}`, name: k, value: v[k], 'aria-invalid': errors[k] ? true : undefined, 'aria-describedby': errors[k] ? `dm-${k}-e` : undefined,
    onChange: (e: { target: { value: string } }) => set(k, e.target.value),
  });
  const error = (k: keyof DemoRequest) => errors[k] && <span className="dm__err" id={`dm-${k}-e`}>{errors[k]}</span>;

  return (
    <form ref={form} className="dm__card" method="post" action="/api/demo/" noValidate onSubmit={send} aria-label="Book a demo">
      <div className="dm__f"><label htmlFor="dm-name">Name</label><input {...field('name')} type="text" autoComplete="name" required />{error('name')}</div>
      <div className="dm__f"><label htmlFor="dm-email">Work email</label><input {...field('email')} type="email" inputMode="email" autoComplete="email" autoCapitalize="none" spellCheck={false} required />{error('email')}</div>
      <div className="dm__f"><label htmlFor="dm-company">Company or brand</label><input {...field('company')} type="text" autoComplete="organization" required />{error('company')}</div>
      <div className="dm__f"><label htmlFor="dm-interest">What would you like to see?</label>
        <select {...field('interest')} required><option value="" disabled>Choose one</option>{INTERESTS.map((i) => <option key={i}>{i}</option>)}</select>{error('interest')}</div>
      <div className="dm__f"><label htmlFor="dm-message">Anything we should know? <small>Optional</small></label><textarea {...field('message')} rows={3} />{error('message')}</div>
      <div className="dm__trap" aria-hidden="true"><label htmlFor="dm-website">Leave this empty</label><input id="dm-website" name="website" type="text" tabIndex={-1} autoComplete="off" /></div>
      <div role="alert">{state === 'failed' && <p className="dm__fail">Your request was not sent. Try again, or <a href={mail}>email it to us</a> with your answers filled in.</p>}</div>
      <button className="btn btn--gold btn--lg" type="submit" disabled={state === 'loading'} aria-disabled={state === 'sending'}>{state === 'sending' ? 'Sending' : 'Request a demo'}<Arrow /></button>
      <p className="dm__note">We use these details only to reply to you and set up your demo.</p>
      <noscript><p className="dm__fail">This form needs JavaScript. You can email <a href={`mailto:${DEMO_EMAIL}`}>{DEMO_EMAIL}</a> instead.</p></noscript>
    </form>
  );
}
