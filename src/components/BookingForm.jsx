import { useRef, useState } from 'react'
import { ALL_SERVICES, waLink } from '../data/site.js'

const MAX_FILES = 3

export default function BookingForm({ selectedService, onServiceChange, status }) {
  const [form, setForm] = useState({ name: '', phone: '', date: '', time: '', notes: '' })
  const [error, setError] = useState('')
  const [copied, setCopied] = useState(false)
  const [files, setFiles] = useState([])
  const [dragging, setDragging] = useState(false)
  const fileInputRef = useRef(null)

  const set = (key) => (e) => setForm((f) => ({ ...f, [key]: e.target.value }))

  const now = new Date()
  const today = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(
    now.getDate()
  ).padStart(2, '0')}`

  const addFiles = (fileList) => {
    const picked = Array.from(fileList || []).filter(
      (f) => f.type.startsWith('image/') || f.type.startsWith('video/')
    )
    if (!picked.length) return
    setFiles((prev) => {
      const room = MAX_FILES - prev.length
      const next = picked.slice(0, room).map((f) => ({
        url: URL.createObjectURL(f),
        name: f.name,
        kind: f.type.startsWith('video/') ? 'video' : 'photo',
      }))
      return [...prev, ...next]
    })
  }

  const removeFile = (url) => {
    URL.revokeObjectURL(url)
    setFiles((prev) => prev.filter((f) => f.url !== url))
  }

  const buildMessage = () => {
    const refLine = files.length
      ? `Reference: I have ${files.length} ${files.length === 1 ? 'file' : 'files'} (${files
          .map((f) => f.kind)
          .join(', ')}) of the set I want. I will send ${
          files.length === 1 ? 'it' : 'them'
        } in this chat.`
      : null
    const lines = [
      "Hi Abby's Signatures! I'd like to book an appointment.",
      '',
      `Name: ${form.name}`,
      `Service: ${selectedService || 'Not chosen yet'}`,
      form.date ? `Date: ${form.date}` : null,
      form.time ? `Time: ${form.time}` : null,
      form.phone ? `My phone: ${form.phone}` : null,
      form.notes ? `Notes: ${form.notes}` : null,
      refLine,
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
      setError('Copy did not work in this browser. The WhatsApp button will carry the same details.')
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
          <input type="text" value={form.name} onChange={set('name')} placeholder="e.g. Adaeze O." autoComplete="name" required />
        </label>
        <label>
          Phone number
          <input type="tel" value={form.phone} onChange={set('phone')} placeholder="e.g. 0803 000 0000" autoComplete="tel" inputMode="tel" />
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
            <input type="date" value={form.date} onChange={set('date')} min={today} required />
          </label>
          <label>
            Time
            <input type="time" value={form.time} onChange={set('time')} required />
          </label>
        </div>

        <div className="inspo-block">
          <p className="inspo-title">Show us the set you want</p>
          <p className="inspo-sub">
            Have a photo or video of the nails you are dreaming of? Add it here so Abby can see
            your style before you arrive.
          </p>

          <div
            className={dragging ? 'dropzone dragging' : 'dropzone'}
            role="button"
            tabIndex={0}
            onClick={() => fileInputRef.current?.click()}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') fileInputRef.current?.click()
            }}
            onDragOver={(e) => {
              e.preventDefault()
              setDragging(true)
            }}
            onDragLeave={() => setDragging(false)}
            onDrop={(e) => {
              e.preventDefault()
              setDragging(false)
              addFiles(e.dataTransfer.files)
            }}
          >
            <svg viewBox="0 0 24 24" width="30" height="30" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true">
              <path d="M12 16V4m0 0l-4 4m4-4l4 4" strokeLinecap="round" strokeLinejoin="round" />
              <path d="M4 16v3a1 1 0 001 1h14a1 1 0 001-1v-3" strokeLinecap="round" />
              <circle cx="18.5" cy="8" r="0.5" fill="currentColor" />
            </svg>
            <span className="dropzone-main">
              {files.length >= MAX_FILES ? 'You have added the maximum' : 'Tap to add a photo or video'}
            </span>
            <span className="dropzone-hint">Up to {MAX_FILES} files. Photos and videos from your phone or computer.</span>
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*,video/*"
              multiple
              hidden
              onChange={(e) => {
                addFiles(e.target.files)
                e.target.value = ''
              }}
            />
          </div>

          {files.length > 0 && (
            <div className="inspo-previews">
              {files.map((f) => (
                <div className="inspo-thumb" key={f.url}>
                  {f.kind === 'video' ? (
                    <video src={f.url} muted playsInline preload="metadata" />
                  ) : (
                    <img src={f.url} alt={f.name} />
                  )}
                  {f.kind === 'video' && <i className="play-badge small">▶</i>}
                  <button
                    type="button"
                    className="inspo-remove"
                    onClick={() => removeFile(f.url)}
                    aria-label={`Remove ${f.name}`}
                  >
                    ✕
                  </button>
                </div>
              ))}
            </div>
          )}

          <p className="inspo-note">
            Your booking opens in WhatsApp. Send your {files.length === 1 ? 'file' : 'files'} there
            as well and Abby will match {files.length === 1 ? 'it' : 'them'} to your booking.
          </p>

          <label>
            Anything we should know? (optional)
            <textarea
              value={form.notes}
              onChange={set('notes')}
              rows="3"
              placeholder="Colours you love, the occasion, allergies, anything at all"
            />
          </label>
        </div>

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
