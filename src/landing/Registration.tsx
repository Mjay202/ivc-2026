import { ArrowUp, CalendarDays, Camera, Mail, MapPin } from 'lucide-react';
import { event, formatNaira, httpUrl, registrationUrl, venueAddress } from '../data/event';
import { Brand, CopyButton, emailLink, navigation, RegisterLink, SectionHeading } from './shared';

export function Registration() {
  const payment = event.payment;
  const showPayment = payment.verified && [payment.bank, payment.accountName, payment.accountNumber].every(value => value.trim());
  const hasRegistration = registrationUrl || event.categories.some(category => httpUrl(category.url));
  return <section className="event-section registration-section" id="registration" aria-label="Registration">
    <div className="event-shell">
      <SectionHeading label="Your Journey Starts Here" title="Don’t Just Hear About It. Be There.">
        <p>Join us for {event.durationDays} meaningful days of faith, knowledge, empowerment, friendship and adventure.</p>
      </SectionHeading>
      <div className="registration-facts">
        <p><CalendarDays size={20} aria-hidden="true" /> {event.dates}</p>
        <p><MapPin size={20} aria-hidden="true" /> {venueAddress}</p>
      </div>
      {!hasRegistration && <p className="registration-pending">Contact {event.organiserShort} for registration instructions.</p>}
      <div className="pricing-grid">
        {event.categories.map(category => <article key={category.title}>
          <h3>{category.title}</h3><p>{category.detail}</p><strong>{formatNaira(category.price)}</strong>
          <RegisterLink direct categoryUrl={category.url} />
        </article>)}
      </div>
      {showPayment && <div className="payment-panel">
        <h3>Registration Payment Details</h3>
        <dl><div><dt>Bank name</dt><dd>{payment.bank}</dd></div>
          <div><dt>Account name</dt><dd>{payment.accountName}</dd></div>
          <div><dt>Account number</dt><dd>{payment.accountNumber}</dd></div></dl>
        <CopyButton value={payment.accountNumber} label="Copy Account Number" />
      </div>}
      <div className="registration-final">
        <h3>Ready to be part of {event.shortName}?</h3>
        <div className="event-actions">
          <RegisterLink direct>Register for {event.shortName}</RegisterLink>
          <a href="#create-flyer" className="event-button secondary">Create My Participation Flyer</a>
        </div>
        <p>Enquiries <a href={emailLink}>{event.email}</a></p>
      </div>
    </div>
  </section>;
}

export function Footer() {
  return <footer className="event-footer">
    <div className="event-shell">
      <div className="footer-grid">
        <div><Brand /><h2>{event.name}</h2><p>{event.theme.join(' ')}.</p>
          <p>Building a generation grounded in faith, empowered by knowledge and inspired to make a positive impact.</p></div>
        <nav aria-label="Footer navigation">
          {navigation.map(([id, label]) => <a href={`#${id}`} key={id}>{label}</a>)}
          <a href={registrationUrl || '#registration'}>Registration</a>
        </nav>
        <div className="footer-contact">
          <p>{event.dates}<br />{venueAddress}</p>
          <a href={emailLink}><Mail size={16} aria-hidden="true" /> {event.email}</a>
          <a href={event.instagram.url}><Camera size={16} aria-hidden="true" /> {event.instagram.handle}</a>
        </div>
      </div>
      <div className="footer-bottom"><p>© {event.year} {event.organiser}. All rights reserved.</p>
        <p>See you at {event.shortName}, In Sha Allah.</p>
        <a href="#top" aria-label="Back to top"><ArrowUp size={20} /></a></div>
    </div>
  </footer>;
}
