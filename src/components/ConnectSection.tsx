import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight, Check, Copy, Mail } from 'lucide-react';
import {
  ADDITIONAL_PLATFORMS,
  BRAND_INFO,
  FEATURED_PLATFORMS,
} from '../config/platforms';
import { PlatformLogo, WhatsAppLogo } from './PlatformLogos';

export const ConnectSection: React.FC = () => {
  const [copiedEmail, setCopiedEmail] = useState(false);

  const activeProfiles = [
    ...FEATURED_PLATFORMS,
    ...ADDITIONAL_PLATFORMS.filter((platform) => Boolean(platform.url)),
  ];

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(BRAND_INFO.email);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2200);
    } catch {
      // Clipboard API may be unavailable in restricted frames; mailto still works directly
    }
  };

  return (
    <section
      id="contact"
      className="py-12 sm:py-16 bg-[#080808] border-t border-white/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="rounded-2xl bg-[#151515] border border-white/10 p-8 sm:p-12 lg:p-16"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-start">
            {/* Left: Primary Connection Actions */}
            <div className="lg:col-span-7 space-y-7">
              <div className="space-y-4">
                <p className="text-xs font-medium tracking-[0.14em] uppercase text-[#00B8FF]">
                  Direct Communication
                </p>
                <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white leading-[1.06] [text-wrap:balance]">
                  LET'S CONNECT
                </h2>
                <p className="text-base sm:text-lg text-[#A1A1AA] max-w-xl leading-relaxed">
                  For collaborations, business inquiries, creative partnerships or simply to
                  connect, feel free to reach out.
                </p>
              </div>

              {/* Prominent WhatsApp & Email Buttons */}
              <div className="flex flex-wrap items-center gap-4 pt-2">
                <a
                  href={BRAND_INFO.whatsappUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="min-h-[50px] px-7 py-3.5 rounded-lg bg-[#25D366] hover:bg-[#2EE070] text-[#080808] font-bold text-xs sm:text-sm tracking-[0.08em] uppercase inline-flex items-center gap-3 whitespace-nowrap shrink-0 transition-colors duration-200"
                >
                  <WhatsAppLogo className="w-5 h-5 shrink-0" />
                  <span>WHATSAPP US</span>
                </a>

                <a
                  href={`mailto:${BRAND_INFO.email}`}
                  className="min-h-[50px] px-7 py-3.5 rounded-lg bg-[#080808] hover:bg-[#1E1E1E] border border-white/20 hover:border-[#00B8FF] text-white font-semibold text-xs sm:text-sm tracking-[0.08em] uppercase inline-flex items-center gap-3 whitespace-nowrap shrink-0 transition-colors duration-200"
                >
                  <Mail className="w-4 h-4 text-[#00B8FF] shrink-0" aria-hidden="true" />
                  <span>EMAIL US</span>
                </a>
              </div>

              {/* Official Social & Streaming Profile Links */}
              <div className="pt-6 border-t border-white/10 space-y-4">
                <p className="text-xs font-medium tracking-[0.12em] uppercase text-[#A1A1AA]">
                  Official Profiles
                </p>
                <div className="flex flex-wrap items-center gap-3">
                  {activeProfiles.map((profile) => (
                    <a
                      key={profile.id}
                      href={profile.url!}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="min-h-[42px] px-4 py-2 rounded-lg bg-[#080808] border border-white/10 hover:border-white/30 text-xs font-medium text-white inline-flex items-center gap-2.5 transition-colors duration-200 whitespace-nowrap"
                    >
                      <span style={{ color: profile.accentColor }}>
                        <PlatformLogo id={profile.id} className="w-4 h-4" />
                      </span>
                      <span>{profile.name}</span>
                      <ArrowUpRight className="w-3.5 h-3.5 text-[#A1A1AA]" aria-hidden="true" />
                    </a>
                  ))}
                </div>
              </div>
            </div>

            {/* Right: Official Contact Information */}
            <div className="lg:col-span-5 rounded-xl bg-[#080808] border border-white/10 p-6 sm:p-8 space-y-6">
              <p className="text-xs font-medium tracking-[0.12em] uppercase text-[#A1A1AA]">
                Official Contact Information
              </p>

              <dl className="divide-y divide-white/10">
                <div className="py-4 first:pt-0 space-y-1">
                  <dt className="text-xs text-[#A1A1AA]">Brand</dt>
                  <dd className="font-display text-base font-semibold text-white">
                    {BRAND_INFO.name}
                  </dd>
                </div>

                <div className="py-4 space-y-1.5">
                  <dt className="text-xs text-[#A1A1AA]">Email</dt>
                  <dd className="flex flex-wrap items-center justify-between gap-2">
                    <a
                      href={`mailto:${BRAND_INFO.email}`}
                      className="text-sm sm:text-base font-medium text-white hover:text-[#00B8FF] transition-colors whitespace-nowrap"
                    >
                      {BRAND_INFO.email}
                    </a>
                    <button
                      type="button"
                      onClick={handleCopyEmail}
                      aria-label="Copy official email address"
                      className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md bg-[#151515] hover:bg-[#1F1F1F] border border-white/10 text-xs text-[#A1A1AA] hover:text-white transition-colors shrink-0 cursor-pointer"
                    >
                      {copiedEmail ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-[#00B8FF]" aria-hidden="true" />
                          <span className="text-[#00B8FF]">Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5" aria-hidden="true" />
                          <span>Copy</span>
                        </>
                      )}
                    </button>
                  </dd>
                </div>

                <div className="py-4 last:pb-0 space-y-1">
                  <dt className="text-xs text-[#A1A1AA]">Website</dt>
                  <dd>
                    <a
                      href={BRAND_INFO.canonicalUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-base font-medium text-white hover:text-[#00B8FF] transition-colors"
                    >
                      {BRAND_INFO.domain}
                    </a>
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
