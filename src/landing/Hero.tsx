import { useEffect, useRef, useState } from 'react';
import { ArrowDown, CalendarDays, MapPin, Menu, MoveUpRight, UsersRound, X } from 'lucide-react';
import { countdown, event, venueAddress } from '../data/event';
import { Brand, navigation, RegisterLink } from './shared';
import heroWide from '../assets/hero.webp';
import heroSmall from '../assets/hero-small.webp';
import heroFallback from '../assets/hero.jpg';

export function Header() {
  const [open, setOpen] = useState(false);
  const toggle = useRef<HTMLButtonElement>(null);

  return <header className="event-header" onKeyDown={e => {
    if (e.key === 'Escape' && open) { setOpen(false); toggle.current?.focus(); }
  }}>
    <div className="event-shell event-nav">
      <Brand />
      <button className="menu-toggle" type="button" ref={toggle} aria-expanded={open}
        aria-controls="event-navigation" aria-label={open ? 'Close menu' : 'Open menu'} onClick={() => setOpen(!open)}>
        {open ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
      </button>
      <nav id="event-navigation" aria-label="Main navigation" data-open={open} onClick={e => {
        if (!(e.target instanceof Element)) return;
        const link = e.target.closest('a');
        if (!link || !open) return;
        setOpen(false);
        if (link.getAttribute('href')?.startsWith('#')) {
          const section = document.getElementById(link.hash.slice(1));
          if (section) {
            section.tabIndex = -1;
            section.focus({ preventScroll: true });
          }
        }
      }}>
        {navigation.map(([id, label]) => <a key={id} href={`#${id}`}>{label}</a>)}
        <RegisterLink />
      </nav>
    </div>
  </header>;
}

export function Countdown() {
  const [now, setNow] = useState(Date.now);
  useEffect(() => {
    if (countdown(Date.now()).state === 'ended') return;
    const timer = window.setInterval(() => {
      const current = Date.now();
      setNow(current);
      if (countdown(current).state === 'ended') window.clearInterval(timer);
    }, 1000);
    return () => window.clearInterval(timer);
  }, []);
  const remaining = countdown(now);
  return <div className="countdown">
    {remaining.state === 'upcoming' ? <>
      <p className="count-label"><span /> CAMP BEGINS IN <small>WAT</small></p>
      <dl>{remaining.units.map((unit, i) => <div key={i}>
        <dt>{['Days', 'Hours', 'Minutes', 'Seconds'][i]}</dt><dd>{String(unit).padStart(2, '0')}</dd>
      </div>)}</dl>
    </> : <p role="status">{remaining.state === 'underway' ? `${event.shortName} is underway!` : `${event.shortName} has concluded. Thank you for being part of the journey.`}</p>}
  </div>;
}

export function Hero() {
  return <>
    <section className="event-hero" aria-labelledby="hero-title">
      <div className="event-shell hero-inner">
        <picture className="hero-art">
          <source type="image/webp" media="(max-width: 600px)" srcSet={heroSmall} />
          <source type="image/webp" srcSet={heroWide} />
          <img src={heroFallback} alt="" width="1080" height="720" fetchPriority="high" />
        </picture>
        <div className="hero-copy">
          <p className="eyebrow hero-date"><CalendarDays size={15} aria-hidden="true" /> {event.dates} <span>·</span> {event.region}, {event.country}</p>
          <h1 id="hero-title">{event.theme[0]} <span>{event.theme[1]}.</span></h1>
          <p className="hero-tagline">More Than a Camp. An Experience That Stays With You.</p>
          <p className="hero-description">Join us for {event.durationDays} transformative days of faith, knowledge, friendship, personal growth and empowerment. Strengthen your relationship with Allah, build meaningful connections and create memories that last a lifetime.</p>
          <div className="event-actions">
            <RegisterLink>Register for {event.shortName}</RegisterLink>
            <a className="event-button secondary" href="#create-flyer">Create My “I Will Be There” Flyer<MoveUpRight size={16} aria-hidden="true" /></a>
          </div>
          <Countdown />
        </div>
        <a href="#about" className="hero-scroll" aria-label="Discover IVC"><ArrowDown size={21} /></a>
      </div>
    </section>
    <div className="event-facts">
      <div className="event-shell facts-grid">
        <div><CalendarDays aria-hidden="true" /><span><small>WHEN</small><strong>{event.dates}</strong></span></div>
        <div><MapPin aria-hidden="true" /><span><small>WHERE</small><strong>{venueAddress}</strong></span></div>
        <div><UsersRound aria-hidden="true" /><span><small>ORGANISED BY</small><strong>{event.organiserShort}</strong></span></div>
      </div>
    </div>
  </>;
}
