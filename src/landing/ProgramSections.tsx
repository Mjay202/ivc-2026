import { useEffect, useRef, useState } from 'react';
import {
  Award, BookOpen, BriefcaseBusiness, CalendarDays, ChevronDown, CircleCheck, Compass,
  Dumbbell, Handshake, Heart, Lightbulb, MessageCircle, Mic, MoonStar, Sparkles, Trophy, UsersRound, Wrench,
} from 'lucide-react';
import { competitionCategories, experiences, faq, grant, reasons, testimonials, timeline, values } from '../data/program';
import type { Testimonial } from '../data/program';
import { event, formatNaira } from '../data/event';
import { RegisterLink, SectionHeading } from './shared';

const valueIcons = [MoonStar, Lightbulb, UsersRound, Compass];
const programIcons = [MoonStar, BookOpen, MessageCircle, Mic, Wrench, BriefcaseBusiness, Dumbbell, Compass, Sparkles, Handshake];

export function About() {
  return <section id="about" className="event-section" aria-label="About IVC">
    <div className="event-shell">
      <div className="about-grid">
        <SectionHeading label="Discover IVC" title="A Journey of Faith, Growth and Purpose." />
        <div className="prose-copy">
          <p>The Islamic Vacation Course is an annual gathering organised by the {event.organiser}, bringing together children, teenagers, young adults and the wider Muslim community for an experience centred on Islam, education and meaningful companionship.</p>
          <p>Step away from everyday routines to reconnect with your faith, gain beneficial knowledge, develop practical skills and build lasting relationships. Through lectures, worship, entrepreneurship, competitions, recreation and community living, IVC helps participants prepare to contribute positively to society.</p>
        </div>
      </div>
      <div className="value-grid">
        {values.map(([title, description], i) => {
          const Icon = valueIcons[i];
          return <article key={title}><Icon aria-hidden="true" /><h3>{title}</h3><p>{description}</p></article>;
        })}
      </div>
      <blockquote className="about-quote">“We are helping shape individuals for a lifetime of faith, excellence and purpose.”</blockquote>
    </div>
  </section>;
}

export function Experiences() {
  return <section id="experiences" className="event-section experiences-section" aria-label="Experiences">
    <div className="event-shell">
      <SectionHeading label="What Awaits You" title={`${event.durationDays} Days. Endless Opportunities to Grow.`}>
        <p>From spiritually uplifting mornings to exciting evening activities, each day is designed to nourish the soul, challenge the mind and develop practical abilities.</p>
      </SectionHeading>
      <div className="experience-grid">
        {experiences.map(([title, body], i) => {
          const Icon = programIcons[i];
          return <article className={i === 0 || i === 5 ? 'featured-experience' : ''} key={title}>
            <Icon size={25} aria-hidden="true" /><h3>{title}</h3><p>{body}</p>
            {i === 5 && <a href="#business-grant">Explore the Business Grant <span aria-hidden="true">↗</span></a>}
          </article>;
        })}
      </div>
    </div>
  </section>;
}

function CountUp({ value, format }: { value: number; format: (n: number) => string }) {
  const node = useRef<HTMLSpanElement>(null);
  const [display, setDisplay] = useState(value);
  useEffect(() => {
    if (!node.current || !('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    let frame = 0;
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry.isIntersecting) return;
      observer.disconnect();
      const start = performance.now();
      function update(now: number) {
        const progress = Math.min(1, (now - start) / 640);
        setDisplay(Math.round(value * (1 - (1 - progress) ** 3)));
        if (progress < 1) frame = requestAnimationFrame(update);
      }
      frame = requestAnimationFrame(update);
    }, { threshold: .45 });
    observer.observe(node.current);
    return () => { observer.disconnect(); cancelAnimationFrame(frame); };
  }, [value]);
  return <><span aria-hidden="true" ref={node}>{format(display)}</span><span className="sr-only">{format(value)}</span></>;
}

function BeneficiaryStory({ item }: { item: Testimonial }) {
  return <article className="beneficiary">
    <img src={item.photo} alt={item.name} width="72" height="72" loading="lazy" />
    <h4>{item.name}</h4><p>{item.business} · {item.year}</p>
    {item.approvedAmount !== undefined && <p>{formatNaira(item.approvedAmount)}</p>}
    <blockquote>{item.quote}</blockquote>
    {item.video && <a href={item.video}>Watch the testimonial</a>}
  </article>;
}

