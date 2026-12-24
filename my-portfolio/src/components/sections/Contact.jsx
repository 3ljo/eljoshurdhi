import { useEffect, useId, useRef, useState } from 'react'
import { flushSync } from 'react-dom'
import { sendLeadOnWhatsApp, submitLead, validateLead } from '../../lib/leadForm'
import { brand, businessTypes, calendarUrl, packageOptions, socials } from '../../lib/siteConfig'
import { BrandIcon, Icon } from '../Icons'
import { studioSrcSet } from '../../lib/media'

function TextField({ label, error, multiline = false, hint, ...props }) {
  const id = useId()
  const Tag = multiline ? 'textarea' : 'input'
  const describedBy = [hint && `${id}-hint`, error && `${id}-error`].filter(Boolean).join(' ') || undefined
  return (
    <div>
      <label htmlFor={id} className="field-label">
        {label}
      </label>
      {hint && (
        <p id={`${id}-hint`} className="field-hint">
          {hint}
        </p>
      )}
      <Tag id={id} className="field" aria-invalid={error ? 'true' : undefined} aria-describedby={describedBy} {...props} />
      {error && (
        <p id={`${id}-error`} className="field-error">
          {error}
        </p>
      )}
    </div>
  )
}

function ChoiceField({ legend, name, options, value, onChange, error }) {
  const id = useId()
  return (
    <fieldset className="choice-field" aria-invalid={error ? 'true' : undefined} aria-describedby={error ? `${id}-error` : undefined}>
      <legend className="field-label">{legend}</legend>
      <div className="choices">
        {options.map(option => (
          <label key={option.value} className="choice">
            <input type="radio" name={name} value={option.value} checked={value === option.value} onChange={onChange} />
            <span>{option.label}</span>
          </label>
        ))}
      </div>
      {error && (
        <p id={`${id}-error`} className="field-error">
          {error}
        </p>
      )}
    </fieldset>
  )
}

const empty = { name: '', email: '', phone: '', business: '', package: '', message: '', botcheck: false }

