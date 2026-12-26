import { brand, web3formsKey } from './siteConfig'

// ---------------------------------------------------------------------------
// Lead form delivery.
//
// With a Web3Forms access key (VITE_WEB3FORMS_KEY), the form posts straight
// to your inbox and the visitor stays on the page. Without one, it falls back
// to opening the visitor's email app, pre-filled, addressed to brand.email.
// The visitor can also send the same message on WhatsApp instead.
// ---------------------------------------------------------------------------

const EN = {
  errName: 'Enter your name.',
  errEmail: 'Enter your email.',
  errEmailInvalid: 'Enter a valid email address.',
  errBusiness: 'Pick your type of business.',
  errMessage: 'Tell us a little about your business.',
}

// channel: 'email' or 'whatsapp'. Email is only required to send by email.
// `t` holds the error messages in the page's language (src/i18n).
export function validateLead(fields, channel = 'email', t = EN) {
  const errors = {}
  if (!fields.name?.trim()) errors.name = t.errName
  if (!fields.email?.trim()) {
    if (channel === 'email') errors.email = t.errEmail
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email.trim())) {
    errors.email = t.errEmailInvalid
  }
  if (!fields.business) errors.business = t.errBusiness
  if (!fields.message?.trim()) errors.message = t.errMessage
  return errors
}

function summary(fields, packageLabel) {
  return [
    `Name: ${fields.name}`,
    `Email: ${fields.email || '-'}`,
    `Phone: ${fields.phone || '-'}`,
    `Business: ${fields.business}`,
    `Package: ${packageLabel || '-'}`,
    '',
    fields.message,
  ].join('\n')
}

// Opens a WhatsApp chat with the message typed in. Call it straight from the
// click (no await before it) so browsers don't block the new tab.
export function sendLeadOnWhatsApp(fields, { packageLabel } = {}) {
  const text = `Hi Eljo, I'd like a free call.

${summary(fields, packageLabel)}`
  window.open(`${brand.whatsapp}?text=${encodeURIComponent(text)}`, '_blank', 'noopener')
}

// Resolves to 'sent' (delivered), 'handed-off' (email app opened) or throws.
export async function submitLead(fields, { packageLabel } = {}) {
  const subject = `New call request from ${fields.name} (${fields.business})`

  if (!web3formsKey) {
    window.location.href = `mailto:${brand.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(summary(fields, packageLabel))}`
    return 'handed-off'
  }

  const response = await fetch('https://api.web3forms.com/submit', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
    body: JSON.stringify({
      access_key: web3formsKey,
      subject,
      from_name: 'Website contact form',
      replyto: fields.email,
      name: fields.name,
      email: fields.email,
      phone: fields.phone,
      business: fields.business,
      package: packageLabel,
      message: fields.message,
      botcheck: fields.botcheck,
    }),
  })
  const result = await response.json().catch(() => ({}))
  if (!response.ok || !result.success) throw new Error(result.message || 'The form could not be sent.')
  return 'sent'
}
