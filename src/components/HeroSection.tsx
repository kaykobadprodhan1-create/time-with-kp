import React, { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowDownRight, Play } from 'lucide-react';
import { BRAND_INFO } from '../config/platforms';

export const HeroSection: React.FC = () => {
  const [bannerError, setBannerError] = useState(false);

  const scrollToPlatforms = () => {
    const el = document.getElementById('music-platforms');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <section
      id="home"
      className="relative pt-24 pb-10 sm:pt-28 sm:pb-14 overflow-hidden bg-[#080808]"
    >
      {/* Subtle atmospheric dark radial backdrop */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 overflow-hidden"
      >
        <div className="absolute -top-40 right-[-8%] w-[600px] h-[600px] rounded-full bg-[#00B8FF]/[0.06] blur-[140px]" />
        <div className="absolute bottom-[-18%] left-[-10%] w-[500px] h-[500px] rounded-full bg-white/[0.025] blur-[120px]" />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full space-y-8 sm:space-y-10">
        {/* Top Editorial Typography & CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.65, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-3xl space-y-6"
        >
          <p className="text-xs sm:text-sm font-medium tracking-[0.14em] uppercase text-[#A1A1AA]">
            Independent Artist
          </p>

          <div className="space-y-3">
            <h1
              className="font-display font-extrabold tracking-tight text-white leading-[0.94] [text-wrap:balance]"
              style={{ fontSize: 'clamp(2.85rem, 6.2vw, 5.25rem)' }}
            >
              {BRAND_INFO.name}
            </h1>
            <p className="font-display text-xl sm:text-2xl lg:text-[1.75rem] font-medium tracking-tight text-[#00B8FF]">
              {BRAND_INFO.tagline}
            </p>
          </div>

          <p className="text-base sm:text-lg text-[#A1A1AA] max-w-xl leading-relaxed">
            {BRAND_INFO.supportingStatement}
          </p>

          {/* Primary & Secondary Actions */}
          <div className="flex flex-wrap items-center gap-4 pt-1">
            <button
              type="button"
              onClick={scrollToPlatforms}
              className="min-h-[48px] px-7 py-3.5 rounded-lg bg-[#00B8FF] hover:bg-[#33C7FF] text-[#080808] font-semibold text-xs sm:text-sm tracking-[0.08em] uppercase inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 transition-colors duration-200 cursor-pointer"
            >
              <span>EXPLORE MUSIC</span>
              <ArrowDownRight className="w-4 h-4" aria-hidden="true" />
            </button>

            <a
              href={BRAND_INFO.youtubeChannelUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="min-h-[48px] px-7 py-3.5 rounded-lg bg-[#151515] hover:bg-[#1E1E1E] border border-white/15 hover:border-white/35 text-white font-semibold text-xs sm:text-sm tracking-[0.08em] uppercase inline-flex items-center gap-2.5 whitespace-nowrap shrink-0 transition-colors duration-200"
            >
              <Play className="w-3.5 h-3.5 fill-current text-[#00B8FF]" aria-hidden="true" />
              <span>WATCH ON YOUTUBE</span>
            </a>
          </div>
        </motion.div>

        {/* 16:8 Banner Section */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.75, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="w-full"
        >
          <div className="rounded-2xl bg-[#151515] border border-white/12 p-2 sm:p-3 shadow-2xl">
            <div className="relative aspect-[16/8] w-full overflow-hidden rounded-xl bg-[#04102E] flex items-center justify-center">
              {/* Subtle flanking acoustic lines inside the 16:8 canvas */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(0,184,255,0.10)_0%,rgba(4,16,46,0.92)_58%,#080808_100%)]"
              />

              {!bannerError ? (
                <img
                  src={BRAND_INFO.bannerPath}
                  alt="TIME WITH KP — Official artist banner artwork featuring Kaykobad Prodhan singing into a studio microphone"
                  referrerPolicy="no-referrer"
                  onError={() => setBannerError(true)}
                  className="relative z-10 h-full w-auto max-w-full object-contain select-none"
                />
              ) : (
                <div className="relative z-10 w-full h-full flex flex-col items-center justify-center p-8 text-center">
                  <span className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-white">
                    {BRAND_INFO.name}
                  </span>
                  <span className="mt-2 text-sm text-[#A1A1AA]">
                    {BRAND_INFO.tagline}
                  </span>
                </div>
              )}

              {/* Edge blend vignette */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 z-20 shadow-[inset_0_0_60px_rgba(8,8,8,0.55)]"
              />
            </div>

            <div className="mt-3 px-2 flex items-center justify-between gap-4 text-xs text-[#A1A1AA]">
              <span className="font-medium text-white/90">{BRAND_INFO.fullName}</span>
              <span aria-hidden="true" className="text-white/25">/</span>
              <span>{BRAND_INFO.domain}</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
