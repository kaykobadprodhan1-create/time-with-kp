import React from 'react';
import { motion } from 'motion/react';
import { ArrowUpRight } from 'lucide-react';
import {
  ADDITIONAL_PLATFORMS,
  FEATURED_PLATFORMS,
  MusicPlatform,
} from '../config/platforms';
import { PlatformLogo } from './PlatformLogos';

const FeaturedPlatformCard: React.FC<{ platform: MusicPlatform; index: number }> = ({
  platform,
  index,
}) => {
  const isSpotify = platform.id === 'spotify';
  const shortDescription = isSpotify ? 'Stream our music' : 'Watch official videos';
  const shortCta = isSpotify ? 'LISTEN NOW' : 'WATCH NOW';

  return (
    <motion.a
      href={platform.url}
      target="_blank"
      rel="noopener noreferrer"
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{ duration: 0.5, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
      whileHover={{ y: -4 }}
      whileTap={{ scale: 0.99 }}
      className="group relative flex flex-col justify-between p-5 sm:p-8 rounded-2xl bg-[#161618] border border-white/10 hover:border-white/25 transition-colors duration-200 overflow-hidden"
    >
      {/* Subtle animated brand glow */}
      <motion.div
        aria-hidden="true"
        animate={{ opacity: [0.08, 0.16, 0.08], scale: [1, 1.08, 1] }}
        transition={{
          duration: 4,
          repeat: Infinity,
          delay: index * 0.8,
          ease: 'easeInOut',
        }}
        className="pointer-events-none absolute -top-16 -right-16 w-44 h-44 rounded-full blur-3xl group-hover:opacity-30 transition-opacity duration-300"
        style={{ backgroundColor: platform.accentColor }}
      />

      <div className="relative z-10 space-y-4 sm:space-y-5">
        {/* Animated Featured Platform Logo */}
        <div className="relative inline-flex items-center justify-center">
          <motion.span
            aria-hidden="true"
            animate={{ scale: [1, 1.35, 1], opacity: [0.35, 0, 0.35] }}
            transition={{
              duration: 2.8,
              repeat: Infinity,
              delay: index * 0.6,
              ease: 'easeInOut',
            }}
            className="pointer-events-none absolute inset-0 rounded-full blur-sm"
            style={{ backgroundColor: platform.accentColor }}
          />
          <motion.div
            animate={{ y: [0, -4, 0], scale: [1, 1.07, 1] }}
            transition={{
              duration: 2.8,
              repeat: Infinity,
              delay: index * 0.6,
              ease: 'easeInOut',
            }}
            className="relative transition-transform duration-200 group-hover:scale-110 group-hover:-rotate-3"
            style={{ color: platform.accentColor }}
          >
            <PlatformLogo id={platform.id} className="w-8 h-8 sm:w-10 sm:h-10" />
          </motion.div>
        </div>

        <div className="space-y-1.5">
          <h3 className="font-display text-xl sm:text-2xl font-bold tracking-tight text-white">
            {platform.name}
          </h3>
          <p className="text-xs sm:text-sm text-[#A1A1AA] leading-relaxed">
            {shortDescription}
          </p>
        </div>
      </div>

      <div className="relative z-10 mt-5 sm:mt-7 space-y-3 sm:space-y-4">
        {/* Clean unboxed Featured label */}
        <p
          className="text-xs font-medium tracking-[0.06em]"
          style={{ color: isSpotify ? '#34D399' : '#F87171' }}
        >
          Featured
        </p>

        <div
          className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-bold tracking-[0.08em] uppercase whitespace-nowrap"
          style={{ color: platform.accentColor }}
        >
          <span>{shortCta}</span>
          <ArrowUpRight
            className="w-4 h-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            aria-hidden="true"
          />
        </div>
      </div>
    </motion.a>
  );
};

const MorePlatformTile: React.FC<{ platform: MusicPlatform; index: number }> = ({
  platform,
  index,
}) => {
  return (
    <motion.a
      href={platform.url}
      target="_blank"
      rel="noopener noreferrer"
      initial={{ opacity: 0, y: 14, scale: 0.97 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{
        duration: 0.45,
        delay: 0.08 + index * 0.06,
        ease: [0.16, 1, 0.3, 1],
      }}
      whileHover={{ y: -3, scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      className="group relative flex flex-col items-center justify-center text-center gap-2.5 sm:gap-3 px-3 py-5 sm:px-5 sm:py-6 rounded-xl bg-[#111113] hover:bg-[#161619] border border-white/10 hover:border-white/25 transition-colors duration-200"
    >
      {/* Animated Platform Logo */}
      <div className="relative flex items-center justify-center">
        <motion.span
          aria-hidden="true"
          animate={{ scale: [0.95, 1.35, 0.95], opacity: [0, 0.22, 0] }}
          transition={{
            duration: 3.2,
            repeat: Infinity,
            delay: index * 0.35,
            ease: 'easeInOut',
          }}
          className="pointer-events-none absolute w-8 h-8 rounded-full blur-md"
          style={{ backgroundColor: platform.accentColor }}
        />
        <motion.div
          animate={{ y: [0, -3, 0], scale: [1, 1.08, 1] }}
          transition={{
            duration: 3.2,
            repeat: Infinity,
            delay: index * 0.35,
            ease: 'easeInOut',
          }}
          className="relative text-white group-hover:scale-115 transition-transform duration-200"
        >
          <span
            className="block transition-colors duration-200 group-hover:opacity-0"
            aria-hidden="true"
          >
            <PlatformLogo id={platform.id} className="w-6 h-6 sm:w-7 sm:h-7" />
          </span>
          <span
            className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-200"
            style={{ color: platform.accentColor }}
            aria-hidden="true"
          >
            <PlatformLogo id={platform.id} className="w-6 h-6 sm:w-7 sm:h-7" />
          </span>
        </motion.div>
      </div>

      <span className="font-display text-xs sm:text-sm font-medium text-white/90 group-hover:text-white transition-colors leading-tight">
        {platform.name}
      </span>
    </motion.a>
  );
};

export const PlatformsSection: React.FC = () => {
  return (
    <section
      id="music-platforms"
      className="py-12 sm:py-16 bg-[#080808] border-t border-white/10"
    >
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.55, ease: [0.16, 1, 0.3, 1] }}
          className="rounded-3xl bg-[#0D0D0F] border border-white/10 p-5 sm:p-10 lg:p-12"
        >
          {/* Centered Header */}
          <div className="text-center max-w-2xl mx-auto space-y-2.5">
            <h2 className="font-display text-2xl sm:text-4xl lg:text-[2.75rem] font-bold tracking-tight text-white leading-tight [text-wrap:balance]">
              DISCOVER OUR MUSIC
            </h2>
            <p className="text-sm sm:text-base text-[#A1A1AA] leading-relaxed">
              Listen to Time with KP on your favourite platforms.
            </p>
          </div>

          {/* Featured Side-by-Side Platforms: Spotify & YouTube */}
          <div className="mt-7 sm:mt-9 grid grid-cols-2 gap-3.5 sm:gap-6">
            {FEATURED_PLATFORMS.map((platform, idx) => (
              <FeaturedPlatformCard key={platform.id} platform={platform} index={idx} />
            ))}
          </div>

          {/* Subtle Divider */}
          <div className="my-7 sm:my-9 border-t border-white/10" />

          {/* More Platforms */}
          <div className="space-y-4 sm:space-y-5">
            <h3 className="font-display text-lg sm:text-xl font-semibold tracking-tight text-white">
              More platforms
            </h3>

            <div className="grid grid-cols-2 min-[380px]:grid-cols-3 gap-3 sm:gap-4">
              {ADDITIONAL_PLATFORMS.map((platform, idx) => (
                <MorePlatformTile key={platform.id} platform={platform} index={idx} />
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
};
