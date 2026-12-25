import { useRef, useState } from 'react'
import emailjs from '@emailjs/browser'
import {
  Check,
  CheckCircle2,
  Copy,
  ExternalLink,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Send,
} from 'lucide-react'
import { PROFILE } from '../data/portfolioData'
import { GlassSurface } from '../glass'
import { Reveal } from './Reveal'

const TOPICS = ['Java Backend Role', 'Full-Stack Role', 'Project Collaboration', 'Say Hello']

export default function Contact() {
  const formRef = useRef(null)
  const isSubmittingRef = useRef(false)

  const [selectedTopic, setSelectedTopic] = useState(TOPICS[0])
  const [formData, setFormData] = useState({ name: '', email: '', message: '' })
  const [sentDetails, setSentDetails] = useState({ name: '', email: '', topic: '' })
  const [status, setStatus] = useState('idle') // 'idle' | 'sending' | 'draft' | 'sent'
  const [error, setError] = useState('')
  const [copied, setCopied] = useState(false)

  const emailjsServiceId = import.meta.env.VITE_EMAILJS_SERVICE_ID?.trim()
  const emailjsTemplateId = import.meta.env.VITE_EMAILJS_TEMPLATE_ID?.trim()
  const emailjsPublicKey = import.meta.env.VITE_EMAILJS_PUBLIC_KEY?.trim()
  const hasEmailJsConfig = Boolean(emailjsServiceId && emailjsTemplateId && emailjsPublicKey)
  const endpoint = import.meta.env.VITE_CONTACT_ENDPOINT?.trim()
  const hasDirectDelivery = hasEmailJsConfig || Boolean(endpoint)

  const buildMailtoHref = () => {
    const subject = `[${selectedTopic}] Inquiry from ${formData.name.trim() || 'Portfolio Visitor'}`
    const body = `${formData.message.trim()}\n\n--\nReply to: ${formData.email.trim()}`
    return `mailto:${PROFILE.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
  }

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      window.location.href = `mailto:${PROFILE.email}`
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (isSubmittingRef.current || status === 'sending') {
      return
    }

    const trimmedName = formData.name.trim()
    const trimmedEmail = formData.email.trim()
    const trimmedMessage = formData.message.trim()

    if (!trimmedName || !trimmedEmail || !trimmedMessage) {
      setError('Please fill out your name, email, and message.')
      return
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setError('Please enter a valid email address.')
      return
    }
    setError('')

    if (hasEmailJsConfig && formRef.current) {
      isSubmittingRef.current = true
      setStatus('sending')
      try {
        await emailjs.sendForm(
          emailjsServiceId,
          emailjsTemplateId,
          formRef.current,
          { publicKey: emailjsPublicKey }
        )
        setSentDetails({ name: trimmedName, email: trimmedEmail, topic: selectedTopic })
        setFormData({ name: '', email: '', message: '' })
        formRef.current?.reset()
        setStatus('sent')
      } catch (err) {
        setStatus('idle')
        const reason = err?.text || err?.message
        setError(
          reason
            ? `Failed to send message (${reason}). Please try again or email directly.`
            : 'Failed to send message. Please try again or email directly.'
        )
      } finally {
        isSubmittingRef.current = false
      }
      return
    }

    if (endpoint) {
      isSubmittingRef.current = true
      setStatus('sending')
      try {
        const res = await fetch(endpoint, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({
            name: trimmedName,
            email: trimmedEmail,
            subject: selectedTopic,
            message: trimmedMessage,
          }),
        })
        if (!res.ok) throw new Error('Request failed')
        setSentDetails({ name: trimmedName, email: trimmedEmail, topic: selectedTopic })
        setFormData({ name: '', email: '', message: '' })
        setStatus('sent')
      } catch {
        setStatus('idle')
        setError('Could not reach the message service. Please email directly below.')
      } finally {
        isSubmittingRef.current = false
      }
      return
    }

    // No EmailJS keys or backend endpoint configured: open a prefilled draft cleanly
    window.location.href = buildMailtoHref()
    setStatus('draft')
  }

  const resetForm = () => {
    setFormData({ name: '', email: '', message: '' })
    setSentDetails({ name: '', email: '', topic: '' })
    setStatus('idle')
    setError('')
  }

  return (
    <section id="contact" className="relative py-16 sm:py-24 px-4 sm:px-6 overflow-x-clip">
      <div className="mx-auto max-w-6xl">
        <GlassSurface material="smoked" borderBeam className="relative rounded-3xl p-5 sm:p-10 lg:p-12">
          <div className="relative grid lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            <Reveal direction="left" className="lg:col-span-5 min-w-0 space-y-5">
              <div>
                <span className="inline-block font-mono text-xs uppercase tracking-[0.2em] text-t-ice font-semibold mb-3">
                  05 · Contact
                </span>
                <h2 className="font-display text-3xl sm:text-4xl font-bold text-t-primary tracking-tight">
                  Let&apos;s work{' '}
                  <span className="text-glass-gradient">together.</span>
                </h2>
              </div>

              <p className="text-t-secondary leading-relaxed text-sm sm:text-base">
                Open to Java Backend Developer and Software Engineer opportunities. Reach out via email,
                phone, or LinkedIn anytime.
              </p>

              <div className="space-y-3 pt-1">
                <div className="flex flex-wrap sm:flex-nowrap items-center justify-between gap-3 rounded-2xl bg-t-chip border border-t-subtle p-4 min-w-0">
                  <div className="flex items-center gap-3 min-w-0 flex-1">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-t-surface border border-t-subtle text-t-primary">
                      <Mail className="w-4 h-4" />
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="text-xs text-t-muted">Email</div>
                      <div className="text-xs sm:text-sm font-medium text-t-primary truncate">
                        {PROFILE.email}
                      </div>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex items-center gap-1.5 rounded-lg bg-t-surface border border-t-subtle px-3 py-1.5 text-xs font-medium text-t-primary hover:border-t-strong transition-colors cursor-pointer shrink-0"
                  >
                    {copied ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-emerald-500" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>

                <a
                  href={`tel:${PROFILE.phone.replace(/\s+/g, '')}`}
                  className="flex items-center gap-3 rounded-2xl bg-t-chip border border-t-subtle p-4 hover:border-t-strong transition-colors min-w-0"
                >
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-t-surface border border-t-subtle text-t-primary">
                    <Phone className="w-4 h-4" />
                  </span>
                  <div className="min-w-0">
                    <div className="text-xs text-t-muted">Phone</div>
                    <div className="text-sm font-medium text-t-primary">{PROFILE.phone}</div>
                  </div>
                </a>

                <div className="flex items-center gap-3 rounded-2xl bg-t-chip border border-t-subtle p-4 min-w-0">
                  <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-t-surface border border-t-subtle text-t-primary">
                    <MapPin className="w-4 h-4" />
                  </span>
                  <div className="min-w-0">
                    <div className="text-xs text-t-muted">Current Location</div>
                    <div className="text-sm font-medium text-t-primary">{PROFILE.location}</div>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap gap-3 pt-1">
                <a
                  href={PROFILE.socials[0].url}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-t-chip border border-t-subtle px-4 py-2.5 text-xs font-medium text-t-secondary hover:border-t-strong hover:text-t-primary transition-all"
                >
                  <Github className="w-4 h-4" />
                  <span>GitHub (Santhosh-1102)</span>
                </a>
                <a
                  href={PROFILE.socials[1].url}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 rounded-xl bg-t-chip border border-t-subtle px-4 py-2.5 text-xs font-medium text-t-secondary hover:border-t-strong hover:text-t-primary transition-all"
                >
                  <Linkedin className="w-4 h-4" />
                  <span>LinkedIn</span>
                </a>
              </div>
            </Reveal>

            <Reveal direction="right" className="lg:col-span-7 min-w-0">
              <div className="editorial-card rounded-2xl p-5 sm:p-8">
                {status === 'sent' ? (
                  <div className="py-10 text-center space-y-4 animate-fade-up">
                    <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-t-chip border border-t-strong text-emerald-400">
                      <CheckCircle2 className="w-7 h-7" />
                    </div>
                    <h3 className="font-display text-2xl font-bold text-t-primary">
                      Message sent, {sentDetails.name}!
                    </h3>
                    <p className="text-sm text-t-secondary max-w-md mx-auto">
                      Thanks for writing in about <span className="text-t-primary font-semibold">{sentDetails.topic}</span>.
                      I will get back to you at {sentDetails.email}.
                    </p>
                    <button
                      type="button"
                      onClick={resetForm}
                      className="mt-2 inline-flex items-center gap-2 rounded-xl bg-t-chip border border-t-subtle px-5 py-2.5 text-sm font-medium text-t-primary hover:border-t-strong transition-colors cursor-pointer"
                    >
                      Send Another Message
                    </button>
                  </div>
                ) : status === 'draft' ? (
                  <div className="py-10 text-center space-y-4 animate-fade-up">
                    <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-t-chip border border-t-strong text-t-ice">
                      <Mail className="w-7 h-7" />
                    </div>
                    <h3 className="font-display text-2xl font-bold text-t-primary">
                      Email draft prepared
                    </h3>
                    <p className="text-sm text-t-secondary max-w-md mx-auto leading-relaxed">
                      No direct web form service is connected on this static site, so your browser was
                      asked to open your email app with a prefilled draft for{' '}
                      <span className="text-t-primary font-semibold">{selectedTopic}</span>.
                    </p>
                    <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                      <a
                        href={buildMailtoHref()}
                        className="inline-flex items-center gap-2 rounded-xl bg-t-primary text-t-page px-5 py-2.5 text-sm font-semibold hover:opacity-90 transition-opacity"
                      >
                        <ExternalLink className="w-4 h-4" />
                        <span>Open Email App</span>
                      </a>
                      <button
                        type="button"
                        onClick={handleCopyEmail}
                        className="inline-flex items-center gap-2 rounded-xl bg-t-chip border border-t-subtle px-5 py-2.5 text-sm font-medium text-t-primary hover:border-t-strong transition-colors cursor-pointer"
                      >
                        <Copy className="w-4 h-4" />
                        <span>{copied ? 'Copied Email' : `Copy ${PROFILE.email}`}</span>
                      </button>
                    </div>
                    <button
                      type="button"
                      onClick={resetForm}
                      className="text-xs font-mono text-t-muted hover:text-t-primary underline cursor-pointer"
                    >
                      Edit message
                    </button>
                  </div>
                ) : (
                  <form ref={formRef} onSubmit={handleSubmit} className="space-y-5" noValidate>
                    <input type="hidden" name="subject" value={selectedTopic} />
                    <div>
                      <span className="block text-xs font-mono uppercase tracking-wider text-t-muted mb-2.5">
                        What&apos;s this regarding?
                      </span>
                      <div className="flex flex-wrap gap-2">
                        {TOPICS.map((topic) => (
                          <button
                            key={topic}
                            type="button"
                            onClick={() => setSelectedTopic(topic)}
                            className={`px-3.5 py-1.5 rounded-xl text-xs font-medium transition-all cursor-pointer ${
                              selectedTopic === topic
                                ? 'bg-t-primary text-t-page shadow-md font-semibold'
                                : 'bg-t-chip text-t-secondary border border-t-subtle hover:text-t-primary'
                            }`}
                          >
                            {topic}
                          </button>
                        ))}
                      </div>
                    </div>

                    <div className="grid sm:grid-cols-2 gap-4">
                      <div>
                        <label htmlFor="contact-name" className="block text-xs font-medium text-t-secondary mb-1.5">
                          Your Name
                        </label>
                        <input
                          id="contact-name"
                          name="name"
                          type="text"
                          autoComplete="name"
                          placeholder="Your Name"
                          value={formData.name}
                          onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                          className="w-full rounded-xl bg-t-input border border-t-subtle px-4 py-3 text-sm text-t-primary placeholder:text-t-muted focus:outline-none focus:border-t-strong transition-all"
                        />
                      </div>
                      <div>
                        <label htmlFor="contact-email" className="block text-xs font-medium text-t-secondary mb-1.5">
                          Email Address
                        </label>
                        <input
                          id="contact-email"
                          name="email"
                          type="email"
                          autoComplete="email"
                          placeholder="you@company.com"
                          value={formData.email}
                          onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                          className="w-full rounded-xl bg-t-input border border-t-subtle px-4 py-3 text-sm text-t-primary placeholder:text-t-muted focus:outline-none focus:border-t-strong transition-all"
                        />
                      </div>
                    </div>

                    <div>
                      <label htmlFor="contact-message" className="block text-xs font-medium text-t-secondary mb-1.5">
                        Message
                      </label>
                      <textarea
                        id="contact-message"
                        name="message"
                        rows={4}
                        placeholder="Share details about the role, backend project, or collaboration..."
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        className="w-full rounded-xl bg-t-input border border-t-subtle px-4 py-3 text-sm text-t-primary placeholder:text-t-muted focus:outline-none focus:border-t-strong transition-all resize-none"
                      />
                    </div>

                    {error && (
                      <div role="alert" className="text-xs font-medium text-rose-400 space-y-1">
                        <p>{error}</p>
                        <a
                          href={buildMailtoHref()}
                          className="inline-block underline text-t-secondary hover:text-t-primary"
                        >
                          Open email draft instead
                        </a>
                      </div>
                    )}

                    <button
                      type="submit"
                      disabled={status === 'sending'}
                      className="btn-shine w-full inline-flex items-center justify-center gap-2 rounded-xl bg-t-primary text-t-page px-6 py-3.5 text-sm font-semibold shadow-lg hover:scale-[1.01] transition-all cursor-pointer disabled:opacity-60"
                    >
                      <Send className="w-4 h-4" />
                      <span>
                        {status === 'sending'
                          ? 'Sending...'
                          : hasDirectDelivery
                            ? 'Send Message'
                            : 'Prepare Email Draft'}
                      </span>
                    </button>
                  </form>
                )}
              </div>
            </Reveal>
          </div>
        </GlassSurface>
      </div>
    </section>
  )
}
