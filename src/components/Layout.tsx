import React, { useState } from 'react';
import { Menu, X, Phone, Calendar, Instagram } from 'lucide-react';
import { trackConversion } from '../lib/analytics';
import type { VenueSettings } from '../types/venue';
import { CookieConsent } from './CookieConsent';

interface LayoutProps {
  children: React.ReactNode;
  currentPath: string;
  onNavigate: (path: string) => void;
  settings: VenueSettings;
  breadcrumbs?: Array<{ label: string; path: string }>;
}

const PRIMARY_NAV = [
  { label: 'What’s On', path: '/whats-on' },
  { label: 'Live Music', path: '/live-music' },
  { label: 'Drinks', path: '/cocktails-and-drinks-menu' },
  { label: 'Private Hire', path: '/private-hire' },
  { label: 'Heritage', path: '/history-of-st-moritz' },
];

export const Layout: React.FC<LayoutProps> = ({
  children,
  currentPath,
  onNavigate,
  settings,
  breadcrumbs,
}) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [openCookieModal, setOpenCookieModal] = useState(false);

  const go = (e: React.MouseEvent, path: string) => {
    e.preventDefault();
    setMobileMenuOpen(false);
    onNavigate(path);
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#09090A] text-[#F2ECE1] pb-14 md:pb-0">
      {/* Top Bar Contract: strictly 3 zones separated by gap-8 */}
      <header className="sticky top-0 z-40 h-15 bg-[#09090A]/95 backdrop-blur-md border-b border-[#C8A252]/20">
        <div className="max-w-7xl mx-auto h-full px-6 flex items-center justify-between gap-8">
          {/* Zone 1: Single-element brand wordmark */}
          <a
            href="/"
            onClick={(e) => go(e, '/')}
            className="font-display text-lg md:text-xl tracking-[0.18em] uppercase text-[#C8A252] hover:text-[#E0C178] transition-colors whitespace-nowrap shrink-0"
          >
            St Moritz Soho
          </a>

          {/* Zone 2: 5 concise single-line nav links */}
          <nav aria-label="Primary navigation" className="hidden lg:flex items-center gap-6">
            {PRIMARY_NAV.map((item) => {
              const active = currentPath === item.path;
              return (
                <a
                  key={item.path}
                  href={item.path}
                  onClick={(e) => go(e, item.path)}
                  className={`text-sm transition-colors whitespace-nowrap shrink-0 py-1 border-b ${
                    active
                      ? 'text-[#F2ECE1] border-[#C8A252]'
                      : 'text-[#B4AA9B] border-transparent hover:text-[#F2ECE1] hover:border-[#C8A252]/50'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </nav>

          {/* Zone 3: 1 Primary Action + Mobile Menu Trigger */}
          <div className="flex items-center gap-3 shrink-0">
            <a
              href="/contact-and-directions"
              onClick={(e) => go(e, '/contact-and-directions')}
              className="hidden sm:inline-block bg-[#6E1423] hover:bg-[#8E1B2E] text-[#F2ECE1] px-4 py-2 text-xs font-medium tracking-wide transition-colors whitespace-nowrap shrink-0"
            >
              Book &amp; Enquire
            </a>
            <button
              type="button"
              aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
              aria-expanded={mobileMenuOpen}
              onClick={() => setMobileMenuOpen((v) => !v)}
              className="lg:hidden p-2 text-[#F2ECE1] hover:text-[#C8A252] cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Full Directory Drawer */}
      {mobileMenuOpen && (
        <div className="lg:hidden fixed inset-0 top-15 z-30 bg-[#09090A] overflow-y-auto px-6 py-8 border-t border-[#C8A252]/20">
          <nav aria-label="Mobile navigation" className="space-y-6">
            <div className="space-y-1">
              <p className="text-xs font-mono uppercase tracking-widest text-[#C8A252] pb-2">
                Programme &amp; Bar
              </p>
              {[
                { label: 'Home', path: '/' },
                { label: 'What’s On', path: '/whats-on' },
                { label: 'Live Music', path: '/live-music' },
                { label: 'DJs & Club Nights', path: '/djs-and-club-nights' },
                { label: 'Late-Night Bar Soho', path: '/late-night-bar-soho' },
                { label: 'Cocktails & Drinks Menu', path: '/cocktails-and-drinks-menu' },
                { label: 'Post-Theatre Drinks', path: '/post-theatre-drinks' },
              ].map((link) => (
                <a
                  key={link.path}
                  href={link.path}
                  onClick={(e) => go(e, link.path)}
                  className="block py-2.5 text-base border-b border-[#F2ECE1]/10 text-[#F2ECE1]"
                >
                  {link.label}
                </a>
              ))}
            </div>

            <div className="space-y-1">
              <p className="text-xs font-mono uppercase tracking-widest text-[#C8A252] pb-2">
                Private Hire &amp; Club
              </p>
              {[
                { label: 'Private Hire', path: '/private-hire' },
                { label: 'Birthday Parties', path: '/birthday-parties' },
                { label: 'Corporate Events', path: '/corporate-events' },
                { label: 'Christmas Parties', path: '/christmas-parties' },
                { label: 'Venue Hire for Promoters', path: '/venue-hire-for-promoters' },
                { label: 'Membership', path: '/membership' },
                { label: 'History of St Moritz', path: '/history-of-st-moritz' },
                { label: 'Gallery', path: '/gallery' },
                { label: 'Contact & Directions', path: '/contact-and-directions' },
                { label: 'Frequently Asked Questions', path: '/faq' },
              ].map((link) => (
                <a
                  key={link.path}
                  href={link.path}
                  onClick={(e) => go(e, link.path)}
                  className="block py-2.5 text-base border-b border-[#F2ECE1]/10 text-[#F2ECE1]"
                >
                  {link.label}
                </a>
              ))}
            </div>
          </nav>
        </div>
      )}

      {/* Breadcrumb Bar (non-home pages) */}
      {breadcrumbs && breadcrumbs.length > 1 && (
        <nav aria-label="Breadcrumb" className="border-b border-[#F2ECE1]/10 bg-[#121113]/60">
          <ol className="max-w-6xl mx-auto px-6 py-2.5 flex flex-wrap items-center gap-2 text-xs text-[#B4AA9B]">
            {breadcrumbs.map((crumb, idx) => {
              const isLast = idx === breadcrumbs.length - 1;
              return (
                <li key={crumb.path} className="flex items-center gap-2">
                  {idx > 0 && <span aria-hidden="true">/</span>}
                  {isLast ? (
                    <span className="text-[#F2ECE1]" aria-current="page">
                      {crumb.label}
                    </span>
                  ) : (
                    <a
                      href={crumb.path}
                      onClick={(e) => go(e, crumb.path)}
                      className="hover:text-[#C8A252] transition-colors"
                    >
                      {crumb.label}
                    </a>
                  )}
                </li>
              );
            })}
          </ol>
        </nav>
      )}

      <main className="flex-1">{children}</main>

      {/* Quiet Editorial Directory Footer */}
      <footer className="bg-[#09090A] border-t border-[#C8A252]/20 pt-16 pb-12">
        <div className="max-w-6xl mx-auto px-6 space-y-12">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
            <div className="space-y-4">
              <p className="font-display text-xl tracking-[0.16em] uppercase text-[#C8A252]">
                St Moritz Soho
              </p>
              <p className="text-xs text-[#B4AA9B] leading-relaxed">
                London’s historic underground nightclub, live music venue, and late-night cocktail bar
                at 159 Wardour Street, Soho, London W1F 8WL. Established 1960.
              </p>
              <p className="text-xs text-[#B4AA9B]/80 leading-relaxed">
                Note: St Moritz Soho operates the subterranean nightclub and bar independently from
                Meyhane restaurant on the ground floor.
              </p>
            </div>

            <div className="space-y-3">
              <h2 className="text-xs font-mono uppercase tracking-widest text-[#C8A252]">
                Programme &amp; Bar
              </h2>
              <ul className="space-y-2 text-xs text-[#B4AA9B]">
                {[
                  { label: 'What’s On', path: '/whats-on' },
                  { label: 'Live Music Soho', path: '/live-music' },
                  { label: 'DJs & Club Nights', path: '/djs-and-club-nights' },
                  { label: 'Late-Night Bar Soho', path: '/late-night-bar-soho' },
                  { label: 'Cocktails & Drinks Menu', path: '/cocktails-and-drinks-menu' },
                  { label: 'Post-Theatre Drinks', path: '/post-theatre-drinks' },
                ].map((item) => (
                  <li key={item.path}>
                    <a
                      href={item.path}
                      onClick={(e) => go(e, item.path)}
                      className="hover:text-[#F2ECE1] transition-colors"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-3">
              <h2 className="text-xs font-mono uppercase tracking-widest text-[#C8A252]">
                Private Hire &amp; Club
              </h2>
              <ul className="space-y-2 text-xs text-[#B4AA9B]">
                {[
                  { label: 'Private Hire Soho', path: '/private-hire' },
                  { label: 'Birthday Parties', path: '/birthday-parties' },
                  { label: 'Corporate Events', path: '/corporate-events' },
                  { label: 'Christmas Parties', path: '/christmas-parties' },
                  { label: 'Venue Hire for Promoters', path: '/venue-hire-for-promoters' },
                  { label: 'Membership', path: '/membership' },
                ].map((item) => (
                  <li key={item.path}>
                    <a
                      href={item.path}
                      onClick={(e) => go(e, item.path)}
                      className="hover:text-[#F2ECE1] transition-colors"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="space-y-3">
              <h2 className="text-xs font-mono uppercase tracking-widest text-[#C8A252]">
                Venue &amp; Visit
              </h2>
              <ul className="space-y-2 text-xs text-[#B4AA9B]">
                {[
                  { label: 'History of St Moritz', path: '/history-of-st-moritz' },
                  { label: 'Gallery', path: '/gallery' },
                  { label: 'Contact & Directions', path: '/contact-and-directions' },
                  { label: 'Frequently Asked Questions', path: '/faq' },
                ].map((item) => (
                  <li key={item.path}>
                    <a
                      href={item.path}
                      onClick={(e) => go(e, item.path)}
                      className="hover:text-[#F2ECE1] transition-colors"
                    >
                      {item.label}
                    </a>
                  </li>
                ))}
                {settings.telephone && (
                  <li className="pt-1">
                    <a
                      href={`tel:${settings.telephone.replace(/\s+/g, '')}`}
                      onClick={() => trackConversion('telephone_click', currentPath)}
                      className="font-mono text-[#F2ECE1] hover:text-[#C8A252]"
                    >
                      {settings.telephone}
                    </a>
                  </li>
                )}
                <li>
                  <a
                    href="https://www.instagram.com/stmoritzsoho/"
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => trackConversion('instagram_click', currentPath)}
                    className="inline-flex items-center gap-1.5 hover:text-[#C8A252]"
                  >
                    <Instagram className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>{settings.instagramHandle || '@stmoritzsoho'}</span>
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="border-t border-[#F2ECE1]/10 pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#B4AA9B]/75">
            <p>© {new Date().getFullYear()} St Moritz Soho · 159 Wardour Street, London W1F 8WL</p>
            <div className="flex flex-wrap items-center gap-5">
              <button
                type="button"
                onClick={() => setOpenCookieModal(true)}
                className="hover:text-[#F2ECE1] transition-colors cursor-pointer"
              >
                Cookie Preferences
              </button>
              <a
                href="/admin"
                rel="nofollow"
                onClick={(e) => go(e, '/admin')}
                className="hover:text-[#F2ECE1] transition-colors"
              >
                Management
              </a>
            </div>
          </div>
        </div>
      </footer>

      {/* Mobile Persistent Booking Bar (48px height; 60px top + 48px bottom = 108px < 15% cap) */}
      <div className="md:hidden fixed bottom-0 left-0 right-0 z-40 h-12 bg-[#121113]/95 backdrop-blur-md border-t border-[#C8A252]/30 grid grid-cols-3 divide-x divide-[#F2ECE1]/10">
        <a
          href="/whats-on"
          onClick={(e) => go(e, '/whats-on')}
          className="flex items-center justify-center gap-1.5 text-xs font-medium text-[#F2ECE1] whitespace-nowrap"
        >
          <Calendar className="w-3.5 h-3.5 text-[#C8A252]" aria-hidden="true" />
          <span>What’s On</span>
        </a>
        <a
          href="/contact-and-directions"
          onClick={(e) => go(e, '/contact-and-directions')}
          className="flex items-center justify-center bg-[#6E1423] text-xs font-medium text-[#F2ECE1] whitespace-nowrap"
        >
          Book Now
        </a>
        <a
          href={`tel:${(settings.telephone || '+442077343324').replace(/\s+/g, '')}`}
          onClick={() => trackConversion('telephone_click', currentPath)}
          className="flex items-center justify-center gap-1.5 text-xs font-medium text-[#F2ECE1] whitespace-nowrap"
        >
          <Phone className="w-3.5 h-3.5 text-[#C8A252]" aria-hidden="true" />
          <span>Call</span>
        </a>
      </div>

      <CookieConsent forceOpen={openCookieModal} onCloseForce={() => setOpenCookieModal(false)} />
    </div>
  );
};
