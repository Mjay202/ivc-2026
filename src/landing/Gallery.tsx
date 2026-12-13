import { useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, MapPin, X } from 'lucide-react';
import { editions, galleryPhotos } from '../data/program';
import { SectionHeading } from './shared';

export function Gallery() {
  const [year, setYear] = useState<number | null>(null);
  const [active, setActive] = useState(0);
  const [viewing, setViewing] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const trigger = useRef<HTMLButtonElement | null>(null);
  const swipeStart = useRef<{ x: number; y: number } | null>(null);
  const visible = galleryPhotos.filter(photo => year === null || year === photo.year);
  const photo = visible[active];
  function move(delta: number) {
    setActive(i => (i + delta + visible.length) % visible.length);
  }
  return <section className="event-section gallery-section" id="gallery" aria-label="Previous IVC editions">
    <div className="event-shell">
      <SectionHeading label="Our Journey Through the Years" title="Years of Faith, Friendship and Unforgettable Memories.">
        <p>From Ilorin to Ibadan and Abeokuta, each edition brings new faces, meaningful lessons and lasting memories.</p>
      </SectionHeading>
      <div className="edition-grid">
        {editions.map(edition => <article key={edition.year}>
          <span className="edition-year">{edition.year}</span><h3>{edition.city}</h3>
          <p className="edition-place"><MapPin size={15} aria-hidden="true" /> {edition.city}, {edition.state}</p>
          <p>{edition.description}</p>
        </article>)}
      </div>
      {galleryPhotos.length > 0 && <>
        <div className="gallery-filters" aria-label="Filter gallery by edition" role="group">
          <button type="button" aria-pressed={year === null} onClick={() => { setYear(null); setActive(0); }}>All</button>
          {editions.filter(edition => galleryPhotos.some(item => item.year === edition.year)).map(edition =>
            <button key={edition.year} type="button" aria-pressed={year === edition.year}
              onClick={() => { setYear(edition.year); setActive(0); }}>{edition.year} · {edition.city}</button>)}
        </div>
        <div className="gallery-grid">
          {visible.map((item, index) => <button key={item.src} type="button" onClick={e => {
            trigger.current = e.currentTarget;
            setActive(index);
            setViewing(true);
            dialog.current?.showModal();
          }} aria-label={`Enlarge photo: ${item.alt}`}>
            <img src={item.src} srcSet={item.srcSet} sizes="(min-width: 900px) 33vw, 50vw" alt={item.alt}
              loading="lazy" width={item.width} height={item.height} />
          </button>)}
        </div>
        <dialog className="gallery-dialog" ref={dialog} aria-label="Photo viewer" onClose={() => { setViewing(false); trigger.current?.focus(); }}
          onKeyDown={e => {
            if (e.key === 'ArrowLeft') { e.preventDefault(); move(-1); }
            if (e.key === 'ArrowRight') { e.preventDefault(); move(1); }
          }}>
          <div className="gallery-viewer">
            <button className="gallery-close" type="button" aria-label="Close photo viewer" onClick={() => dialog.current?.close()}><X /></button>
            <button type="button" aria-label="Previous photo" disabled={visible.length < 2} onClick={() => move(-1)}><ArrowLeft /></button>
            {viewing && photo && <figure onTouchStart={e => { swipeStart.current = { x: e.touches[0].clientX, y: e.touches[0].clientY }; }}
              onTouchCancel={() => { swipeStart.current = null; }} onTouchEnd={e => {
                if (!swipeStart.current) return;
                const dx = e.changedTouches[0].clientX - swipeStart.current.x;
                const dy = e.changedTouches[0].clientY - swipeStart.current.y;
                if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy)) move(dx < 0 ? 1 : -1);
                swipeStart.current = null;
              }}>
              <img src={photo.src} alt={photo.alt} />
              <figcaption aria-live="polite">{active + 1} / {visible.length}{photo.caption && ` · ${photo.caption}`}</figcaption>
            </figure>}
            <button type="button" aria-label="Next photo" disabled={visible.length < 2} onClick={() => move(1)}><ArrowRight /></button>
          </div>
        </dialog>
      </>}
    </div>
  </section>;
}