export function BusinessGrant() {
  return <section id="business-grant" className="event-section grant-section" aria-label="Annual Business Grant">
    <div className="event-shell">
      <div className="grant-intro">
        <SectionHeading label="Turning Ideas Into Impact" title="Your Business Idea Could Be the Beginning of Something Great." />
        <div className="prose-copy">
          <h3>The IVC Annual Business Grant Competition</h3>
          <p>Camp participants can pitch their ideas before a panel and compete for financial grants to start or grow a business. Bring an innovative idea, an existing small business or a vision you’re ready to put into practice.</p>
          <p className="grant-date"><CalendarDays size={18} aria-hidden="true" /> Business Pitching Competition and Empowerment · {grant.pitchDate}</p>
        </div>
      </div>
      <div className="grant-stats">
        <article><strong><CountUp value={grant.disbursed} format={n => `${formatNaira(n)}+`} /></strong><p>Business grants disbursed in {grant.year}.</p></article>
        <article><strong><CountUp value={grant.winners} format={String} /> Grant Winners</strong><p>Entrepreneurs empowered in {grant.year}.</p></article>
        <article><strong>Open to All</strong><p>Every camp participant can present an idea and compete.</p></article>
      </div>
      <h3 className="subheading">How it works</h3>
      <ol className="grant-steps">{grant.steps.map(([title, body], i) => <li key={title}>
        <span aria-hidden="true">{String(i + 1).padStart(2, '0')}</span><h4>{title}</h4><p>{body}</p>
      </li>)}</ol>
      <p className="grant-note">Participation in the competition does not guarantee a grant.</p>
      <div className="impact-block">
        <h3>Real People. Real Businesses. Real Impact.</h3>
        <p>Past beneficiaries have shared how financial support helped them start businesses, expand existing ventures and take meaningful steps towards their entrepreneurial goals.</p>
        {grant.photos.map(photo => <img key={photo.src} src={photo.src} alt={photo.alt} loading="lazy" />)}
        {testimonials.filter(item => item.verified && item.name && item.business && item.year && item.photo && item.quote)
          .map(item => <BeneficiaryStory key={`${item.name}-${item.year}`} item={item} />)}
        <p className="grant-closing">Your idea deserves a chance. Your ambition deserves an opportunity.</p>
        <div className="event-actions"><RegisterLink>Register for {event.shortName}</RegisterLink>
          <a href="#experiences" className="event-button secondary">Discover the IVC Experience</a></div>
      </div>
    </div>
  </section>;
}

export function Competitions() {
  return <section className="event-section competitions-section" aria-label="Competitions and recognition">
    <div className="event-shell">
      <SectionHeading label="Challenge Yourself" title="Compete. Collaborate. Excel.">
        <p>Discover your talents, represent your team and earn recognition through house competitions and individual challenges.</p>
      </SectionHeading>
      <div className="competition-grid">
        <article className="house-card"><UsersRound aria-hidden="true" /><h3>One House. One Team. One Mission.</h3>
          <p>Campers join houses and work together to earn points through friendly rivalry and shared responsibilities. Every contribution matters.</p>
          <ul>{competitionCategories.map(category => <li key={category}>{category}</li>)}</ul>
        </article>
        <article><Trophy aria-hidden="true" /><h3>Let Your Talent Shine.</h3><p>Test your knowledge, creativity and skills in individual challenges that celebrate academic, intellectual, creative, sporting and personal achievements.</p></article>
        <article><Award aria-hidden="true" /><h3>Excellence Deserves Recognition.</h3><p>Outstanding houses and individuals are recognised for dedication, teamwork and performance. These experiences build confidence, discipline and leadership beyond camp.</p></article>
      </div>
    </div>
  </section>;
}

export function Timeline() {
  return <section className="event-section timeline-section" aria-label="Programme highlights">
    <div className="event-shell timeline-grid">
      <SectionHeading label="Your Week at IVC" title="A Week Designed With Purpose.">
        <p>From arrival to the closing ceremony, explore selected highlights from your time at camp.</p>
        <small>Programme activities are subject to the final camp schedule.</small>
        {event.publication.timetable && <a className="event-button secondary" href={event.publication.timetable}>View the timetable</a>}
      </SectionHeading>
      <ol>{timeline.map(([day, title, description]) => <li key={day}>
        <span className="date-tile"><strong>{day}</strong><small>DEC</small></span>
        <div><h3>{title}</h3><p>{description}</p></div>
      </li>)}</ol>
    </div>
  </section>;
}

export function WhyAttend() {
  return <section className="event-section why-section" aria-label="Why attend IVC">
    <div className="event-shell why-grid">
      <div><Heart aria-hidden="true" /><SectionHeading title="Make This December Meaningful.">
        <p>End the year with a stronger connection to Allah, new friendships, beneficial knowledge, practical skills and a renewed sense of purpose.</p>
      </SectionHeading>
        <p>Come with curiosity. Leave with knowledge, connections, memories and a renewed sense of purpose, In Sha Allah.</p>
        <RegisterLink>I Want to Be There</RegisterLink></div>
      <ul>{reasons.map(reason => <li key={reason}><CircleCheck size={20} aria-hidden="true" />{reason}</li>)}</ul>
    </div>
  </section>;
}

export function FAQ() {
  return <section className="event-section faq-section" id="faq" aria-label="Frequently asked questions">
    <div className="event-shell faq-grid">
      <SectionHeading label="Everything You Need to Know" title="Your IVC Questions, Answered." />
      <div>{faq.map(([question, answer]) => <details key={question}>
        <summary>{question}<ChevronDown size={18} aria-hidden="true" /></summary>
        <p>{answer}</p>
      </details>)}</div>
    </div>
  </section>;
}
