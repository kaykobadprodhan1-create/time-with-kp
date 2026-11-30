import React from 'react';
import {
  BRAND_INFO,
  FOOTER_NAV_ITEMS,
  FOOTER_SOCIAL_LINKS,
} from '../config/platforms';

export const Footer: React.FC = () => {
  const handleSmoothScroll = (
    e: React.MouseEvent<HTMLAnchorElement>,
    id: string
  ) => {
    e.preventDefault();
    const target = document.getElementById(id);
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <footer className="bg-[#080808] border-t border-white/10 py-10 sm:py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-10 pb-12 border-b border-white/10">
          {/* Brand Signature */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-3.5">
              <img
                src={BRAND_INFO.artworkPath}
                alt="TIME WITH KP official logo"
                referrerPolicy="no-referrer"
                className="w-11 h-11 rounded-full object-cover border border-white/15 shrink-0"
              />
              <div>
                <p className="font-display text-lg font-bold tracking-tight text-white">
                  {BRAND_INFO.name}
                </p>
                <p className="text-sm text-[#00B8FF]">{BRAND_INFO.tagline}</p>
              </div>
            </div>
            <p className="text-sm text-[#A1A1AA] max-w-sm leading-relaxed">
              Where every emotion finds its melody.
            </p>
          </div>

          {/* Quick Navigation */}
          <div className="md:col-span-4 space-y-3">
            <p className="text-xs font-medium tracking-[0.12em] uppercase text-[#A1A1AA]">
              Navigation
            </p>
            <ul className="space-y-2 text-sm">
              {FOOTER_NAV_ITEMS.map((item) => (
                <li key={item.id}>
                  <a
                    href={`#${item.id}`}
                    onClick={(e) => handleSmoothScroll(e, item.id)}
                    className="text-white/80 hover:text-white transition-colors"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact & Socials */}
          <div className="md:col-span-3 space-y-4">
            <div className="space-y-2">
              <p className="text-xs font-medium tracking-[0.12em] uppercase text-[#A1A1AA]">
                Contact
              </p>
              <a
                href={`mailto:${BRAND_INFO.email}`}
                className="block text-sm text-white/85 hover:text-[#00B8FF] transition-colors"
              >
                {BRAND_INFO.email}
              </a>
              <a
                href={BRAND_INFO.canonicalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="block text-sm text-white/85 hover:text-[#00B8FF] transition-colors"
              >
                {BRAND_INFO.domain}
              </a>
            </div>

            <div className="space-y-2 pt-2">
              <p className="text-xs font-medium tracking-[0.12em] uppercase text-[#A1A1AA]">
                Social
              </p>
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 text-sm text-white/80">
                {FOOTER_SOCIAL_LINKS.map((social, idx) => (
                  <React.Fragment key={social.name}>
                    <a
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-[#00B8FF] transition-colors"
                    >
                      {social.name}
                    </a>
                    {idx < FOOTER_SOCIAL_LINKS.length - 1 && (
                      <span aria-hidden="true" className="text-white/25">
                        |
                      </span>
                    )}
                  </React.Fragment>
                ))}
              </div>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#A1A1AA]">
          <p>© 2026 TIME WITH KP. All Rights Reserved.</p>
          <p>Led by {BRAND_INFO.fullName}</p>
        </div>
      </div>
    </footer>
  );
};
