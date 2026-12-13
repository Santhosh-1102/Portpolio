import { useState } from 'react'
import {
  Check,
  Copy,
  Github,
  Linkedin,
  Mail,
  MapPin,
  Phone,
  Send,
  Sparkles,
} from 'lucide-react'
import { PROFILE } from '../data/portfolioData'
import { GlassSurface } from '../glass'
import { Reveal } from './Reveal'

const TOPICS = ['Java Backend Role', 'Full-Stack Role', 'Project Collaboration', 'Say Hello']

export default function Contact() {
  const [selectedTopic, setSelectedTopic] = useState(TOPICS[0])
  const [formData, setFormData] = useState({ name: '', email: '', message: '' })
  const [submitted, setSubmitted] = useState(false)
  const [error, setError] = useState('')
  const [copied, setCopied] = useState(false)

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      window.location.href = `mailto:${PROFILE.email}`
    }
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      setError('Please fill out your name, email, and message.')
      return
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      setError('Please enter a valid email address.')
      return
    }
    setError('')
    setSubmitted(true)
  }

  const resetForm = () => {
    setFormData({ name: '', email: '', message: '' })
    setSubmitted(false)
  }

  return (
    <section id="contact" className="relative py-24 sm:py-32 px-4 sm:px-6 overflow-x-clip">
      <div className="mx-auto max-w-6xl">
        <GlassSurface material="liquid" borderBeam sweep className="relative rounded-3xl p-5 sm:p-10 lg:p-12">
          <div className="relative grid lg:grid-cols-12 gap-8 lg:gap-10 items-start">
            <Reveal direction="left" className="lg:col-span-5 min-w-0 space-y-5">
              <div>
                <span className="inline-block font-mono text-xs uppercase tracking-[0.2em] text-t-muted font-semibold mb-3">
                  05 · Contact
                </span>
                <h2 className="font-display text-3xl sm:text-4xl font-bold text-t-primary tracking-tight">
                  Let&apos;s work{' '}
                  <span className="text-glass-gradient">
                    together.
                  </span>
                </h2>
              </div>

              <p className="text-t-secondary leading-relaxed text-sm sm:text-base">
                Looking for a Java Backend Developer or Software Engineer experienced in Spring Boot,
                Microservices, PostgreSQL, and AI integrations? Reach out anytime.
              </p>

              <div className="space-y-3 pt-1">
                <div className="flex flex-wrap sm:flex-nowrap items-center justify-between gap-3 rounded-2xl bg-t-chip border border-t-subtle p-4 min-w-0">
                  <div className="flex items-center gap-3 min-w-0 flex-1">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-t-surface border border-t-subtle text-t-primary">
                      <Mail className="w-4 h-4" />
                    </span>
                    <div className="min-w-0 flex-1">
                      <div className="text-xs text-t-muted">Email</div>
                      <div className="text-sm font-medium text-t-primary break-all sm:truncate">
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
                    <div className="text-xs text-t-muted">Location</div>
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
              <GlassSurface material="frosted" className="rounded-2xl p-5 sm:p-8">
                {submitted ? (
                  <div className="py-10 text-center space-y-4 animate-fade-up">
                    <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl bg-t-chip border border-t-strong text-t-primary">
                      <Sparkles className="w-7 h-7" />
                    </div>
                    <h3 className="font-display text-2xl font-bold text-t-primary">
                      Thanks for reaching out, {formData.name}!
                    </h3>
                    <p className="text-sm text-t-secondary max-w-md mx-auto">
                      Your message regarding <span className="text-t-primary font-semibold">{selectedTopic}</span> is
                      ready. You can also send it directly via{' '}
                      <a
                        href={`mailto:${PROFILE.email}?subject=${encodeURIComponent(
                          `[${selectedTopic}] Message from ${formData.name}`,
                        )}&body=${encodeURIComponent(formData.message)}`}
                        className="text-t-primary underline font-medium"
                      >
                        your email client
                      </a>
                      .
                    </p>
                    <button
                      type="button"
                      onClick={resetForm}
                      className="mt-2 inline-flex items-center gap-2 rounded-xl bg-t-chip border border-t-subtle px-5 py-2.5 text-sm font-medium text-t-primary hover:border-t-strong transition-colors cursor-pointer"
                    >
                      Send Another Message
                    </button>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="space-y-5" noValidate>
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
                          type="text"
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
                          type="email"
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
                        rows={4}
                        placeholder="Share details about the opportunity, backend project, or collaboration..."
                        value={formData.message}
                        onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                        className="w-full rounded-xl bg-t-input border border-t-subtle px-4 py-3 text-sm text-t-primary placeholder:text-t-muted focus:outline-none focus:border-t-strong transition-all resize-none"
                      />
                    </div>

                    {error && (
                      <p role="alert" className="text-xs font-medium text-rose-500">
                        {error}
                      </p>
                    )}

                    <button
                      type="submit"
                      className="btn-shine w-full inline-flex items-center justify-center gap-2 rounded-xl bg-t-primary text-t-page px-6 py-3.5 text-sm font-semibold shadow-lg hover:scale-[1.01] transition-all cursor-pointer"
                    >
                      <Send className="w-4 h-4" />
                      <span>Send Message</span>
                    </button>
                  </form>
                )}
              </GlassSurface>
            </Reveal>
          </div>
        </GlassSurface>
      </div>
    </section>
  )
}
