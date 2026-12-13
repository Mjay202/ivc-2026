import { event, formatNaira, registrationUrl, venueAddress } from './event';

export const values = [
  ['Strengthen Your Deen', 'Deepen your understanding of Islam, strengthen your relationship with Allah and develop habits that extend beyond the camp.'],
  ['Develop Yourself', 'Acquire practical knowledge, discover new perspectives and build skills for personal, academic and professional growth.'],
  ['Find Your Community', 'Meet inspiring individuals, build meaningful friendships and experience the beauty of Muslim brotherhood and sisterhood.'],
  ['Discover Your Potential', 'Challenge yourself, explore your talents and unlock opportunities through competitions, entrepreneurship and leadership experiences.'],
];

export const experiences = [
  ['Spiritual Development', 'Reconnect with Allah through Tahajjud, congregational prayers, Qur’an memorisation, morning and evening remembrance, admonitions and dedicated spiritual development sessions.'],
  ['Inspiring Islamic Lectures and Theme Talks', `Explore Islamic principles, contemporary challenges and personal responsibility with scholars and facilitators through this year’s theme, “${event.theme.join(' ')}.”`],
  ['Usrah and Interactive Learning', 'Deepen your understanding of Islam through group learning, critical thinking and reflective conversations that strengthen our collective sense of purpose.'],
  ['Educational Seminars and Symposiums', 'Explore entrepreneurship, financial responsibility, career development and contemporary life as a Muslim through seminars, panels and interactive sessions.'],
  ['Skill Acquisition and Practical Empowerment', 'Try hands-on activities that build useful skills, encourage creativity and promote self-reliance long after camp.'],
  ['Entrepreneurship and Business Empowerment', 'Learn to identify opportunities and turn ideas into ventures. Camp participants can also compete in the Annual Business Grant Competition.'],
  ['Sports, Fitness and Recreation', 'Build teamwork and discipline through morning exercises, sports, recreational games and friendly competition.'],
  ['Adventure and Excursion', 'Step outside the classroom and share new experiences with fellow participants on the organised camp excursion.'],
  ['Variety Nights and Entertainment', 'Unwind with drama, game nights, creative performances and evening activities that celebrate talent and togetherness.'],
  ['Networking, Friendship and Community', 'Exchange ideas and make lasting connections through house activities, group discussions and shared experiences.'],
];

export const grant = {
  year: 2025,
  disbursed: 500000,
  winners: 2,
  pitchDate: '28 December 2026',
  photos: [] as { src: string; alt: string }[],
  steps: [
    ['Bring Your Idea', 'Identify an opportunity, develop your idea or plan to expand an existing venture.'],
    ['Prepare Your Pitch', 'Explain your concept, the problem it solves, its potential and how funding could help.'],
    ['Present Before the Panel', 'Share your business idea and demonstrate your understanding, creativity and entrepreneurial potential.'],
    ['Stand a Chance to Receive a Grant', 'Outstanding participants are selected based on the competition’s assessment process.'],
  ],
};

export interface Testimonial {
  verified: boolean;
  name: string;
  business: string;
  year: number;
  photo: string;
  quote: string;
  approvedAmount?: number;
  video?: string;
}
export const testimonials: Testimonial[] = [];

export const competitionCategories = ['Quiz competitions', 'Debate competitions', 'Sports and recreation', 'House duties and responsibilities', 'Teamwork and collective performance', 'Creative and group activities'];

export const timeline = [
  [event.arrivalDay, 'Arrival and Registration', 'Arrive, complete camp registration and settle in.'],
  [25, 'Jummah and Welcome Activities', 'Jummah prayer, welcome address and an introduction to camp rules.'],
  [26, 'Usrah and Formal Opening', 'Usrah sessions, spiritual development, the official opening ceremony and variety night.'],
  [27, 'Knowledge and Personal Development', 'Theme talks, individual class lectures, skill acquisition, house activities, sports, networking and evening entertainment.'],
  [28, 'Entrepreneurship and Empowerment', 'Theme talks, Annual Business Pitching Competition and Empowerment, skill acquisition, house activities and game night.'],
  [29, 'Learning and Growth', 'Theme talks, individual class lectures, skill acquisition, house activities, sports, networking and spiritual development.'],
  [30, 'Adventure and Exploration', 'Organised excursion, shared experiences, house activities and evening programmes.'],
  [31, 'Closing Ceremony and Departure', 'Closing activities, reflection and departure.'],
] as const;

