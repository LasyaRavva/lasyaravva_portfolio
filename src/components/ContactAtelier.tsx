import { useEffect, useRef, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Check,
  Copy,
  Send,
  ArrowUpRight,
  Loader2,
  AlertCircle,
  Mail,
  Sparkles,
} from 'lucide-react';
import { PROFILE } from '../data/portfolio';
import { MagneticButton } from './MagneticButton';
import { tactileAudio } from '../utils/sound';

const FORMSUBMIT_AJAX_ENDPOINT = `https://formsubmit.co/ajax/${PROFILE.email}`;
const FORMSUBMIT_POST_ENDPOINT = `https://formsubmit.co/${PROFILE.email}`;

export function ContactAtelier() {
  const [copied, setCopied] = useState(false);
  const [studioTime, setStudioTime] = useState('');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [honey, setHoney] = useState('');
  const [status, setStatus] = useState<
    'idle' | 'sending' | 'success' | 'activation' | 'error'
  >('idle');
  const [feedback, setFeedback] = useState('');
  const fallbackFormRef = useRef<HTMLFormElement | null>(null);

  useEffect(() => {
    const updateClock = () => {
      try {
        const formatted = new Intl.DateTimeFormat('en-IN', {
          timeZone: PROFILE.timezone,
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
          hour12: true,
        }).format(new Date());
        setStudioTime(formatted);
      } catch {
        setStudioTime(new Date().toLocaleTimeString());
      }
    };
    updateClock();
    const timer = setInterval(updateClock, 1000);
    return () => clearInterval(timer);
  }, []);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(PROFILE.email);
    } catch {
      // Clipboard fallback ignored if blocked
    }
    tactileAudio.playChime();
    setCopied(true);
    setTimeout(() => setCopied(false), 2400);
  };

  const openMailtoFallback = (senderName: string, senderEmail: string, bodyText: string) => {
    const subject = encodeURIComponent(
      `Portfolio Inquiry from ${senderName || 'Visitor'}`
    );
    const body = encodeURIComponent(
      `Name: ${senderName}\nEmail: ${senderEmail}\n\n${bodyText}`
    );
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (status === 'sending') return;
    if (!name.trim() || !email.trim() || !message.trim()) return;

    if (honey) {
      setStatus('success');
      setFeedback('Message sent!');
      return;
    }

    setStatus('sending');
    setFeedback('');
    tactileAudio.playTick(580, 0.04, 0.02);

    try {
      const response = await fetch(FORMSUBMIT_AJAX_ENDPOINT, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          message: message.trim(),
          _subject: `Portfolio Inquiry from ${name.trim()}`,
          _template: 'table',
        }),
      });

      const data = (await response.json().catch(() => ({}))) as {
        success?: string | boolean;
        message?: string;
      };

      const msgText = String(data.message ?? '');
      const needsActivation = msgText.toLowerCase().includes('activat');

      if (needsActivation) {
        tactileAudio.playChime();
        setStatus('activation');
        setFeedback(
          `FormSubmit sent an activation link to ${PROFILE.email}. Open Gmail (check Spam/Promotions too), click "Activate Form", then submit again.`
        );
        return;
      }

      if (!response.ok || data.success === 'false' || data.success === false) {
        throw new Error(msgText || `FormSubmit returned status ${response.status}`);
      }

      tactileAudio.playChime();
      setStatus('success');
      setFeedback(`Delivered to ${PROFILE.email}! Thank you for reaching out.`);
      setName('');
      setEmail('');
      setMessage('');
    } catch (err) {
      const raw = err instanceof Error ? err.message : '';
      const isLocalhost =
        window.location.hostname === 'localhost' ||
        window.location.hostname === '127.0.0.1';

      setStatus('error');
      setFeedback(
        isLocalhost
          ? `${raw || 'Blocked on localhost'}. If this form isn't activated yet, click "Submit via FormSubmit Tab" below once, solve the verification, and click "Activate Form" in Gmail.`
          : raw || 'Unable to send via AJAX right now. Use one of the direct options below.'
      );
    }
  };

  return (
    <footer
      id="contact"
      className="relative border-t hairline-border"
      style={{ backgroundColor: 'var(--bg-elevated)' }}
    >
      <div className="mx-auto max-w-7xl px-5 py-16 sm:px-6 md:px-12 md:py-28">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-14">
          {/* Left Column */}
          <div className="lg:col-span-7">
            <span className="font-mono text-xs tracking-[0.22em] uppercase text-[var(--accent-secondary)]">
              04 — Get In Touch
            </span>
            <h2 className="mt-4 font-serif text-4xl leading-[0.98] tracking-tight sm:text-6xl md:text-7xl">
              Let&apos;s ship something{' '}
              <span className="italic text-[var(--accent-primary)]">fast &amp; clean</span>.
            </h2>
            <p className="mt-5 max-w-xl text-sm leading-relaxed text-[var(--text-secondary)] sm:mt-6 sm:text-base">
              Based in {PROFILE.location}. Looking for Full Stack, MERN Stack, and Software
              Developer opportunities—or exciting product builds where speed and reliability
              matter.
            </p>

            {/* One-Click Copy Email Pill */}
            <div className="mt-8 flex flex-wrap items-center gap-3 sm:mt-10 sm:gap-4">
              <MagneticButton
                onClick={handleCopyEmail}
                cursorText={copied ? 'COPIED' : 'COPY'}
                className="inline-block max-w-full"
              >
                <span
                  className="inline-flex max-w-full items-center gap-2.5 rounded-full border px-4 py-3 font-mono text-xs transition-all duration-300 sm:gap-3 sm:px-6 sm:py-4 sm:text-sm"
                  style={{
                    borderColor: copied ? 'var(--accent-secondary)' : 'var(--border-strong)',
                    backgroundColor: 'var(--bg-card)',
                  }}
                >
                  <span className="truncate">{PROFILE.email}</span>
                  {copied ? (
                    <Check className="h-4 w-4 shrink-0 text-[var(--accent-secondary)]" />
                  ) : (
                    <Copy className="h-4 w-4 shrink-0 text-[var(--accent-primary)]" />
                  )}
                </span>
              </MagneticButton>

              <AnimatePresence>
                {copied && (
                  <motion.span
                    initial={{ opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0 }}
                    className="font-mono text-xs tracking-wider uppercase text-[var(--accent-secondary)]"
                  >
                    Email copied to clipboard
                  </motion.span>
                )}
              </AnimatePresence>
            </div>

            {/* Links */}
            <div className="mt-12 flex flex-wrap gap-3">
              {PROFILE.socials.map((s) => (
                <MagneticButton key={s.label} href={s.href} cursorText="OPEN">
                  <span className="inline-flex items-center gap-2 rounded-full border px-4 py-2 font-mono text-xs tracking-wider uppercase text-[var(--text-secondary)] transition-colors hover:border-[var(--accent-primary)] hover:text-[var(--text-primary)] hairline-border">
                    <span>{s.label}</span>
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </span>
                </MagneticButton>
              ))}
            </div>
          </div>

          {/* Right Column — Direct Email Form via FormSubmit */}
          <div className="lg:col-span-5">
            {/* Hidden Standard HTML POST Form Fallback (bypasses browser CORS on localhost/strict networks) */}
            <form
              ref={fallbackFormRef}
              action={FORMSUBMIT_POST_ENDPOINT}
              method="POST"
              target="_blank"
              className="hidden"
            >
              <input type="hidden" name="name" value={name} />
              <input type="hidden" name="email" value={email} />
              <input type="hidden" name="message" value={message} />
              <input type="hidden" name="_subject" value={`Portfolio Inquiry from ${name}`} />
              <input type="hidden" name="_template" value="table" />
            </form>

            <form
              onSubmit={handleSubmit}
              style={{
                borderColor: 'var(--border-subtle)',
                backgroundColor: 'var(--bg-card)',
              }}
              className="rounded-3xl border p-6 md:p-8"
            >
              <div className="mb-6 flex items-center justify-between">
                <span className="font-mono text-xs tracking-[0.18em] uppercase text-[var(--text-muted)]">
                  Send a Message
                </span>
                <span className="inline-flex items-center gap-2 font-mono text-[11px] text-[var(--accent-secondary)]">
                  <span className="h-2 w-2 animate-pulse rounded-full bg-[var(--accent-secondary)]" />
                  Available Now
                </span>
              </div>

              {/* Hidden Honeypot against automated spam */}
              <input
                type="text"
                name="_honey"
                value={honey}
                onChange={(e) => setHoney(e.target.value)}
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
                className="hidden"
              />

              <div className="space-y-4">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-1.5 block font-mono text-[10px] tracking-widest uppercase text-[var(--text-muted)]"
                  >
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    disabled={status === 'sending'}
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Recruiter or Founder Name"
                    className="w-full rounded-xl border px-4 py-3 text-sm outline-none transition-colors focus:border-[var(--accent-primary)] disabled:opacity-60 hairline-border"
                    style={{ backgroundColor: 'var(--bg-primary)' }}
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-1.5 block font-mono text-[10px] tracking-widest uppercase text-[var(--text-muted)]"
                  >
                    Email Address
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    disabled={status === 'sending'}
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@company.com"
                    className="w-full rounded-xl border px-4 py-3 text-sm outline-none transition-colors focus:border-[var(--accent-primary)] disabled:opacity-60 hairline-border"
                    style={{ backgroundColor: 'var(--bg-primary)' }}
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-message"
                    className="mb-1.5 block font-mono text-[10px] tracking-widest uppercase text-[var(--text-muted)]"
                  >
                    Message
                  </label>
                  <textarea
                    id="contact-message"
                    name="message"
                    rows={3}
                    required
                    disabled={status === 'sending'}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Hi Lasya, we'd love to chat about a Full Stack Developer role..."
                    className="w-full resize-none rounded-xl border px-4 py-3 text-sm outline-none transition-colors focus:border-[var(--accent-primary)] disabled:opacity-60 hairline-border"
                    style={{ backgroundColor: 'var(--bg-primary)' }}
                  />
                </div>

                <button
                  type="submit"
                  disabled={status === 'sending'}
                  data-cursor="SEND"
                  className="flex w-full items-center justify-center gap-2 rounded-full py-3.5 font-mono text-xs font-medium tracking-[0.18em] uppercase text-[#F2ECE1] transition-transform active:scale-[0.98] disabled:cursor-wait disabled:opacity-75"
                  style={{ backgroundColor: 'var(--accent-primary)' }}
                >
                  {status === 'sending' ? (
                    <>
                      <Loader2 className="h-3.5 w-3.5 animate-spin" />
                      <span>Sending...</span>
                    </>
                  ) : (
                    <>
                      <span>Send Message</span>
                      <Send className="h-3.5 w-3.5" />
                    </>
                  )}
                </button>

                <AnimatePresence>
                  {status === 'success' && (
                    <motion.div
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      className="rounded-xl border border-[var(--accent-secondary)]/40 bg-[var(--accent-secondary)]/10 px-4 py-3 font-mono text-xs leading-relaxed text-[var(--accent-secondary)]"
                    >
                      {feedback}
                    </motion.div>
                  )}

                  {status === 'activation' && (
                    <motion.div
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      className="flex items-start gap-2.5 rounded-xl border border-[var(--accent-tertiary)]/50 bg-[var(--accent-tertiary)]/10 px-4 py-3 font-mono text-xs leading-relaxed text-[var(--accent-tertiary)]"
                    >
                      <Sparkles className="mt-0.5 h-4 w-4 shrink-0" />
                      <span>{feedback}</span>
                    </motion.div>
                  )}

                  {status === 'error' && (
                    <motion.div
                      initial={{ opacity: 0, y: 6 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      className="space-y-3 rounded-xl border border-[var(--accent-primary)]/40 bg-[var(--accent-primary)]/10 px-4 py-3 font-mono text-xs text-[var(--text-primary)]"
                    >
                      <div className="flex items-start gap-2 text-[var(--accent-primary)]">
                        <AlertCircle className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                        <span>{feedback}</span>
                      </div>
                      <div className="flex flex-wrap gap-2">
                        <button
                          type="button"
                          onClick={() => fallbackFormRef.current?.submit()}
                          className="inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-[10px] tracking-wider uppercase transition-colors hairline-border hover:border-[var(--accent-tertiary)]"
                          style={{ backgroundColor: 'var(--bg-elevated)' }}
                        >
                          <Send className="h-3 w-3" />
                          <span>Submit via FormSubmit Tab</span>
                        </button>
                        <button
                          type="button"
                          onClick={() => openMailtoFallback(name, email, message)}
                          className="inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-[10px] tracking-wider uppercase transition-colors hairline-border hover:border-[var(--accent-secondary)]"
                        >
                          <Mail className="h-3 w-3" />
                          <span>Open in Email App</span>
                        </button>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </form>
          </div>
        </div>

        {/* Colophon */}
        <div className="mt-20 flex flex-col justify-between gap-4 border-t pt-8 font-mono text-xs text-[var(--text-muted)] hairline-border sm:flex-row sm:items-center">
          <div>
            © {new Date().getFullYear()} {PROFILE.name} — {PROFILE.degree}
          </div>
          <div className="flex items-center gap-6">
            <span>{PROFILE.location}</span>
            <span className="tabular-nums text-[var(--text-secondary)]">
              IST {studioTime}
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}
