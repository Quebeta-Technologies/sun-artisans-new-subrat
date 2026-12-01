import { useState } from 'react'
import { waLink } from '../data/content'
import { WhatsAppIcon } from './Icons'

// Sends the enquiry as a pre-filled WhatsApp message to the store's number.
// The visitor only has to tap "Send" in WhatsApp (app on phones, WhatsApp Web on desktop).
export default function EnquiryForm({ fields, intro, submitLabel, dark = false }) {
  const [values, setValues] = useState({})
  const [sentUrl, setSentUrl] = useState(null)

  const submit = (e) => {
    e.preventDefault()
    // Leave out optional fields the visitor skipped, so the message stays clean
    const lines = fields
      .filter((f) => values[f.name]?.trim())
      .map((f) => `*${f.label}:* ${values[f.name].trim()}`)
    const url = waLink(`${intro}\n\n${lines.join('\n')}`)
    setSentUrl(url)
    window.open(url, '_blank', 'noopener')
  }

  if (sentUrl) {
    return (
      <div className={`rounded-md p-6 ${dark ? 'bg-white/5' : 'bg-chandan'}`} role="status">
        <p className="font-display text-2xl">Almost done: tap Send in WhatsApp</p>
        <p className={`mt-2 ${dark ? 'text-chandan/75' : 'text-ink-soft'}`}>
          We've opened WhatsApp with your details filled in. Press <strong>Send</strong> there and our team will reply
          shortly, usually within store hours. If WhatsApp didn't open, use the button below.
        </p>
        <div className="mt-5 flex flex-wrap gap-3">
          <a href={sentUrl} target="_blank" rel="noopener" className="btn bg-[#25D366] text-[#0B2A17] hover:bg-[#1EBE5D]">
            <WhatsAppIcon className="h-5 w-5" /> Open WhatsApp
          </a>
          <button
            type="button"
            onClick={() => { setValues({}); setSentUrl(null) }}
            className={dark ? 'btn-ghost-dark' : 'btn-ghost'}
          >
            Send another enquiry
          </button>
        </div>
      </div>
    )
  }

  return (
    <form onSubmit={submit} className="grid gap-4 sm:grid-cols-2">
      {fields.map((f) => (
        <label key={f.name} className={`block ${f.wide ? 'sm:col-span-2' : ''}`}>
          <span className={`mb-1.5 block text-sm font-medium ${dark ? 'text-chandan/80' : 'text-ink-soft'}`}>
            {f.label}{f.required && <span aria-hidden="true"> *</span>}
          </span>
          {f.type === 'textarea' ? (
            <textarea
              name={f.name}
              rows={2}
              required={f.required}
              className="field resize-y"
              value={values[f.name] || ''}
              onChange={(e) => setValues({ ...values, [f.name]: e.target.value })}
            />
          ) : (
            <input
              name={f.name}
              type={f.type || 'text'}
              required={f.required}
              autoComplete={f.autoComplete}
              inputMode={f.type === 'tel' ? 'tel' : undefined}
              pattern={f.type === 'tel' ? '[0-9+\\s-]{10,15}' : undefined}
              title={f.type === 'tel' ? 'Enter a 10-digit mobile number' : undefined}
              className="field"
              value={values[f.name] || ''}
              onChange={(e) => setValues({ ...values, [f.name]: e.target.value })}
            />
          )}
        </label>
      ))}
      <div className="sm:col-span-2">
        <button type="submit" className="btn bg-[#25D366] text-[#0B2A17] hover:bg-[#1EBE5D]">
          <WhatsAppIcon className="h-5 w-5" /> {submitLabel}
        </button>
        <p className={`mt-3 text-xs ${dark ? 'text-chandan/60' : 'text-ink-soft'}`}>
          This opens WhatsApp with your details filled in. By sending, you agree to our{' '}
          <a href="/privacy-policy" className="underline underline-offset-2 hover:text-brass">Privacy Policy</a>.
        </p>
      </div>
    </form>
  )
}