function ContactForm() {
  const formRef = useRef(null)
  const [status, setStatus] = useState('idle') // idle | sending | sent | error
  const [errors, setErrors] = useState({})
  const [fields, setFields] = useState(empty)

  // A package card's button picks that package here.
  useEffect(() => {
    const onChoose = e => setFields(prev => ({ ...prev, package: e.detail }))
    window.addEventListener('choose-package', onChoose)
    return () => window.removeEventListener('choose-package', onChoose)
  }, [])

  const update = key => e => {
    const value = e.target.type === 'checkbox' ? e.target.checked : e.target.value
    setFields(prev => ({ ...prev, [key]: value }))
    setErrors(prev => (prev[key] ? { ...prev, [key]: undefined } : prev))
  }

  const handleSubmit = async e => {
    e.preventDefault()
    // Which button sent it: Enter in a field counts as the first one, email.
    const channel = e.nativeEvent?.submitter?.value === 'whatsapp' ? 'whatsapp' : 'email'
    const validationErrors = validateLead(fields, channel)
    flushSync(() => setErrors(validationErrors))
    const firstInvalid = Object.keys(fields).find(key => validationErrors[key])
    if (firstInvalid) {
      formRef.current?.querySelector(`[name="${firstInvalid}"]`)?.focus()
      return
    }
    const packageLabel = packageOptions.find(o => o.value === fields.package)?.label
    if (channel === 'whatsapp') {
      sendLeadOnWhatsApp(fields, { packageLabel })
      setStatus('idle')
      return
    }
    setStatus('sending')
    try {
      const result = await submitLead(fields, { packageLabel })
      // Handing off to the email app needs no message on the page.
      setStatus(result === 'handed-off' ? 'idle' : result)
      if (result === 'sent') setFields(empty)
    } catch {
      setStatus('error')
    }
  }

  if (status === 'sent') {
    return (
      <div className="reply__form" role="status">
        <h3 className="display d-md">Thanks. Your message is in.</h3>
        <p style={{ marginTop: '0.75rem', fontWeight: 700 }}>
          We’ll reply by email to set up your free call. Anything urgent?{' '}
          <a href={`mailto:${brand.email}`}>Email me</a> or{' '}
          <a href={brand.whatsapp} target="_blank" rel="noopener noreferrer">
            message me on WhatsApp
          </a>
          .
        </p>
      </div>
    )
  }

  return (
    <form ref={formRef} onSubmit={handleSubmit} noValidate className="reply__form" aria-labelledby="form-title">
      <h3 id="form-title" className="display d-md">
        Send a message
      </h3>
      <p style={{ marginTop: '0.5rem', fontWeight: 700, maxWidth: '48ch' }}>Takes a minute. Send it by email or WhatsApp and we’ll set up your free call.</p>
      <div className="form-grid">
        <div className="form-row">
          <TextField label="Name" name="name" autoComplete="name" value={fields.name} onChange={update('name')} error={errors.name} />
          <TextField
            label="Email"
            name="email"
            type="email"
            autoComplete="email"
            autoCapitalize="none"
            spellCheck={false}
            value={fields.email}
            onChange={update('email')}
            error={errors.email}
          />
        </div>
        <TextField label="Phone (optional)" name="phone" type="tel" autoComplete="tel" value={fields.phone} onChange={update('phone')} />
        <ChoiceField
          legend="Your business"
          name="business"
          options={businessTypes.map(t => ({ value: t, label: t }))}
          value={fields.business}
          onChange={update('business')}
          error={errors.business}
        />
        <ChoiceField legend="Package (optional)" name="package" options={packageOptions} value={fields.package} onChange={update('package')} />
        <TextField
          label="What do you want more of?"
          name="message"
          multiline
          rows={4}
          placeholder="For example: more bookings on weekdays, more online sales, a site for our launch."
          value={fields.message}
          onChange={update('message')}
          error={errors.message}
        />
        {/* Spam trap: people never see or tick this. */}
        <input type="checkbox" name="botcheck" className="sr-only" tabIndex={-1} aria-hidden="true" checked={fields.botcheck} onChange={update('botcheck')} />
      </div>

      <div className="send-choice">
        <button type="submit" name="channel" value="email" className="btn btn-lg" disabled={status === 'sending'}>
          <Icon name="mail" />
          {status === 'sending' ? 'Sending…' : 'Send by email'}
        </button>
        <button type="submit" name="channel" value="whatsapp" className="btn btn-lg btn-whatsapp" disabled={status === 'sending'}>
          <BrandIcon name="whatsapp" />
          Send on WhatsApp
        </button>
      </div>
      <p className="form-status" aria-live="polite">
        {status === 'error' && (
          <>
            Sorry, that didn’t go through. Please <a href={`mailto:${brand.email}`}>email me</a> or{' '}
            <a href={brand.whatsapp} target="_blank" rel="noopener noreferrer">
              message us on WhatsApp
            </a>
            . Your details are still here.
          </>
        )}
      </p>
    </form>
  )
}

export default function Contact() {
  return (
    <section id="contact" className="reply" aria-labelledby="contact-title">
      <div className="reply__side on-ink">
        <img
          className="reply__photo"
          src="/media/studio/phone-960.webp"
          srcSet={studioSrcSet('phone')}
          sizes="(min-width: 1024px) 40vw, 100vw"
          alt="Eljo holding up a phone with a START message on Instagram"
          width="1520"
          height="2688"
          loading="lazy"
          decoding="async"
        />
        <div className="reply__copy">
          <p className="eyebrow">Contact</p>
          <h2 id="contact-title" className="display d-xl">
            Book a free 15-min call
          </h2>
          <p className="lead">Tell us about your business. We’ll tell you honestly what would bring you more customers. No pressure, no obligation.</p>
          {calendarUrl && (
            <a href={calendarUrl} target="_blank" rel="noopener noreferrer" className="btn btn-light btn-lg" style={{ alignSelf: 'start' }}>
              Pick a time
              <span className="sr-only"> (opens in a new tab)</span>
              <Icon name="arrowUpRight" className="btn-arrow" />
            </a>
          )}
          <div>
            <p className="label">Or reach me directly</p>
            <ul className="contact-icons">
              <li>
                <a href={`mailto:${brand.email}`} aria-label="Email" title="Email">
                  <Icon name="mail" />
                </a>
              </li>
              <li>
                <a href={brand.whatsapp} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp (opens in a new tab)" title="WhatsApp">
                  <BrandIcon name="whatsapp" />
                </a>
              </li>
              {socials.instagram && (
                <li>
                  <a href={socials.instagram} target="_blank" rel="noopener noreferrer" aria-label="Instagram (opens in a new tab)" title="Instagram">
                    <BrandIcon name="instagram" />
                  </a>
                </li>
              )}
            </ul>
          </div>
        </div>
      </div>
      <div className="reply__card">
        <ContactForm />
      </div>
    </section>
  )
}
