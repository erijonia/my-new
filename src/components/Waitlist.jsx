import { useState } from 'react'
import content from '../content.js'

const STORAGE_KEY = 'maeil-undong-waitlist'
const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function readWaitlist() {
  try {
    const stored = window.localStorage.getItem(STORAGE_KEY)

    if (stored === null) {
      return { emails: [], error: '' }
    }

    const parsed = JSON.parse(stored)
    if (!Array.isArray(parsed) || parsed.some((email) => typeof email !== 'string')) {
      throw new TypeError('Invalid waitlist data')
    }

    const emails = [
      ...new Set(
        parsed
          .map((email) => email.trim().toLowerCase())
          .filter((email) => EMAIL_PATTERN.test(email)),
      ),
    ]

    return { emails, error: '' }
  } catch {
    return { emails: [], error: content.waitlist.storageError }
  }
}

function Waitlist() {
  const [waitlist, setWaitlist] = useState(readWaitlist)
  const [email, setEmail] = useState('')
  const [message, setMessage] = useState(waitlist.error)
  const [messageType, setMessageType] = useState(waitlist.error ? 'error' : '')

  function handleSubmit(event) {
    event.preventDefault()
    const normalizedEmail = email.trim().toLowerCase()

    if (!EMAIL_PATTERN.test(normalizedEmail)) {
      setMessage(content.waitlist.error)
      setMessageType('error')
      return
    }

    const alreadyRegistered = waitlist.emails.includes(normalizedEmail)

    if (!alreadyRegistered) {
      const emails = [...waitlist.emails, normalizedEmail]

      try {
        window.localStorage.setItem(STORAGE_KEY, JSON.stringify(emails))
        setWaitlist({ emails, error: '' })
      } catch {
        setMessage(content.waitlist.storageError)
        setMessageType('error')
        return
      }
    }

    setEmail('')
    setMessage(content.waitlist.done)
    setMessageType('success')
  }

  return (
    <section className="waitlist-section" id="waitlist">
      <div className="waitlist-decoration" aria-hidden="true">✳</div>
      <div className="waitlist-copy">
        <p className="eyebrow"><span />{content.waitlist.eyebrow}</p>
        <h2>{content.waitlist.title}</h2>
        <p className="section-description">{content.waitlist.description}</p>
        <form className="waitlist-form" noValidate onSubmit={handleSubmit}>
          <label className="waitlist-label" htmlFor="waitlist-email">
            {content.waitlist.emailLabel}
          </label>
          <div className="waitlist-form-row">
            <input
              autoComplete="email"
              id="waitlist-email"
              inputMode="email"
              onChange={(event) => setEmail(event.target.value)}
              placeholder={content.waitlist.placeholder}
              type="email"
              value={email}
            />
            <button className="button button-light" type="submit">
              {content.waitlist.submit}
            </button>
          </div>
        </form>
        <p
          aria-live={messageType === 'error' ? 'assertive' : 'polite'}
          className={`waitlist-message${messageType ? ` is-${messageType}` : ''}`}
          id="waitlist-message"
          role={messageType === 'error' ? 'alert' : 'status'}
        >
          {message}
        </p>
        <p className="waitlist-count">
          {content.waitlist.count.replace('{count}', String(waitlist.emails.length))}
        </p>
      </div>
    </section>
  )
}

export default Waitlist
