import { useState } from 'react'
import { ALL_SERVICES, waLink } from '../data/site.js'

export default function BookingForm({ selectedService, onServiceChange, status }) {
  const [form, setForm] = useState({ name: '', phone: '', date: '', time: '', notes: '' })
  const [error, setError] = useState('')
  const [copied, setCopied] = useState(false)

  const set = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }))

  const buildMessage = () => {
    const lines = [
      "Hi Abby's Signatures! I'd like to book an appointment.",
      '',
      `Name: ${form.name}`,
      `Service: ${selectedService || 'Not chosen yet'}`,
      form.date ? `Date: ${form.date}` : null,
      form.time ? `Time: ${form.time}` : null,
      form.phone ? `My phone: ${form.phone}` : null,
      form.notes ? `Notes: ${form.notes}` : null,
    ].filter(Boolean)
    return lines.join('\n')
  }

  const submit = (e) => {
    e.preventDefault()
    if (!form.name.trim() || !selectedService || !form.date || !form.time) {
      setError('Please add your name, pick a service, and choose a date and time.')
      return
    }
    setError('')
    window.open(waLink(buildMessage()), '_blank')
  }

  const copyDetails = async () => {
    if (!form.name.trim() || !selectedService || !form.date || !form.time) {
      setError('Please add your name, pick a service, and choose a date and time first.')
      return
    }
    setError('')
    try {
      await navigator.clipboard.writeText(buildMessage())
      setCopied(true)
      setTimeout(() => setCopied(false), 2500)
    } catch {
      setError('Copy did not work in this browser — the WhatsApp button will carry the same details.')
    }
  }

  return (
    <section className="section booking" id="book">
      <p className="eyebrow center">Reserve Your Chair</p>
      <h2 className="section-title">Book an Appointment</h2>
      <p className="section-sub">
        Fill this in and we will open WhatsApp with your booking ready to send.
      </p>
      <p className="section-sub">
        Please arrive on time: a 15 to 20 minute grace period applies to all appointments, and arrivals after that carry a ₦5,000 lateness fee.
      </p>

      <form className="booking-form" onSubmit={submit}>
        <label>
          Your name
          <input type="text" value={form.name} onChange={set('name')} placeholder="e.g. Adaeze O." required />
        </label>
        <label>
          Phone number
          <input type="tel" value={form.phone} onChange={set('phone')} placeholder="e.g. 0803 000 0000" />
        </label>
        <label>
          Service
          <select value={selectedService} onChange={(e) => onServiceChange(e.target.value)} required>
            <option value="">Choose a service…</option>
            {ALL_SERVICES.map((s) => (
              <option key={s.name} value={s.name}>{s.name}</option>
            ))}
          </select>
        </label>
        <div className="form-row">
          <label>
            Date
            <input type="date" value={form.date} onChange={set('date')} required />
          </label>
          <label>
            Time
            <input type="time" value={form.time} onChange={set('time')} required />
          </label>
        </div>
        <label>
          Anything we should know? (optional)
          <textarea value={form.notes} onChange={set('notes')} rows="3" placeholder="Design ideas, inspiration photos, allergies…" />
        </label>

        {status && <p className="form-status">{status}</p>}
        {error && <p className="form-error">{error}</p>}

        <div className="form-actions">
          <button type="submit" className="btn btn-gold">Send Booking on WhatsApp</button>
          <button type="button" className="btn btn-outline" onClick={copyDetails}>
            {copied ? 'Copied ✓' : 'Copy My Booking Details'}
          </button>
        </div>
      </form>
    </section>
  )
}
