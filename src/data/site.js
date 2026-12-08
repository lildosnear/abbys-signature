// ─── Abby's Signatures — site settings ────────────────────────────────────────
// The salon's real WhatsApp number (country code first, no + or spaces).
// Every booking button on the site uses this one constant.
export const WHATSAPP_NUMBER = '2349038784210'

export const SALON_ADDRESS = '37, Oluwaga Bustop, Ayobo, Lagos State, Nigeria'

export const waLink = (message) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`

// Public-folder asset path that respects the site base (/abbys-signature/ on
// GitHub Pages, / in local dev).
export const asset = (path) => `${import.meta.env.BASE_URL}${path}`

export const DEFAULT_WA_MESSAGE = "Hi Abby's Signatures! I'd like to book an appointment."

// ─── Social links ────────────────────────────────────────────────────────────
// TODO(Abby): paste the real profile links here when Desmond sends them.
// Until then the footer icons for these three are placeholders (they render
// but do not navigate). WhatsApp needs no entry — it uses WHATSAPP_NUMBER.
export const SOCIAL_LINKS = {
  tiktok: 'https://www.tiktok.com/@abbysignatures21',
  instagram: 'https://www.instagram.com/abbyssignatures01',
  facebook: '',
}

// ─── Service menu ────────────────────────────────────────────────────────────
// Abby's real menu and prices, supplied 2026-12-07.
export const SERVICE_CATEGORIES = [
  {
    id: 'booking',
    label: 'Booking Service',
    services: [
      { name: 'Appointment Booking', duration: '15 min', price: 5000, blurb: 'A booking fee required to secure an appointment. Kindly send your booking details to our WhatsApp after making payment.' },
    ],
  },
  {
    id: 'nail-services',
    label: 'Nail Services',
    services: [
      { name: 'Minimal Set', duration: '1 hr 30 min', price: 20000, blurb: 'A simple, neat and classy acrylic set for clients who love clean and minimal nail designs.' },
      { name: 'Luxury Acrylic Set', duration: '1 hr 45 min', price: 30000, blurb: 'An elevated acrylic set featuring detailed designs, nail art, charms, rhinestones and creative finishes.' },
      { name: 'Signature Acrylic Set', duration: '2 hrs 15 min', price: 30000, from: true, blurb: 'Our premium statement set featuring intricate artwork, customised designs, chrome, 3D art and luxury finishes. Priced ₦30,000 to ₦35,000 depending on the design.' },
    ],
  },
  {
    id: 'toe-services',
    label: 'Toe Services',
    services: [
      { name: 'Stick On Toes', duration: '30 min', price: 5000, blurb: 'Custom fitted artificial tips applied to natural toenails for a neat and stylish finish.' },
      { name: 'Acrylic Toes (Plain)', duration: '45 min', price: 10000, blurb: 'Acrylic toenail extensions finished with a clean, simple colour.' },
      { name: 'Acrylic Toes (Design)', duration: '1 hr', price: 15000, blurb: 'Beautiful acrylic toenail extensions with customised designs.' },
      { name: 'Gel on Toes', duration: '30 min', price: 3000, blurb: 'Gel polish application on natural toenails for a smooth, glossy finish.' },
    ],
  },
  {
    id: 'pedicures',
    label: 'Pedicure Services',
    services: [
      { name: 'Classic Pedicure', duration: '45 min', price: 10000, blurb: 'A relaxing foot care treatment that includes nail trimming, shaping, cuticle care, exfoliation and moisturising.' },
      { name: 'Jelly Pedicure', duration: '1 hr 15 min', price: 12000, blurb: 'A relaxing jelly foot soak with exfoliation, nail and cuticle care, leaving the feet soft and refreshed.' },
    ],
  },
  {
    id: 'add-ons',
    label: 'Add On Services',
    services: [
      { name: 'Extra Add Ons', duration: '20 min', price: 5000, blurb: 'Additional nail art, charms, rhinestones, chrome, 3D designs and other custom details.' },
      { name: 'Soak Off', duration: '35 min', price: 5000, blurb: 'Gentle removal of an existing set.' },
    ],
  },
]

export const ALL_SERVICES = SERVICE_CATEGORIES.flatMap((c) => c.services)

export const formatPrice = (s) => `${s.from ? 'from ' : ''}₦${s.price.toLocaleString('en-NG')}`

// ─── Gallery ─────────────────────────────────────────────────────────────────
// Abby's real work. Videos sit at the top of the gallery and also rotate
// through the hero. Add more entries here as new photos and videos arrive.
export const HERO_VIDEOS = [
  { src: 'videos/set-flame.mp4', poster: 'images/poster-flame.jpg' },
  { src: 'videos/set-polka.mp4', poster: 'images/poster-polka.jpg' },
  { src: 'videos/set-pearl.mp4', poster: 'images/poster-pearl.jpg' },
]

export const GALLERY = [
  { type: 'video', src: 'videos/set-flame.mp4', poster: 'images/poster-flame.jpg', caption: 'Flame Art Stiletto Set' },
  { type: 'video', src: 'videos/set-polka.mp4', poster: 'images/poster-polka.jpg', caption: 'Lemon Polka Dot French Set' },
  { type: 'video', src: 'videos/set-pearl.mp4', poster: 'images/poster-pearl.jpg', caption: 'Pearl and Gold French Set' },
  { type: 'image', src: 'images/work-1.jpg', caption: 'Cherry Pop Stiletto Set' },
  { type: 'image', src: 'images/work-2.jpg', caption: 'Classic Pink French Set' },
  { type: 'image', src: 'images/work-3.jpg', caption: 'Pink Chrome Set' },
  { type: 'image', src: 'images/work-4.jpg', caption: 'Bloom & Zebra Art Set' },
  { type: 'image', src: 'images/work-5.jpg', caption: 'Lemon Polka Dot French Set' },
  { type: 'image', src: 'images/work-6.jpg', caption: 'French Pedicure' },
]

export const FAQS = [
  {
    q: 'How do I book an appointment?',
    a: 'Use the booking form on this page or tap any WhatsApp button. Your booking opens in WhatsApp with the details already written. Just press send.',
  },
  {
    q: 'Where is the salon?',
    a: "You'll find us at 37, Oluwaga Bustop, Ayobo, Lagos State, Nigeria. Message us on WhatsApp if you need directions.",
  },
  {
    q: 'Is there a booking fee?',
    a: 'Yes. Appointments are secured with a ₦5,000 booking fee. After making payment, kindly send your booking details to our WhatsApp so we can confirm your slot.',
  },
  {
    q: 'What happens if I arrive late?',
    a: 'A 15 to 20 minute grace period is allowed for all appointments. Clients arriving after the grace period will incur an additional ₦5,000 lateness fee. Please endeavour to arrive on time to avoid extra charges and disruptions to other bookings. Thank you for choosing Abby’s Signatures.',
  },
  {
    q: 'How long does a full set take?',
    a: 'A Minimal Set takes 1 hour 30 minutes, a Luxury Acrylic Set 1 hour 45 minutes, and a Signature Acrylic Set 2 hours 15 minutes. Each service shows its time on the menu.',
  },
  {
    q: 'Do you take group or bridal bookings?',
    a: 'Yes. Birthdays, bridal parties and girls’ days out are welcome. Message us on WhatsApp with your group size and date and we will plan it with you.',
  },
  {
    q: 'Are the prices on the site final?',
    a: 'Prices marked “from” depend on length and design. Your final price is always confirmed with you before your appointment starts. No surprises.',
  },
]
