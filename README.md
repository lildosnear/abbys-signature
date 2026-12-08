# Abby's Signatures — Nail Salon Website

Website for **Abby's Signatures**, a nail salon in Lagos, Nigeria — built with **React + Vite**.

Blush & Gold design: script wordmark, full service menu with ₦ prices and durations, style gallery with lightbox, about section, group/bridal bookings, FAQ, and a booking form that hands off to WhatsApp (plus a floating WhatsApp button).

## Run it

```bash
npm install
npm run dev      # local development
npm run build    # production build into dist/
npm run preview  # preview the production build
```

## Structure

- `src/data/site.js` — all site content in one place: the WhatsApp number, the full service menu, gallery and FAQs. Edit content here.
- `src/components/` — Header, Hero, Services, Gallery, BookingForm, Sections (About, Groups, FAQ, Footer).
- `public/images/` — site photography.

## Draft status

This is a **draft** build:

- WhatsApp buttons use a placeholder number (`WHATSAPP_NUMBER` at the top of `src/data/site.js`) until Abby's real number is added.
- Menu prices are benchmark draft rates, to be confirmed by Abby.
- The gallery now shows Abby's own work photos (added 2026-12-08). Still to come from Abby: salon interior photos and her social media links.

Live preview: https://lildosnear.github.io/abbys-signature/
Status: live since 2026-12-08. Nav logo updated the same day.
