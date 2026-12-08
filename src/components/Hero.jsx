import { useRef, useState } from 'react'
import { waLink, DEFAULT_WA_MESSAGE, asset, HERO_VIDEOS } from '../data/site.js'

const PILLARS = [
  { title: 'Hygiene First', text: 'Tools sterilised to medical grade, single use files only. Clean is non-negotiable.' },
  { title: 'Premium Products', text: 'Quality gels and polishes chosen to protect your natural nails.' },
  { title: 'Skilled Artists', text: 'Precise shaping, clean cuticle work and art finished by hand.' },
  { title: 'A Moment for You', text: 'A calm, beautiful space to relax while we take care of the details.' },
]

export default function Hero() {
  const photoRef = useRef(null)
  const [current, setCurrent] = useState(0)
  const [autoplay] = useState(
    () =>
      typeof window === 'undefined' ||
      !window.matchMedia('(prefers-reduced-motion: reduce)').matches
  )
  const video = HERO_VIDEOS[current]

  const next = () => setCurrent((c) => (c + 1) % HERO_VIDEOS.length)

  const tilt = (e) => {
    const el = photoRef.current
    if (!el) return
    const r = el.getBoundingClientRect()
    const px = (e.clientX - r.left) / r.width - 0.5
    const py = (e.clientY - r.top) / r.height - 0.5
    el.style.transform = `perspective(1100px) rotateY(${px * 10}deg) rotateX(${-py * 10}deg)`
  }
  const untilt = () => {
    if (photoRef.current) photoRef.current.style.transform = ''
  }

  return (
    <>
      <section className="hero" id="top">
        <div className="hero-copy">
          <p className="eyebrow">Nail Salon · Lagos</p>
          <h1>
            A signature is personal. <em>So are your nails.</em>
          </h1>
          <p className="hero-sub">
            Manicures, pedicures, acrylics, gel and nail art finished by hand. Done with care,
            in a space made for you to unwind.
          </p>
          <div className="hero-actions">
            <a className="btn btn-gold" href="#book">Book an Appointment</a>
            <a className="btn btn-outline" href={waLink(DEFAULT_WA_MESSAGE)} target="_blank" rel="noreferrer">
              Book on WhatsApp
            </a>
          </div>
        </div>
        <div className="hero-photo" ref={photoRef} onMouseMove={tilt} onMouseLeave={untilt}>
          <video
            key={video.src}
            className="hero-video"
            src={asset(video.src)}
            poster={asset(video.poster)}
            autoPlay={autoplay}
            controls={!autoplay}
            muted
            playsInline
            preload="auto"
            onEnded={next}
            aria-label="Recent nail sets by Abby's Signatures"
          />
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
