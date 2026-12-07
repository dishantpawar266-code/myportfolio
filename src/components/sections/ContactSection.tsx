import { type FormEvent, useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  Check,
  Copy,
  Github,
  Linkedin,
  Mail,
  Phone,
  Send,
} from 'lucide-react';
import { PROFILE } from '../../data/portfolio';
import { MagneticButton } from '../ui/MagneticButton';
import { SplitTextReveal } from '../ui/SplitTextReveal';

export function ContactSection() {
  const [name, setName] = useState('');
  const [senderEmail, setSenderEmail] = useState('');
  const [message, setMessage] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [copiedKey, setCopiedKey] = useState<'email' | 'phone' | null>(null);

  const handleCopy = async (value: string, key: 'email' | 'phone') => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedKey(key);
      setTimeout(() => setCopiedKey(null), 2000);
    } catch {
      // Clipboard fallback ignored gracefully
    }
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !senderEmail.trim() || !message.trim()) return;

    const subject = encodeURIComponent(`Portfolio Inquiry from ${name.trim()}`);
    const body = encodeURIComponent(
      `Name: ${name.trim()}\nEmail: ${senderEmail.trim()}\n\nMessage:\n${message.trim()}`
    );

    setSubmitted(true);
    window.location.href = `mailto:${PROFILE.contact.email}?subject=${subject}&body=${body}`;
  };

  return (
    <footer
      id="contact"
      className="relative overflow-hidden border-t border-[#F5F3EE]/10 bg-[#111318] px-5 pt-24 pb-12 text-[#F5F3EE] sm:px-10 sm:pt-32 lg:px-16"
    >
      {/* Animated Ambient Gradient Background */}
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
        <motion.div
          animate={{ x: ['-4%', '5%', '-4%'], y: ['0%', '-6%', '0%'] }}
          transition={{ duration: 16, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute -bottom-36 left-1/3 h-[34rem] w-[34rem] rounded-full bg-[#527BFF]/14 blur-[150px]"
        />
      </div>
      <div aria-hidden="true" className="editorial-grain pointer-events-none absolute inset-0 opacity-60" />

      <div className="relative z-10 mx-auto max-w-7xl">
        {/* Heading */}
        <div className="mb-14 border-b border-[#F5F3EE]/10 pb-8">
          <span className="font-mono-tech text-xs tracking-[0.22em] uppercase text-[#527BFF]">
            07 / Connect
          </span>
          <SplitTextReveal
            as="h2"
            text={PROFILE.contact.heading}
            className="font-display mt-3 max-w-4xl text-[clamp(2.4rem,6.4vw,5.25rem)] font-extrabold leading-[0.92] tracking-[-0.035em] text-[#F5F3EE]"
          />
        </div>

        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12">
          {/* Left: Direct Channels */}
          <div className="space-y-5 lg:col-span-5">
            <p className="text-base leading-relaxed text-[#A1A1AA]">
              Open to collaborating on AI/ML ideas, student technical projects, and software
              development discussions. Reach out directly through any verified channel below.
            </p>

            {/* Quick Action Buttons */}
            <div className="flex flex-wrap gap-3 pt-2">
              <MagneticButton
                href={`mailto:${PROFILE.contact.email}`}
                className="inline-flex items-center gap-2 rounded-full bg-[#527BFF] px-5 py-3 text-xs font-semibold tracking-[0.14em] uppercase text-[#F5F3EE] transition-colors hover:bg-[#3f68eb]"
              >
                <Mail className="h-4 w-4" />
                <span>Email Me</span>
              </MagneticButton>

              <MagneticButton
                href={PROFILE.contact.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-[#F5F3EE]/20 px-5 py-3 text-xs font-semibold tracking-[0.14em] uppercase text-[#F5F3EE] transition-colors hover:border-[#527BFF] hover:bg-[#F5F3EE]/5"
              >
                <Github className="h-4 w-4" />
                <span>GitHub</span>
              </MagneticButton>

              <MagneticButton
                href={PROFILE.contact.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full border border-[#F5F3EE]/20 px-5 py-3 text-xs font-semibold tracking-[0.14em] uppercase text-[#F5F3EE] transition-colors hover:border-[#527BFF] hover:bg-[#F5F3EE]/5"
              >
                <Linkedin className="h-4 w-4" />
                <span>LinkedIn</span>
              </MagneticButton>
            </div>

            {/* Verified Contact List */}
            <div className="mt-6 space-y-3 pt-2">
              <div className="flex items-center justify-between rounded-2xl border border-[#F5F3EE]/10 bg-[#161922] px-4 py-3.5">
                <a
                  href={`mailto:${PROFILE.contact.email}`}
                  className="flex items-center gap-3 text-sm text-[#F5F3EE] transition-colors hover:text-[#527BFF]"
                >
                  <Mail className="h-4 w-4 text-[#527BFF]" />
                  <span>{PROFILE.contact.email}</span>
                </a>
                <button
                  type="button"
                  onClick={() => handleCopy(PROFILE.contact.email, 'email')}
                  aria-label="Copy email address"
                  className="rounded-lg p-1.5 text-[#A1A1AA] transition-colors hover:bg-[#F5F3EE]/10 hover:text-[#F5F3EE]"
                >
                  {copiedKey === 'email' ? (
                    <Check className="h-4 w-4 text-[#527BFF]" />
                  ) : (
                    <Copy className="h-4 w-4" />
                  )}
                </button>
              </div>

              <div className="flex items-center justify-between rounded-2xl border border-[#F5F3EE]/10 bg-[#161922] px-4 py-3.5">
                <a
                  href={`tel:+91${PROFILE.contact.phone}`}
                  className="flex items-center gap-3 text-sm text-[#F5F3EE] transition-colors hover:text-[#527BFF]"
                >
                  <Phone className="h-4 w-4 text-[#527BFF]" />
                  <span>{PROFILE.contact.phone}</span>
                </a>
                <button
                  type="button"
                  onClick={() => handleCopy(PROFILE.contact.phone, 'phone')}
                  aria-label="Copy phone number"
                  className="rounded-lg p-1.5 text-[#A1A1AA] transition-colors hover:bg-[#F5F3EE]/10 hover:text-[#F5F3EE]"
                >
                  {copiedKey === 'phone' ? (
                    <Check className="h-4 w-4 text-[#527BFF]" />
                  ) : (
                    <Copy className="h-4 w-4" />
                  )}
                </button>
              </div>

              <a
                href={PROFILE.contact.github}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between rounded-2xl border border-[#F5F3EE]/10 bg-[#161922] px-4 py-3.5 text-sm text-[#F5F3EE] transition-colors hover:border-[#527BFF]/60"
              >
                <span className="flex items-center gap-3">
                  <Github className="h-4 w-4 text-[#527BFF]" />
                  <span className="truncate">github.com/dishantpawar266-code</span>
                </span>
                <ArrowUpRight className="h-4 w-4 text-[#A1A1AA]" />
              </a>

              <a
                href={PROFILE.contact.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-between rounded-2xl border border-[#F5F3EE]/10 bg-[#161922] px-4 py-3.5 text-sm text-[#F5F3EE] transition-colors hover:border-[#527BFF]/60"
              >
                <span className="flex items-center gap-3 min-w-0">
                  <Linkedin className="h-4 w-4 shrink-0 text-[#527BFF]" />
                  <span className="truncate">linkedin.com/in/dishant-pawar-73055441b</span>
                </span>
                <ArrowUpRight className="h-4 w-4 shrink-0 text-[#A1A1AA]" />
              </a>
            </div>
          </div>

          {/* Right: Interactive Contact Form */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              className="rounded-3xl border border-[#F5F3EE]/12 bg-[#161922] p-6 sm:p-8"
            >
              <div className="mb-6 flex items-center justify-between">
                <h3 className="font-display text-xl font-bold text-[#F5F3EE]">
                  Send a Message
                </h3>
                <span className="font-mono-tech text-[10px] tracking-[0.16em] uppercase text-[#A1A1AA]">
                  Direct Mail Dispatch
                </span>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="mb-2 block font-mono-tech text-[11px] tracking-[0.14em] uppercase text-[#A1A1AA]"
                  >
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Enter your name"
                    className="w-full rounded-xl border border-[#F5F3EE]/14 bg-[#111318] px-4 py-3 text-sm text-[#F5F3EE] placeholder:text-[#A1A1AA]/45 focus:border-[#527BFF] focus:outline-none"
                  />
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="mb-2 block font-mono-tech text-[11px] tracking-[0.14em] uppercase text-[#A1A1AA]"
                  >
                    Your Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    required
                    value={senderEmail}
                    onChange={(e) => setSenderEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full rounded-xl border border-[#F5F3EE]/14 bg-[#111318] px-4 py-3 text-sm text-[#F5F3EE] placeholder:text-[#A1A1AA]/45 focus:border-[#527BFF] focus:outline-none"
                  />
                </div>
              </div>

              <div className="mt-4">
                <label
                  htmlFor="contact-message"
                  className="mb-2 block font-mono-tech text-[11px] tracking-[0.14em] uppercase text-[#A1A1AA]"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={5}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Share your idea, project, or message..."
                  className="w-full resize-none rounded-xl border border-[#F5F3EE]/14 bg-[#111318] px-4 py-3 text-sm text-[#F5F3EE] placeholder:text-[#A1A1AA]/45 focus:border-[#527BFF] focus:outline-none"
                />
              </div>

              <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                {submitted ? (
                  <p className="text-xs text-[#527BFF]">
                    Opening your mail client to deliver the message to {PROFILE.contact.email}.
                  </p>
                ) : (
                  <p className="font-mono-tech text-[11px] text-[#A1A1AA]">
                    Replies directly to {PROFILE.contact.email}
                  </p>
                )}

                <MagneticButton
                  type="submit"
                  className="inline-flex items-center gap-2.5 rounded-full bg-[#F5F3EE] px-6 py-3 text-xs font-semibold tracking-[0.14em] uppercase text-[#111318] transition-colors hover:bg-[#527BFF] hover:text-[#F5F3EE]"
                >
                  <span>Send Message</span>
                  <Send className="h-3.5 w-3.5" />
                </MagneticButton>
              </div>
            </form>
          </div>
        </div>

        {/* Bottom Copyright / Colophon */}
        <div className="mt-20 flex flex-wrap items-center justify-between gap-4 border-t border-[#F5F3EE]/10 pt-6 font-mono-tech text-[11px] tracking-[0.16em] uppercase text-[#A1A1AA]">
          <span>&copy; {new Date().getFullYear()} {PROFILE.fullName}</span>
          <span>B.Tech AIML · RCPIT, Shirpur</span>
        </div>
      </div>
    </footer>
  );
}
