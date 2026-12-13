import { lazy, Suspense, useEffect, useRef, useState } from 'react';
import { ArrowDown, Download, ImagePlus, PenLine } from 'lucide-react';
import { event, flyerCaption } from '../data/event';
import { CopyButton, RegisterLink, SectionHeading } from './shared';

const FlyerStudio = lazy(() => import('../FlyerStudio'));
const steps = [
  { icon: ImagePlus, label: 'Upload your favourite picture' },
  { icon: PenLine, label: 'Personalise your IVC flyer' },
  { icon: Download, label: 'Download and share with friends' },
];

export function FlyerSection() {
  const caption = flyerCaption(window.location.origin + window.location.pathname, import.meta.env.VITE_FLYER_SHARE_URL);
  const [ready, setReady] = useState(false);
  const [exported, setExported] = useState(false);
  const editor = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const target = editor.current;
    if (!target || ready) return;
    if (!('IntersectionObserver' in window)) { setReady(true); return; }
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting) { setReady(true); observer.disconnect(); }
    }, { rootMargin: '320px' });
    observer.observe(target);
    return () => observer.disconnect();
  }, [ready]);

  return <section className="event-section flyer-section" id="create-flyer" aria-label="Create your flyer">
    <div className="event-shell">
      <SectionHeading label="Be Part of the Movement" title={`I’m Going to ${event.shortName}. Are You?`}>
        <p>Let friends, family and your community know you’ll be part of this year’s experience. Create a personalised participation flyer and share it in seconds.</p>
      </SectionHeading>
      <ol className="flyer-steps">
        {steps.map(({ icon: Icon, label }) => <li key={label}><Icon size={19} aria-hidden="true" />{label}</li>)}
      </ol>
      <a href="#flyer-editor" className="event-button primary flyer-jump" onClick={() => setReady(true)}>Create My Flyer<ArrowDown size={17} aria-hidden="true" /></a>
      <div id="flyer-editor" ref={editor} tabIndex={-1}>
        {ready && <Suspense fallback={<p role="status">Opening the flyer studio…</p>}><FlyerStudio caption={caption} onExport={() => setExported(true)} /></Suspense>}
      </div>
      <div className="flyer-share-note">
        <div><h3>Share your announcement</h3><details><summary>Preview the suggested caption</summary><p className="caption">{caption}</p></details></div>
        <CopyButton value={caption} label="Copy Caption" />
      </div>
      {exported && <div className="flyer-share-note">
        <p>Already created your flyer? Make it official.</p><RegisterLink>Register for {event.shortName}</RegisterLink>
      </div>}
    </div>
  </section>;
}
