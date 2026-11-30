import React from 'react';
import { motion } from 'motion/react';
import { BRAND_INFO } from '../config/platforms';

const CREATIVE_CREDITS = [
  { role: 'Artist / Music Brand', value: BRAND_INFO.name },
  {
    role: 'Original Lyrics, Tunes & Concepts',
    value: BRAND_INFO.creativeCreditsName,
  },
] as const;

export const VisionSection: React.FC = () => {
  return (
    <section
      id="vision"
      className="py-12 sm:py-16 bg-[#080808] border-t border-white/10"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start"
        >
          {/* Left: Brand Philosophy Statement */}
          <div className="lg:col-span-7 space-y-8">
            <div>
              <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl font-bold tracking-tight text-white leading-[1.06] [text-wrap:balance]">
                THE VISION BEHIND THE MUSIC
              </h2>
            </div>

            <div className="space-y-6 text-base sm:text-lg leading-[1.8] text-[#A1A1AA] max-w-[62ch]">
              <p className="text-xl sm:text-2xl font-display font-medium text-white leading-snug tracking-tight">
                Music is more than sound. It is an expression of emotions, memories, stories
                and moments that words alone cannot describe.
              </p>
              <p>
                TIME WITH KP brings together poetic lyrics, soulful melodies and cinematic
                concepts to create original musical experiences.
              </p>
              <p className="text-white/90">
                Each creation begins with an emotion and becomes a story through music.
              </p>
            </div>
          </div>

          {/* Right: Minimalist Editorial Monograph & Creative Credits */}
          <div className="lg:col-span-5">
            <div className="rounded-2xl bg-[#151515] border border-white/10 p-7 sm:p-9 space-y-8">
              {/* Minimalist Vinyl Sleeve Graphic */}
              <div className="flex items-center justify-between gap-4 pb-6 border-b border-white/10">
                <div>
                  <p className="text-xs font-medium tracking-[0.12em] uppercase text-[#A1A1AA]">
                    Creative Credits
                  </p>
                  <p className="mt-1 font-display text-xl font-bold tracking-tight text-white">
                    {BRAND_INFO.name}
                  </p>
                </div>

                {/* Animated Minimalist Vinyl Disc SVG */}
                <div className="relative w-16 h-16 shrink-0 flex items-center justify-center">
                  {/* Expanding acoustic ripple */}
                  <motion.span
                    aria-hidden="true"
                    animate={{ scale: [0.55, 1.25], opacity: [0.6, 0] }}
                    transition={{
                      duration: 2.6,
                      repeat: Infinity,
                      ease: 'easeOut',
                    }}
                    className="pointer-events-none absolute inset-0 rounded-full border border-[#00B8FF]/60"
                  />

                  <motion.svg
                    viewBox="0 0 72 72"
                    className="w-16 h-16 shrink-0"
                    fill="none"
                    aria-hidden="true"
                    animate={{ rotate: 360 }}
                    transition={{
                      duration: 10,
                      repeat: Infinity,
                      ease: 'linear',
                    }}
                  >
                    {/* Base vinyl grooves */}
                    <circle cx="36" cy="36" r="34" stroke="rgba(255,255,255,0.22)" strokeWidth="1" />
                    <circle
                      cx="36"
                      cy="36"
                      r="34"
                      stroke="rgba(0,184,255,0.45)"
                      strokeWidth="1.25"
                      strokeDasharray="18 54 12 40"
                      strokeLinecap="round"
                    />
                    <circle cx="36" cy="36" r="27" stroke="rgba(255,255,255,0.12)" strokeWidth="1" />
                    <circle
                      cx="36"
                      cy="36"
                      r="27"
                      stroke="rgba(255,255,255,0.38)"
                      strokeWidth="1"
                      strokeDasharray="24 62"
                      strokeLinecap="round"
                    />
                    <circle cx="36" cy="36" r="20" stroke="rgba(255,255,255,0.14)" strokeWidth="1" />
                    <circle
                      cx="36"
                      cy="36"
                      r="20"
                      stroke="rgba(0,184,255,0.35)"
                      strokeWidth="1"
                      strokeDasharray="10 38"
                      strokeLinecap="round"
                    />
                  </motion.svg>

                  {/* Pulsing Electric Blue Center Ring & Spindle */}
                  <motion.svg
                    viewBox="0 0 72 72"
                    className="pointer-events-none absolute inset-0 w-16 h-16"
                    fill="none"
                    aria-hidden="true"
                    animate={{ scale: [1, 1.07, 1] }}
                    transition={{
                      duration: 2.6,
                      repeat: Infinity,
                      ease: 'easeInOut',
                    }}
                  >
                    <circle cx="36" cy="36" r="11" fill="#080808" stroke="#00B8FF" strokeWidth="1.75" />
                    <circle cx="36" cy="36" r="2.5" fill="#FFFFFF" />
                  </motion.svg>
                </div>
              </div>

              <dl className="divide-y divide-white/10">
                {CREATIVE_CREDITS.map((credit) => (
                  <div key={credit.role} className="py-4 first:pt-0 last:pb-0 space-y-1">
                    <dt className="text-xs font-medium tracking-[0.08em] uppercase text-[#A1A1AA]">
                      {credit.role}
                    </dt>
                    <dd className="font-display text-base sm:text-lg font-semibold text-white">
                      {credit.value}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
