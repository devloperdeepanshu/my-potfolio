import React, { useState } from 'react';
import { motion } from 'framer-motion';
import {
  ArrowUpRight,
  Check,
  Copy,
  Mail,
  MapPin,
  MessageCircle,
  Send,
} from 'lucide-react';
import siteConfig from '../../data/siteConfig';
import SectionHeader from '../common/SectionHeader';
import MagneticButton from '../common/MagneticButton';

const PROJECT_TYPES = [
  'Custom Website',
  'Full-Stack Web Application',
  'SaaS Product / MVP',
  'Business Management Software',
  'Admin Dashboard / CRM',
  'Restaurant / Ordering Platform',
  'API Integration / Automation',
];

const BUDGET_RANGES = [
  'Not sure yet / Let’s discuss',
  'Under $1,000',
  '$1,000 – $3,000',
  '$3,000 – $7,500',
  '$7,500+',
];

function ContactSection() {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    projectType: 'Full-Stack Web Application',
    budget: BUDGET_RANGES[0],
    message: '',
  });
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);

  const cleanWhatsapp = siteConfig.whatsappNumber.replace(/[^\d]/g, '');
  const whatsappUrl = `https://wa.me/${cleanWhatsapp}?text=${encodeURIComponent(
    siteConfig.whatsappMessage
  )}`;

  function handleCopyEmail() {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(siteConfig.email).catch(() => {});
    }
    setCopiedEmail(true);
    setTimeout(() => setCopiedEmail(false), 2200);
  }

  function handleChange(e) {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (error) setError('');
  }

  function handleSubmit(e) {
    e.preventDefault();
    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      setError('Please enter your name, email address, and a brief note about your project.');
      return;
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(formData.email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }

    setError('');
    setSubmitted(true);
  }

  function buildMailtoHref() {
    const subject = encodeURIComponent(
      `Project Inquiry: ${formData.projectType} — ${formData.name}`
    );
    const body = encodeURIComponent(
      `Name: ${formData.name}\nEmail: ${formData.email}\nProject Type: ${formData.projectType}\nBudget Range: ${formData.budget}\n\nProject Details:\n${formData.message}`
    );
    return `mailto:${siteConfig.email}?subject=${subject}&body=${body}`;
  }

  return (
    <section
      id="contact"
      className="relative border-t border-white/[0.06] bg-[#08090D] py-24 sm:py-32"
    >
      {/* Subtle Top Radial Glow */}
      <div
        className="pointer-events-none absolute inset-x-0 top-0 h-72 opacity-60"
        style={{
          background:
            'radial-gradient(ellipse 55% 80% at 50% 0%, rgba(198,244,50,0.065), transparent 70%)',
        }}
        aria-hidden="true"
      />

      <div className="relative z-10 mx-auto max-w-[1380px] px-5 sm:px-8 lg:px-12">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-16">
          {/* Left: Direct Channels */}
          <div className="lg:col-span-5">
            <SectionHeader
              eyebrow="Contact"
              title="Have an Idea? Let's Build Something Great."
              description="Whether you're launching a new product, improving an existing business, or looking for custom software, I'd love to hear about your project."
            />

            <div className="mt-10 space-y-4">
              {/* Email Card */}
              <div className="surface-card flex items-center justify-between gap-4 rounded-sm p-5">
                <div className="flex items-center gap-4 min-w-0">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-sm border border-white/10 bg-white/[0.03] text-accent">
                    <Mail className="h-[18px] w-[18px]" />
                  </div>
                  <div className="min-w-0">
                    <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-zinc-500">
                      Email Direct
                    </p>
                    <a
                      href={`mailto:${siteConfig.email}`}
                      className="block truncate font-display text-base font-medium text-zinc-100 transition-colors hover:text-accent"
                    >
                      {siteConfig.email}
                    </a>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  aria-label="Copy email address"
                  className="inline-flex h-9 shrink-0 items-center gap-1.5 rounded-sm border border-white/10 bg-white/[0.02] px-3 font-mono text-[10px] uppercase text-zinc-300 transition-colors hover:border-accent/50 hover:text-accent"
                >
                  {copiedEmail ? (
                    <>
                      <Check className="h-3.5 w-3.5" />
                      <span>Copied</span>
                    </>
                  ) : (
                    <>
                      <Copy className="h-3.5 w-3.5" />
                      <span>Copy</span>
                    </>
                  )}
                </button>
              </div>

              {/* WhatsApp Card */}
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noreferrer"
                className="surface-card group flex items-center justify-between gap-4 rounded-sm p-5"
              >
                <div className="flex items-center gap-4">
                  <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-sm border border-accent/30 bg-accent/10 text-accent">
                    <MessageCircle className="h-[18px] w-[18px]" />
                  </div>
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-zinc-500">
                      WhatsApp Chat
                    </p>
                    <p className="font-display text-base font-medium text-zinc-100 group-hover:text-accent">
                      {siteConfig.whatsappDisplay}
                    </p>
                  </div>
                </div>
                <ArrowUpRight className="h-4 w-4 text-zinc-500 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent" />
              </a>

              {/* Location Card */}
              <div className="flex items-center gap-4 rounded-sm border border-white/[0.07] bg-white/[0.015] p-5">
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-sm border border-white/10 bg-white/[0.02] text-zinc-400">
                  <MapPin className="h-[18px] w-[18px]" />
                </div>
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-zinc-500">
                    Location &amp; Time Zone
                  </p>
                  <p className="text-sm text-zinc-200">
                    {siteConfig.location} · {siteConfig.timezone}
                  </p>
                </div>
              </div>
            </div>

            {/* Social Links */}
            <div className="mt-8 border-t border-white/[0.06] pt-6">
              <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-zinc-500">
                Social Profiles
              </p>
              <div className="mt-3 flex flex-wrap gap-2.5">
                {siteConfig.socials
                  .filter((s) => Boolean(s.url))
                  .map((social) => (
                    <a
                      key={social.label}
                      href={social.url}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-sm border border-white/10 bg-white/[0.02] px-3.5 py-2 text-xs font-medium text-zinc-300 transition-colors hover:border-accent/50 hover:text-accent"
                    >
                      <span>{social.label}</span>
                      <ArrowUpRight className="h-3.5 w-3.5" />
                    </a>
                  ))}
              </div>
            </div>
          </div>

          {/* Right: Interactive Project Inquiry Form */}
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-40px' }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7"
          >
            <div className="surface-card rounded-sm p-6 sm:p-9">
              {submitted ? (
                <div className="flex flex-col items-start py-6">
                  <div className="flex h-12 w-12 items-center justify-center rounded-sm border border-accent/40 bg-accent/10 text-accent">
                    <Check className="h-6 w-6" />
                  </div>
                  <h3 className="mt-5 font-display text-2xl font-medium text-zinc-100">
                    Inquiry Ready to Send
                  </h3>
                  <p className="mt-2.5 max-w-lg text-sm leading-relaxed text-zinc-400">
                    Thank you, <span className="text-zinc-100">{formData.name}</span>. Your project
                    details for <span className="text-zinc-100">{formData.projectType}</span> are
                    prepared. Because this static portfolio runs without a live mail server yet,
                    click below to open your email app pre-filled or message directly on WhatsApp.
                  </p>

                  <div className="mt-7 flex flex-wrap gap-3">
                    <a
                      href={buildMailtoHref()}
                      className="inline-flex items-center gap-2 rounded-sm bg-accent px-5 py-3 text-sm font-semibold text-[#070709] transition-colors hover:bg-[#d5ff56]"
                    >
                      <Mail className="h-4 w-4" />
                      <span>Open in Email App</span>
                    </a>
                    <a
                      href={whatsappUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-2 rounded-sm border border-white/15 bg-white/[0.03] px-5 py-3 text-sm font-medium text-zinc-100 transition-colors hover:border-accent/50 hover:text-accent"
                    >
                      <MessageCircle className="h-4 w-4" />
                      <span>Message on WhatsApp</span>
                    </a>
                    <button
                      type="button"
                      onClick={() => {
                        setSubmitted(false);
                        setFormData({
                          name: '',
                          email: '',
                          projectType: 'Full-Stack Web Application',
                          budget: BUDGET_RANGES[0],
                          message: '',
                        });
                      }}
                      className="px-3 py-3 font-mono text-[11px] uppercase tracking-[0.12em] text-zinc-500 transition-colors hover:text-zinc-200"
                    >
                      Send another
                    </button>
                  </div>
                </div>
              ) : (
                <form onSubmit={handleSubmit} noValidate className="space-y-5">
                  <div className="border-b border-white/[0.06] pb-4">
                    <h3 className="font-display text-xl font-medium text-zinc-100">
                      Start a Project Inquiry
                    </h3>
                    <p className="mt-1 text-xs text-zinc-400">
                      Share a quick overview of what you want to build—no lengthy brief required.
                    </p>
                  </div>

                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-name"
                        className="mb-2 block font-mono text-[10px] uppercase tracking-[0.16em] text-zinc-400"
                      >
                        Your Name *
                      </label>
                      <input
                        id="contact-name"
                        name="name"
                        type="text"
                        required
                        value={formData.name}
                        onChange={handleChange}
                        placeholder="Alex Morgan"
                        className="w-full rounded-sm border border-white/10 bg-[#070709] px-4 py-3 text-sm text-zinc-100 placeholder-zinc-600 transition-colors focus:border-accent focus:outline-none"
                      />
                    </div>

                    <div>
                      <label
                        htmlFor="contact-email"
                        className="mb-2 block font-mono text-[10px] uppercase tracking-[0.16em] text-zinc-400"
                      >
                        Email Address *
                      </label>
                      <input
                        id="contact-email"
                        name="email"
                        type="email"
                        required
                        value={formData.email}
                        onChange={handleChange}
                        placeholder="alex@company.com"
                        className="w-full rounded-sm border border-white/10 bg-[#070709] px-4 py-3 text-sm text-zinc-100 placeholder-zinc-600 transition-colors focus:border-accent focus:outline-none"
                      />
                    </div>
                  </div>

                  <div className="grid gap-5 sm:grid-cols-2">
                    <div>
                      <label
                        htmlFor="contact-type"
                        className="mb-2 block font-mono text-[10px] uppercase tracking-[0.16em] text-zinc-400"
                      >
                        Project Type
                      </label>
                      <select
                        id="contact-type"
                        name="projectType"
                        value={formData.projectType}
                        onChange={handleChange}
                        className="w-full rounded-sm border border-white/10 bg-[#070709] px-4 py-3 text-sm text-zinc-100 transition-colors focus:border-accent focus:outline-none"
                      >
                        {PROJECT_TYPES.map((type) => (
                          <option key={type} value={type} className="bg-[#0C0D12]">
                            {type}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label
                        htmlFor="contact-budget"
                        className="mb-2 block font-mono text-[10px] uppercase tracking-[0.16em] text-zinc-400"
                      >
                        Budget Range (Optional)
                      </label>
                      <select
                        id="contact-budget"
                        name="budget"
                        value={formData.budget}
                        onChange={handleChange}
                        className="w-full rounded-sm border border-white/10 bg-[#070709] px-4 py-3 text-sm text-zinc-100 transition-colors focus:border-accent focus:outline-none"
                      >
                        {BUDGET_RANGES.map((range) => (
                          <option key={range} value={range} className="bg-[#0C0D12]">
                            {range}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div>
                    <label
                      htmlFor="contact-message"
                      className="mb-2 block font-mono text-[10px] uppercase tracking-[0.16em] text-zinc-400"
                    >
                      Project Details *
                    </label>
                    <textarea
                      id="contact-message"
                      name="message"
                      rows={5}
                      required
                      value={formData.message}
                      onChange={handleChange}
                      placeholder="Tell me about the product or workflow you'd like to build, key features, and your ideal timeline..."
                      className="w-full resize-none rounded-sm border border-white/10 bg-[#070709] px-4 py-3 text-sm leading-relaxed text-zinc-100 placeholder-zinc-600 transition-colors focus:border-accent focus:outline-none"
                    />
                  </div>

                  {error ? (
                    <p
                      role="alert"
                      className="rounded-sm border border-red-500/30 bg-red-500/10 px-4 py-2.5 text-xs text-red-300"
                    >
                      {error}
                    </p>
                  ) : null}

                  <div className="flex flex-col items-start justify-between gap-4 pt-2 sm:flex-row sm:items-center">
                    <MagneticButton
                      type="submit"
                      dataCursor="SEND"
                      className="w-full rounded-sm bg-accent px-7 py-3.5 text-sm font-semibold text-[#070709] transition-colors hover:bg-[#d5ff56] sm:w-auto"
                    >
                      <span>Send Project Inquiry</span>
                      <Send className="h-4 w-4" />
                    </MagneticButton>
                    <span className="font-mono text-[10px] uppercase tracking-[0.12em] text-zinc-500">
                      International inquiries welcome
                    </span>
                  </div>
                </form>
              )}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

export default ContactSection;