export const editions = [
  { year: 2025, city: 'Abeokuta', state: 'Ogun State', description: 'Learning, competitions, empowerment activities and friendships formed along the way.' },
  { year: 2024, city: 'Ibadan', state: 'Oyo State', description: 'Shared experiences that brought participants together in faith and friendship.' },
  { year: 2023, city: 'Ilorin', state: 'Kwara State', description: 'A gathering centred on faith, community and personal development.' },
];

export interface GalleryPhoto {
  year: number;
  src: string;
  srcSet?: string;
  alt: string;
  width: number;
  height: number;
  caption?: string;
}
const ibadanPhotos = [
  ['0644', 900, 'Camp participants pose together outside the school with their certificates'],
  ['0628', 900, 'Camp participants hold up their certificates'],
  ['0647', 1600, 'Two attendees pose together outside the camp building'],
  ['0645', 900, 'A candid moment during the group photo outside the school'],
  ['0649', 1600, 'A participant holds a certificate outside the camp building'],
  ['0622', 1600, 'Attendees gather in the courtyard near a white minibus'],
  ['0615', 1600, 'Attendees chat beside the school courtyard'],
] as const;

export const galleryPhotos: GalleryPhoto[] = ibadanPhotos.map(([id, height, alt]) => {
  const path = `${import.meta.env.BASE_URL}gallery/ibadan-2024/${id}`;
  const src = `${path}-1200.webp`;
  return {
    year: 2024,
    src,
    srcSet: `${path}-480.webp 480w, ${src} 1200w`,
    alt,
    width: 1200,
    height,
    caption: 'IVC 2024 · Ibadan',
  };
});

export const reasons = [
  'Strengthen your relationship with Allah.',
  'Gain beneficial Islamic and contemporary knowledge.',
  'Develop practical and entrepreneurial skills.',
  'Meet inspiring people and build lasting friendships.',
  'Discover your talents through exciting competitions.',
  'Explore opportunities for business empowerment.',
  'Enjoy meaningful recreation and adventure.',
  'Begin the new year with renewed purpose.',
];

export const faq = [
  ['What is IVC?', `The Islamic Vacation Course is an annual gathering organised by ${event.organiserShort}, combining Islamic education, spiritual development, personal growth, practical empowerment, competitions, networking and recreation.`],
  ['When and where is IVC 2026 taking place?', `${event.shortName} takes place from ${event.dates} at ${venueAddress}.`],
  ['Who can attend IVC?', 'IVC welcomes children, young people and adults interested in strengthening their faith, gaining beneficial knowledge and joining a meaningful Islamic camp. Contact the organisers with eligibility or age-related enquiries.'],
  ['How much does registration cost?', `Registration costs ${formatNaira(event.categories[0].price)} for children in primary school and ${formatNaira(event.categories[1].price)} for adults.`],
  ['Can I participate in the Business Grant Competition?', 'The competition is open to camp participants, who can pitch their business ideas before a panel and compete for a grant.'],
  ['Does generating an “I Will Be There” flyer mean I have registered?', 'The flyer announces your intention to attend. Complete the official registration process to secure your registration.'],
  ['How can I register?', registrationUrl ? 'Follow the official registration link in the registration section and complete the registration and payment instructions.' : 'Contact the organisers for registration instructions while the official registration link is pending.'],
  ['What should I bring to the camp?', 'Prepare personal essentials, appropriate clothing, toiletries and learning materials. Contact the organisers for the official preparation guidelines.'],
  ['How can I contact the organisers?', `Email ${event.email} or connect with ${event.organiserShort} on Instagram.`],
];
