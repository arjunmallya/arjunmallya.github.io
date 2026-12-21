import { FormEvent, useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  Check,
  Copy,
  Github,
  Instagram,
  Linkedin,
  Mail,
  MessageCircle,
  Send,
} from 'lucide-react';
import { SITE_CONFIG } from '@/data/profile';
import { MagneticButton } from '@/components/ui/MagneticButton';

export function ContactSection() {
  const [copied, setCopied] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [formState, setFormState] = useState({
    name: '',
    email: '',
    projectType: 'AI Automation System',
    message: '',
  });

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(SITE_CONFIG.contact.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2200);
    } catch {
      window.location.href = `mailto:${SITE_CONFIG.contact.email}`;
    }
  };

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!formState.name.trim() || !formState.email.trim() || !formState.message.trim()) {
      return;
    }
    setSubmitted(true);
  };

  const whatsappUrl = `https://wa.me/${SITE_CONFIG.contact.whatsappNumber}?text=${encodeURIComponent(
    SITE_CONFIG.contact.whatsappPrefill,
  )}`;

  const mailtoFallbackUrl = `mailto:${SITE_CONFIG.contact.email}?subject=${encodeURIComponent(
    `[${formState.projectType || 'Project Inquiry'}] from ${formState.name || 'Portfolio Visitor'}`,
  )}&body=${encodeURIComponent(formState.message)}`;

  return (
    <section
      id="contact"
      className="relative overflow-hidden border-t border-white/[0.06] bg-obsidian-950 py-24 sm:py-32"
    >
      {/* Distinctive ambient closing orbital ring */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-48 left-1/2 h-[480px] w-[820px] -translate-x-1/2 rounded-full bg-[radial-gradient(ellipse_at_center,rgba(56,189,248,0.14),rgba(216,179,124,0.05)_45%,transparent_70%)] blur-2xl"
      />

      <div className="relative z-10 mx-auto max-w-6xl px-5 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-[1fr_1.05fr] lg:gap-16">
          {/* Left: Editorial CTA & Channels */}
          <div className="gsap-reveal flex flex-col justify-between">
            <div>
              <p className="font-mono text-xs uppercase tracking-[0.22em] text-titanium-300">
                06 / Initiate Collaboration
              </p>
              <h2 className="font-editorial mt-3 text-4xl font-extrabold leading-[1.05] text-bone-50 sm:text-5xl">
                Have an Idea?{' '}
                <span className="text-gradient-titanium">
                  Let&apos;s Engineer It.
                </span>
              </h2>
              <p className="mt-5 max-w-lg text-base leading-relaxed text-bone-200/85">
                Whether it&apos;s an intelligent automation system, a SaaS
                product, or a custom web application, let&apos;s turn your idea
                into something real.
              </p>

              {/* Direct Action Buttons */}
              <div className="mt-8 flex flex-wrap gap-3">
                <MagneticButton
                  href={whatsappUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-[46px] items-center gap-2 rounded-full bg-bone-50 px-6 py-3 text-xs font-semibold text-obsidian-950 transition-colors hover:bg-titanium-300"
                >
                  <MessageCircle className="h-4 w-4" />
                  <span>Chat on WhatsApp</span>
                  <ArrowUpRight className="h-3.5 w-3.5" />
                </MagneticButton>

                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className="inline-flex min-h-[46px] items-center gap-2 rounded-full border border-white/15 bg-obsidian-900/80 px-5 py-3 text-xs font-medium text-bone-100 transition-colors hover:border-titanium-400/50"
                >
                  {copied ? (
                    <>
                      <Check className="h-4 w-4 text-emerald-400" />
                      <span>Email Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-4 w-4 text-titanium-300" />
                      <span>{SITE_CONFIG.contact.email}</span>
                    </>
                  )}
                </button>
              </div>
            </div>

            {/* Social Channels */}
            <div className="mt-12 border-t border-white/10 pt-8">
              <p className="font-mono text-[11px] uppercase tracking-wider text-bone-500">
                Connect Directly
              </p>
              <div className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4">
                {[
                  {
                    label: 'Email',
                    href: `mailto:${SITE_CONFIG.contact.email}`,
                    icon: Mail,
                  },
                  {
                    label: 'LinkedIn',
                    href: SITE_CONFIG.contact.linkedin,
                    icon: Linkedin,
                  },
                  {
                    label: 'GitHub',
                    href: SITE_CONFIG.contact.github,
                    icon: Github,
                  },
                  {
                    label: 'Instagram',
                    href: SITE_CONFIG.contact.instagram,
                    icon: Instagram,
                  },
                ].map((item) => {
                  const Icon = item.icon;
                  return (
                    <a
                      key={item.label}
                      href={item.href}
                      target={item.label === 'Email' ? undefined : '_blank'}
                      rel={item.label === 'Email' ? undefined : 'noreferrer'}
                      className="flex items-center justify-between rounded-xl border border-white/[0.08] bg-obsidian-900/60 px-3.5 py-3 text-xs font-medium text-bone-200 transition-colors hover:border-titanium-400/40 hover:text-bone-50"
                    >
                      <span className="flex items-center gap-2">
                        <Icon className="h-4 w-4 text-titanium-300" />
                        {item.label}
                      </span>
                      <ArrowUpRight className="h-3.5 w-3.5 text-bone-500" />
                    </a>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Right: Interactive Project Inquiry Form */}
          <div className="gsap-reveal">
            <div className="surface-panel rounded-3xl p-6 sm:p-8">
              {submitted ? (
                <motion.div
                  initial={{ opacity: 0, scale: 0.96 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="flex min-h-[360px] flex-col items-center justify-center text-center"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-full border border-emerald-400/30 bg-emerald-400/10 text-emerald-400">
                    <Check className="h-6 w-6" />
                  </div>
                  <h3 className="font-editorial mt-5 text-2xl font-bold text-bone-50">
                    Brief Prepared for Arjun
                  </h3>
                  <p className="mt-2 max-w-sm text-sm text-bone-400">
                    Your inquiry details are ready. Send them directly via email
                    client or WhatsApp so we can start scoping your build.
                  </p>
                  <div className="mt-6 flex flex-wrap justify-center gap-3">
                    <a
                      href={mailtoFallbackUrl}
                      className="inline-flex items-center gap-2 rounded-full bg-bone-50 px-5 py-2.5 text-xs font-semibold text-obsidian-950 hover:bg-titanium-300"
                    >
                      <Mail className="h-3.5 w-3.5" />
                      Open Email Client
                    </a>
                    <button
                      type="button"
                      onClick={() => setSubmitted(false)}
                      className="rounded-full border border-white/15 px-5 py-2.5 text-xs font-medium text-bone-200 hover:border-white/30"
                    >
                      Edit Brief
                    </button>
                  </div>
                </motion.div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-5">
                  <div className="grid gap-4 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="block font-mono text-[11px] uppercase tracking-wider text-bone-400"
                      >
                        Your Name
                      </label>
                      <input
                        id="contact-name"
                        type="text"
                        required
                        value={formState.name}
                        onChange={(e) =>
                          setFormState((s) => ({ ...s, name: e.target.value }))
                        }
                        placeholder="Alex Rivera"
                        className="mt-2 w-full rounded-xl border border-white/10 bg-black/45 px-4 py-3 text-sm text-bone-50 placeholder:text-bone-500 focus:border-titanium-400/60 focus:outline-none"
                      />
                    </div>
                    <div>
                      <label
                        htmlFor="contact-email"
                        className="block font-mono text-[11px] uppercase tracking-wider text-bone-400"
                      >
                        Work Email
                      </label>
                      <input
                        id="contact-email"
                        type="email"
                        required
                        value={formState.email}
                        onChange={(e) =>
                          setFormState((s) => ({ ...s, email: e.target.value }))
                        }
                        placeholder="alex@company.com"
                        className="mt-2 w-full rounded-xl border border-white/10 bg-black/45 px-4 py-3 text-sm text-bone-50 placeholder:text-bone-500 focus:border-titanium-400/60 focus:outline-none"
                      />
                    </div>
                  </div>

                  <div>
                    <span className="block font-mono text-[11px] uppercase tracking-wider text-bone-400">
                      What Are We Building?
                    </span>
                    <div className="mt-2 flex flex-wrap gap-2">
                      {[
                        'AI Automation System',
                        'SaaS Product',
                        'Custom Web App',
                        'CRM & API Integration',
                      ].map((option) => {
                        const active = formState.projectType === option;
                        return (
                          <button
                            key={option}
                            type="button"
                            onClick={() =>
                              setFormState((s) => ({ ...s, projectType: option }))
                            }
                            className={`rounded-full border px-3.5 py-1.5 text-xs transition-colors ${
                              active
                                ? 'border-titanium-400/50 bg-titanium-400/15 text-titanium-300'
                                : 'border-white/10 bg-white/[0.03] text-bone-400 hover:text-bone-100'
                            }`}
                          >
                            {option}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="block font-mono text-[11px] uppercase tracking-wider text-bone-400"
                    >
                      Project Context &amp; Goals
                    </label>
                    <textarea
                      id="contact-message"
                      rows={4}
                      required
                      value={formState.message}
                      onChange={(e) =>
                        setFormState((s) => ({ ...s, message: e.target.value }))
                      }
                      placeholder="Share the workflow bottleneck, product scope, or integration goals you'd like to solve..."
                      className="mt-2 w-full resize-none rounded-xl border border-white/10 bg-black/45 px-4 py-3 text-sm text-bone-50 placeholder:text-bone-500 focus:border-titanium-400/60 focus:outline-none"
                    />
                  </div>

                  <button
                    type="submit"
                    className="flex min-h-[48px] w-full items-center justify-center gap-2 rounded-full bg-bone-50 px-6 py-3.5 text-sm font-semibold text-obsidian-950 transition-colors hover:bg-titanium-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-titanium-400"
                  >
                    <span>Send Project Brief</span>
                    <Send className="h-4 w-4" />
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
