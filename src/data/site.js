// ─── Abby's Signature — site settings ────────────────────────────────────────
// TODO(Abby): replace with the salon's real WhatsApp number (country code first,
// no + or spaces). Every booking button on the site uses this one constant.
export const WHATSAPP_NUMBER = '2348000000000'

export const waLink = (message) =>
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`

export const DEFAULT_WA_MESSAGE = "Hi Abby's Signature! I'd like to book an appointment."

// ─── Service menu ────────────────────────────────────────────────────────────
// Draft benchmark Lagos rates — Abby to confirm before launch.
export const SERVICE_CATEGORIES = [
  {
    id: 'manicures',
    label: 'Manicures',
    services: [
      { name: 'Classic Manicure', duration: '45 min', price: 7000, blurb: 'Shape, cuticle care and a polished finish for healthy natural nails.' },
      { name: 'Gel Manicure', duration: '1 hr', price: 12000, blurb: 'Classic manicure finished with gel polish that lasts for weeks.' },
      { name: 'Signature Manicure', duration: '1 hr 15 min', price: 15000, blurb: 'Sugar scrub, hand massage and a hydrating mask on top of the classic.' },
      { name: 'Deluxe Manicure', duration: '1 hr 30 min', price: 20000, blurb: 'The full spa ritual — scrub, mask, hot towels and extended massage.' },
    ],
  },
  {
    id: 'pedicures',
    label: 'Pedicures',
    services: [
      { name: 'Classic Pedicure', duration: '1 hr', price: 12000, blurb: 'Soak, shaping, cuticle care and polish — feet refreshed and soft.' },
      { name: 'Gel Pedicure', duration: '1 hr 15 min', price: 18000, blurb: 'Classic pedicure with a long-lasting gel finish on the toes.' },
      { name: 'Signature Pedicure', duration: '1 hr 30 min', price: 22000, blurb: 'Scrub and extended leg and foot massage for deep relaxation.' },
      { name: 'Deluxe Jelly Pedicure', duration: '1 hr 45 min', price: 30000, blurb: 'A warm jelly soak that soothes tired feet, finished to perfection.' },
    ],
  },
  {
    id: 'enhancements',
    label: 'Enhancements',
    services: [
      { name: 'Acrylic Full Set — Short', duration: '1 hr 30 min', price: 20000, blurb: 'A neat, everyday-length acrylic set in your choice of colour.' },
      { name: 'Acrylic Full Set — Medium', duration: '1 hr 45 min', price: 25000, blurb: 'Medium-length acrylics, shaped and finished to your style.' },
      { name: 'Acrylic Full Set — Long', duration: '2 hrs', price: 35000, blurb: 'Statement-length acrylics with a flawless finish.' },
      { name: 'Acrylic Refill', duration: '1 hr', price: 12000, from: true, blurb: 'Refresh your existing set and keep it looking new.' },
      { name: 'Acrylic Overlay', duration: '1 hr 15 min', price: 15000, blurb: 'Acrylic strength over your natural nails, no added length.' },
      { name: 'Gel-X Extensions', duration: '1 hr 30 min', price: 25000, from: true, blurb: 'Soft gel extensions — the look of acrylics, kinder to your nails.' },
      { name: 'BIAB / Builder Gel', duration: '1 hr 15 min', price: 20000, from: true, blurb: 'Builder gel that strengthens natural nails as they grow.' },
      { name: 'Stick-On Nails', duration: '45 min', price: 12000, from: true, blurb: 'A polished set in under an hour, finished with gel polish.' },
      { name: 'Acrylic / Builder Gel Toes', duration: '1 hr', price: 25000, blurb: 'Strong, neat toenail enhancements that last.' },
    ],
  },
  {
    id: 'polish-art',
    label: 'Polish & Art',
    services: [
      { name: 'Gel Polish — Hands', duration: '30 min', price: 8000, blurb: 'High-shine gel colour on natural nails.' },
      { name: 'Gel Polish — Toes', duration: '30 min', price: 8000, blurb: 'Long-lasting gel colour for the toes.' },
      { name: 'Regular Polish Change', duration: '20 min', price: 3000, blurb: 'A quick colour refresh, hands or toes.' },
      { name: 'French Tips', duration: 'add-on', price: 5000, blurb: 'The forever classic, added to any set.' },
      { name: 'Nail Art', duration: 'per finger', price: 1500, from: true, blurb: 'Hand-painted designs, priced per finger.' },
      { name: 'Chrome / Cat-Eye', duration: 'per finger', price: 2000, blurb: 'Mirror chrome or magnetic cat-eye finish, per finger.' },
      { name: '3D Art / Crystals', duration: 'per set', price: 5000, from: true, blurb: '3D designs, crystals and gems for a full statement set.' },
    ],
  },
  {
    id: 'extras',
    label: 'Extras',
    services: [
      { name: 'Soak-Off / Removal', duration: '30 min', price: 5000, blurb: 'Gentle removal that protects your natural nails.' },
      { name: 'Nail Repair', duration: 'per nail', price: 2000, blurb: 'One broken nail, fixed and matched to your set.' },
      { name: 'Kids Mani + Pedi', duration: '45 min', price: 8000, blurb: 'Gentle nail care for under-12s.' },
    ],
  },
]

export const ALL_SERVICES = SERVICE_CATEGORIES.flatMap((c) => c.services)

export const formatPrice = (s) => `${s.from ? 'from ' : ''}₦${s.price.toLocaleString('en-NG')}`

// ─── Gallery ─────────────────────────────────────────────────────────────────
// Style-inspiration imagery for the draft — replace with Abby's own portfolio.
export const GALLERY = [
  { src: '/images/img-2.jpg', caption: 'Soft glam sets' },
  { src: '/images/img-3.jpg', caption: 'Blush tones' },
  { src: '/images/img-4.jpg', caption: 'Clean & classic' },
  { src: '/images/img-5.png', caption: 'Salon details' },
  { src: '/images/img-6.jpg', caption: 'French finish' },
  { src: '/images/img-7.png', caption: 'Natural pink' },
]

export const FAQS = [
  {
    q: 'How do I book an appointment?',
    a: 'Use the booking form on this page or tap any WhatsApp button — your booking opens in WhatsApp with the details already written. Just press send.',
  },
  {
    q: 'Where is the salon?',
    a: "Abby's Signature is in Lagos, Nigeria. Message us on WhatsApp for the exact address and directions.",
  },
  {
    q: 'How long does a full set take?',
    a: 'Most full sets take 1½ to 2 hours depending on length and design. Manicures take 45 minutes to 1½ hours, pedicures 1 to 1¾ hours. Each service shows its time on the menu.',
  },
  {
    q: 'Do you take group or bridal bookings?',
    a: 'Yes — birthdays, bridal parties and girls’ days out are welcome. Message us on WhatsApp with your group size and date and we will plan it with you.',
  },
  {
    q: 'Are the prices on the site final?',
    a: 'Prices marked “from” depend on length and design. Your final price is always confirmed with you before your appointment starts — no surprises.',
  },
]
