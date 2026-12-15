import React, { useState } from 'react';
import { Menu, X, Calendar } from 'lucide-react';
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
  { label: 'Membership', path: '/membership' },
  { label: 'Heritage', path: '/history-of-st-moritz' },
];

export const Layout: React.FC<LayoutProps> = ({
  children,
  currentPath,
  onNavigate,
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
      {/* Top Bar Contract: strictly 3 zones separated cleanly */}
      <header className="sticky top-0 z-40 h-15 bg-[#09090A]/95 backdrop-blur-md border-b border-[#C8A252]/20">
        <div className="max-w-7xl mx-auto h-full px-6 flex items-center justify-between gap-6">
          {/* Zone 1: Brand wordmark */}
          <a
            href="/"
            onClick={(e) => go(e, '/')}
            className="font-display text-lg md:text-xl tracking-[0.18em] uppercase text-[#C8A252] hover:text-[#E0C178] transition-colors whitespace-nowrap shrink-0"
          >
            St Moritz Soho
          </a>

          {/* Zone 2: Concise single-line nav links */}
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

          {/* Zone 3: Direct Primary Actions + Mobile Menu Trigger */}
          <div className="flex items-center gap-2.5 shrink-0">
            <a
              href="/private-hire"
              onClick={(e) => go(e, '/private-hire')}
              className="hidden sm:inline-block border border-[#C8A252]/50 hover:border-[#C8A252] text-[#F2ECE1] px-3.5 py-2 text-xs font-medium tracking-wide transition-colors whitespace-nowrap shrink-0"
            >
              Hire the Venue
            </a>
            <a
              href="/request-a-table"
              onClick={(e) => go(e, '/request-a-table')}
              className="hidden sm:inline-block bg-[#6E1423] hover:bg-[#8E1B2E] text-[#F2ECE1] px-4 py-2 text-xs font-medium tracking-wide transition-colors whitespace-nowrap shrink-0"
            >
              Request a Table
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
            <div className="grid grid-cols-1 gap-2.5">
              <a
                href="/whats-on"
                onClick={(e) => go(e, '/whats-on')}
                className="border border-[#F2ECE1]/20 px-4 py-3 text-sm font-medium text-center text-[#F2ECE1]"
              >
                What’s On
              </a>
              <a
                href="/request-a-table"
                onClick={(e) => go(e, '/request-a-table')}
                className="bg-[#6E1423] px-4 py-3 text-sm font-medium text-center text-[#F2ECE1]"
              >
                Request a Table
              </a>
              <a
                href="/private-hire"
                onClick={(e) => go(e, '/private-hire')}
                className="border border-[#C8A252]/50 px-4 py-3 text-sm font-medium text-center text-[#C8A252]"
              >
                Hire the Venue
              </a>
            </div>

            <div className="space-y-1">
              <p className="text-xs font-mono uppercase tracking-widest text-[#C8A252] pb-2">
                Programme &amp; Bar
              </p>
              {[
                { label: 'Home', path: '/' },
                { label: 'Live Music', path: '/live-music' },
                { label: 'DJs & Club Nights', path: '/djs-and-club-nights' },
                { label: 'Late-Night Bar Soho', path: '/late-night-bar-soho' },
                { label: 'Cocktails & Drinks', path: '/cocktails-and-drinks-menu' },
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
                { label: 'Birthday Parties', path: '/birthday-parties' },
                { label: 'Corporate Events', path: '/corporate-events' },
                { label: 'Christmas Parties', path: '/christmas-parties' },
                { label: 'Promoters & Curators', path: '/venue-hire-for-promoters' },
                { label: 'Membership', path: '/membership' },
                { label: 'Member Access', path: '/member/login' },
                { label: 'Heritage Since 1960', path: '/history-of-st-moritz' },
                { label: 'Inside St Moritz Soho', path: '/gallery' },
                { label: 'Contact & Enquiries', path: '/contact-and-directions' },
                { label: 'Frequently Asked Questions', path: '/faq' },
                { label: 'Careers', path: '/careers' },
                { label: 'Privacy Notice', path: '/privacy' },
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

      {/* Editorial Directory Footer (no public admin link) */}
      <footer className="bg-[#09090A] border-t border-[#C8A252]/20 pt-14 pb-12">
        <div className="max-w-6xl mx-auto px-6 space-y-12">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
            <div className="space-y-4">
              <p className="font-display text-xl tracking-[0.16em] uppercase text-[#C8A252]">
                St Moritz Soho
              </p>
              <p className="text-xs text-[#B4AA9B] leading-relaxed">
                Beneath Wardour Street, Soho, London W1. Established 1960. Live music, cocktails,
                and late nights.
              </p>
              <p className="text-xs text-[#B4AA9B]/80">A discreet venue. A living legacy.</p>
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
                  { label: 'Cocktails & Drinks', path: '/cocktails-and-drinks-menu' },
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
                Bookings &amp; Hire
              </h2>
              <ul className="space-y-2 text-xs text-[#B4AA9B]">
                {[
                  { label: 'Request a Table', path: '/request-a-table' },
                  { label: 'Hire the Venue', path: '/private-hire' },
                  { label: 'Birthday Parties', path: '/birthday-parties' },
                  { label: 'Corporate Events', path: '/corporate-events' },
                  { label: 'Christmas Parties', path: '/christmas-parties' },
                  { label: 'Promoters & Curators', path: '/venue-hire-for-promoters' },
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
                Club &amp; Legal
              </h2>
              <ul className="space-y-2 text-xs text-[#B4AA9B]">
                {[
                  { label: 'Membership', path: '/membership' },
                  { label: 'Member Access', path: '/member/login' },
                  { label: 'Heritage Since 1960', path: '/history-of-st-moritz' },
                  { label: 'Contact & Enquiries', path: '/contact-and-directions' },
                  { label: 'FAQ', path: '/faq' },
                  { label: 'Careers', path: '/careers' },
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
          </div>

          <div className="border-t border-[#F2ECE1]/10 pt-6 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 text-xs text-[#B4AA9B]/75">
            <p>© {new Date().getFullYear()} St Moritz Soho · Wardour Street, Soho, London W1</p>
            <div className="flex flex-wrap items-center gap-5">
              <a
                href="/privacy"
                onClick={(e) => go(e, '/privacy')}
                className="hover:text-[#F2ECE1] transition-colors"
              >
                Privacy Notice
              </a>
              <button
                type="button"
                onClick={() => setOpenCookieModal(true)}
                className="hover:text-[#F2ECE1] transition-colors cursor-pointer"
              >
                Cookie Preferences
              </button>
            </div>
          </div>
        </div>
      </footer>

      {/* Mobile Persistent Action Bar (48px height; 60px top + 48px bottom = 108px < 15% cap) */}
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
          href="/request-a-table"
          onClick={(e) => go(e, '/request-a-table')}
          className="flex items-center justify-center bg-[#6E1423] text-xs font-medium text-[#F2ECE1] whitespace-nowrap"
        >
          Request a Table
        </a>
        <a
          href="/private-hire"
          onClick={(e) => go(e, '/private-hire')}
          className="flex items-center justify-center text-xs font-medium text-[#C8A252] whitespace-nowrap"
        >
          Hire Venue
        </a>
      </div>

      <CookieConsent
        forceOpen={openCookieModal}
        onCloseForce={() => setOpenCookieModal(false)}
        onNavigate={onNavigate}
      />
    </div>
  );
};
