import { useRef, useState } from 'react';
import type { ReactNode } from 'react';
import { ArrowRight, Check, Copy } from 'lucide-react';
import { event, httpUrl, registrationUrl } from '../data/event';
import mark from '../favicon.svg';

export const navigation = [
  ['about', 'About IVC'], ['experiences', 'Experiences'], ['business-grant', 'Business Grant'],
  ['gallery', 'Gallery'], ['create-flyer', 'Create Flyer'],
] as const;

export const emailLink = `mailto:${event.email}`;

export function Brand() {
  return <a href="#top" className="event-brand">
    <img src={event.publication.logo || mark} alt="" width="40" height="40" />
    <span><strong>{event.shortName}</strong><small>{event.organiserShort}</small></span>
  </a>;
}

export function SectionHeading({ label, title, children }: { label?: string; title: string; children?: ReactNode }) {
  return <div className="section-heading">
    {label && <p className="eyebrow">{label}</p>}
    <h2>{title}</h2>
    {children && <div className="section-description">{children}</div>}
  </div>;
}

export function RegisterLink({ children = 'Register Now', direct = false, categoryUrl, className = '' }: {
  children?: ReactNode; direct?: boolean; categoryUrl?: string; className?: string;
}) {
  const url = httpUrl(categoryUrl ?? '') || registrationUrl;
  const categoriesAvailable = categoryUrl === undefined && event.categories.some(category => httpUrl(category.url));
  const enquire = direct && !url && !categoriesAvailable;
  return <a href={url ?? (enquire ? emailLink : '#registration')} className={`event-button primary ${className}`}>
    {enquire ? 'Enquire About Registration' : children}<ArrowRight size={17} aria-hidden="true" />
  </a>;
}

export function CopyButton({ value, label }: { value: string; label: string }) {
  const [status, setStatus] = useState<'idle' | 'copied' | 'manual'>('idle');
  const manual = useRef<HTMLTextAreaElement>(null);
  async function copy() {
    try {
      await navigator.clipboard.writeText(value);
      setStatus('copied');
    } catch {
      setStatus('manual');
      requestAnimationFrame(() => { manual.current?.focus(); manual.current?.select(); });
    }
  }
  return <div className="copy-control">
    <button type="button" className="event-button secondary" onClick={copy}>
      {status === 'copied' ? <Check size={17} aria-hidden="true" /> : <Copy size={17} aria-hidden="true" />}
      {status === 'copied' ? 'Copied' : label}
    </button>
    <span className="sr-only" role="status">{status === 'copied' ? 'Copied to clipboard' : ''}</span>
    {status === 'manual' && <textarea ref={manual} aria-label={label} readOnly value={value} />}
  </div>;
}
