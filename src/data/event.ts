const start = '2026-12-25T00:00:00+01:00';
const end = '2026-12-31T23:59:59.999+01:00';
const timeZone = 'Africa/Lagos';
const dateFormat = new Intl.DateTimeFormat('en-GB', { day: 'numeric', month: 'long', year: 'numeric', timeZone });
const dates = dateFormat.formatRange(new Date(start), new Date(end)).replace(/\s*–\s*/g, '–');

export const event = {
  year: 2026,
  name: '2026 Annual Islamic Vacation Course',
  shortName: 'IVC 2026',
  organiser: 'Istijabah Prayer Group of Nigeria Youth',
  organiserShort: 'IPGON Youth',
  theme: ['Knowing Our Deen,', 'Shaping Our Future'] as const,
  dates,
  start,
  end,
  timeZone,
  arrivalDay: Number(new Intl.DateTimeFormat('en-GB', { day: 'numeric', timeZone }).format(new Date(start))),
  durationDays: Math.ceil((Date.parse(end) - Date.parse(start)) / 86_400_000),
  venue: 'SPED International Secondary School',
  locality: 'Akinmoorin',
  region: 'Oyo State',
  country: 'Nigeria',
  email: 'ipgonyouth@gmail.com',
  instagram: { url: 'https://www.instagram.com/ipgon_national/', handle: '@ipgon_national' },
  registrationUrl: 'https://docs.google.com/forms/d/e/1FAIpQLSeQFxqd7iH3AmLlLykAheC-yXKz8_8o7LudcCRXb-AX0bCZjA/viewform?usp=send_form',
  categories: [
    { title: 'Children', detail: 'Primary School Participants', price: 10000, url: '' },
    { title: 'Adults', detail: 'Adult Participants', price: 12000, url: '' },
  ],
  payment: { verified: true, bank: 'Wema Bank', accountName: 'IPGON National Youth Wing', accountNumber: '0446007366' },
  flyerShareUrl: '',
  publication: { canonicalUrl: '', socialImage: '', timetable: '', logo: '' },
};

export const venueAddress = [event.venue, event.locality, event.region, event.country].join(', ');
export const eventTitle = `${event.shortName} | ${event.theme.join(' ')} | ${event.organiserShort}`;
export const formatNaira = (amount: number) => `₦${new Intl.NumberFormat('en-NG').format(amount)}`;
export const seoDescription = `Join the ${event.name}, ${event.dates}, in ${event.locality}, ${event.region}. Experience ${event.durationDays} days of Islamic knowledge, spiritual growth, entrepreneurship, competitions, networking and adventure. Register today and create your personalised IVC flyer.`;
export function flyerCaption(pageUrl: string) {
  const url = new URL(httpUrl(event.flyerShareUrl) || httpUrl(event.publication.canonicalUrl) || pageUrl);
  url.hash = 'create-flyer';
  return `I'm excited to be part of ${event.shortName}! Join me for ${event.durationDays} days of faith, knowledge, growth and unforgettable experiences, ${event.dates}, at ${event.venue}, ${event.locality}, ${event.region}. See you there, In Sha Allah!

Create your own IVC flyer: ${url.href}

#IVC2026 #IPGONYouth #IWillBeThere #KnowingOurDeen #ShapingOurFuture`;
}

export function httpUrl(value: string): string | undefined {
  try {
    const url = new URL(value);
    if (['https:', 'http:'].includes(url.protocol)) return url.href;
  } catch { /* An unpublished or malformed URL is omitted. */ }
}

export const registrationUrl = httpUrl(event.registrationUrl);

export function countdown(now: number) {
  const start = Date.parse(event.start);
  const end = Date.parse(event.end);
  if (now > end) return { state: 'ended' } as const;
  if (now >= start) return { state: 'underway' } as const;
  const seconds = Math.ceil((start - now) / 1000);
  return { state: 'upcoming', units: [
    Math.floor(seconds / 86400), Math.floor(seconds / 3600) % 24,
    Math.floor(seconds / 60) % 60, seconds % 60,
  ] } as const;
}
