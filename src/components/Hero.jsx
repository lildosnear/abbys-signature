import { waLink, DEFAULT_WA_MESSAGE } from '../data/site.js'

const PILLARS = [
  { title: 'Hygiene First', text: 'Tools sterilised to medical grade, single-use files — clean is non-negotiable.' },
  { title: 'Premium Products', text: 'Quality gels and polishes chosen to protect your natural nails.' },
  { title: 'Skilled Artists', text: 'Precise shaping, clean cuticle work and art finished by hand.' },
  { title: 'A Moment for You', text: 'A calm, beautiful space to relax while we take care of the details.' },
]

export default function Hero() {
  return (
    <>
      <section className="hero" id="top">
        <div className="hero-copy">
          <p className="eyebrow">Nail Salon · Lagos</p>
          <h1>
            A signature is personal. <em>So are your nails.</em>
          </h1>
          <p className="hero-sub">
            Manicures, pedicures, acrylics, gel and hand-finished nail art — done with care,
            in a space made for you to unwind.
          </p>
          <div className="hero-actions">
            <a className="btn btn-gold" href="#book">Book an Appointment</a>
            <a className="btn btn-outline" href={waLink(DEFAULT_WA_MESSAGE)} target="_blank" rel="noreferrer">
              Book on WhatsApp
            </a>
          </div>
        </div>
        <div className="hero-photo">
          <img src="/images/img-1.png" alt="Fresh blush manicure at Abby's Signatures" />
        </div>
      </section>
      <section className="pillars">
        {PILLARS.map((p) => (
          <div className="pillar" key={p.title}>
            <h3>{p.title}</h3>
            <p>{p.text}</p>
          </div>
        ))}
      </section>
    </>
  )
}
