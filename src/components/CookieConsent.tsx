import React, { useEffect, useState } from 'react';
import {
  bootstrapAnalyticsScripts,
  captureAttributionFromUrl,
  getConsentPreference,
  setConsentPreference,
  type ConsentPreference,
} from '../lib/analytics';

interface CookieConsentProps {
  forceOpen?: boolean;
  onCloseForce?: () => void;
  onNavigate?: (path: string) => void;
}

export const CookieConsent: React.FC<CookieConsentProps> = ({
  forceOpen,
  onCloseForce,
  onNavigate,
}) => {
  const [pref, setPref] = useState<ConsentPreference>('essential');
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    captureAttributionFromUrl();
    const current = getConsentPreference();
    setPref(current);
    if (current === 'all') {
      bootstrapAnalyticsScripts();
    } else if (current === 'unset') {
      setVisible(true);
    }
  }, []);

  useEffect(() => {
    if (forceOpen) setVisible(true);
  }, [forceOpen]);

  if (!visible) return null;

  const choose = (choice: 'essential' | 'all') => {
    setConsentPreference(choice);
    setPref(choice);
    setVisible(false);
    onCloseForce?.();
  };

  return (
    <aside
      aria-label="Cookie and privacy preferences"
      className="fixed bottom-14 md:bottom-5 right-4 left-4 md:left-auto md:max-w-md z-50 bg-[#121113] border border-[#C8A252]/30 p-5 shadow-2xl"
    >
      <div className="space-y-3">
        <div className="flex items-center justify-between gap-4">
          <h2 className="font-display text-lg text-[#F2ECE1]">Privacy &amp; Cookie Notice</h2>
          <span className="text-xs font-mono text-[#B4AA9B]">
            {pref === 'all' ? 'Analytics On' : 'Essential Only'}
          </span>
        </div>
        <p className="text-xs leading-relaxed text-[#B4AA9B]">
          We use strictly necessary browser storage for consent preferences and form submissions.
          Optional analytics are only enabled if you accept.{' '}
          <a
            href="/privacy"
            onClick={(e) => {
              if (onNavigate) {
                e.preventDefault();
                setVisible(false);
                onCloseForce?.();
                onNavigate('/privacy');
              }
            }}
            className="text-[#C8A252] underline"
          >
            Read our Privacy Notice
          </a>
          .
        </p>
        <div className="flex flex-wrap items-center gap-3 pt-1">
          <button
            type="button"
            onClick={() => choose('all')}
            className="bg-[#6E1423] hover:bg-[#8E1B2E] text-[#F2ECE1] px-4 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Accept Analytics
          </button>
          <button
            type="button"
            onClick={() => choose('essential')}
            className="border border-[#F2ECE1]/20 hover:border-[#C8A252] text-[#F2ECE1] px-4 py-2 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer"
          >
            Essential Only
          </button>
        </div>
      </div>
    </aside>
  );
};
