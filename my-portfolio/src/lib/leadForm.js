import { brand, web3formsKey } from './siteConfig'

// ---------------------------------------------------------------------------
// Lead form delivery.
//
// With a Web3Forms access key (VITE_WEB3FORMS_KEY), the form posts straight
// to your inbox and the visitor stays on the page. Without one, it falls back
// to opening the visitor's email app, pre-filled, addressed to brand.email.
// ---------------------------------------------------------------------------

export function validateLead(fields) {
  const errors = {}
  if (!fields.name?.trim()) errors.name = 'Enter your name.'
  if (!fields.email?.trim()) {
    errors.email = 'Enter your email.'
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email.trim())) {
    errors.email = 'Enter a valid email address.'
  }
  if (!fields.business) errors.business = 'Pick your type of business.'
  if (!fields.message?.trim()) errors.message = 'Tell us a little about your business.'
  return errors
}

function summary(fields, packageLabel) {
  return [
    `Name: ${fields.name}`,
    `Email: ${fields.email}`,
    `Phone: ${fields.phone || '-'}`,
    `Business: ${fields.business}`,
    `Package: ${packageLabel || '-'}`,
    '',
    fields.message,
  ].join('\n')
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
