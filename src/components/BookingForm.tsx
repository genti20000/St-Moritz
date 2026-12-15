import React, { useEffect, useState } from 'react';
import { AlertCircle, CheckCircle2 } from 'lucide-react';
import { captureAttributionFromUrl, trackConversion } from '../lib/analytics';
import { submitEnquiry } from '../lib/venueService';
import type { EnquiryType, VenueSettings } from '../types/venue';

export type BookingFormMode = 'table' | 'hire' | 'general';

interface BookingFormProps {
  mode?: BookingFormMode;
  defaultType?: EnquiryType;
  defaultEventSlug?: string;
  heading?: string;
  subheading?: string;
  settings?: VenueSettings;
  currentPath: string;
  onNavigate?: (path: string) => void;
}

const ALL_ENQUIRY_TYPES: EnquiryType[] = [
  'Event Reservation',
  'Private Hire',
  'Birthday Party',
  'Corporate Event',
  'Christmas Party',
  'Promoter Hire',
  'Membership Application',
  'General Enquiry',
];

const HIRE_INTENTS: EnquiryType[] = [
  'Private Hire',
  'Birthday Party',
  'Corporate Event',
  'Christmas Party',
  'Promoter Hire',
];

const HIRE_FORMAT_OPTIONS = [
  'Exclusive Venue Hire',
  'Private Group Table / Area',
  'Live Showcase / Promoter Brief',
  'Flexible — Advise Options',
];

export const BookingForm: React.FC<BookingFormProps> = ({
  mode = 'general',
  defaultType = 'Event Reservation',
  defaultEventSlug = '',
  heading,
  subheading,
  currentPath,
  onNavigate,
}) => {
  const initialIntent: EnquiryType =
    mode === 'table'
      ? 'Event Reservation'
      : mode === 'hire'
        ? HIRE_INTENTS.includes(defaultType)
          ? defaultType
          : 'Private Hire'
        : defaultType;

  const [enquiryType, setEnquiryType] = useState<EnquiryType>(initialIntent);
  const [hireFormat, setHireFormat] = useState<string>(HIRE_FORMAT_OPTIONS[0]);
  const [organisation, setOrganisation] = useState('');
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [preferredDate, setPreferredDate] = useState('');
  const [preferredTime, setPreferredTime] = useState('');
  const [guestCount, setGuestCount] = useState('');
  const [message, setMessage] = useState('');
  const [marketingOptIn, setMarketingOptIn] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [confirmationId, setConfirmationId] = useState('');

  useEffect(() => {
    setEnquiryType(initialIntent);
  }, [initialIntent]);

  const isDateTimeGuestRequired =
    mode === 'table' ||
    mode === 'hire' ||
    enquiryType === 'Event Reservation' ||
    HIRE_INTENTS.includes(enquiryType);

  const resolvedHeading =
    heading ||
    (mode === 'table'
      ? 'Request a Table'
      : mode === 'hire'
        ? 'Hire the Venue'
        : 'Send an Enquiry');

  const resolvedSubheading =
    subheading ||
    (mode === 'table'
      ? 'Submit a table request for drinks or scheduled evenings beneath Wardour Street. Requests are reviewed by our team and confirmed only once we reply by email.'
      : mode === 'hire'
        ? 'Share your preferred date, guest count, and event brief. Submission sends an enquiry to our events team—dates are confirmed only after direct reply.'
        : 'Send a general, membership, or programme enquiry directly to the St Moritz Soho team.');

  const validate = (): string | null => {
    if (fullName.trim().length < 2) {
      return 'Please enter your full name (at least 2 characters).';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      return 'Please enter a valid email address.';
    }
    if (phone.trim() && !/^[+0-9()\-\s]{6,30}$/.test(phone.trim())) {
      return 'Please enter a valid telephone number or leave the field blank.';
    }

    const todayIso = new Date().toISOString().slice(0, 10);
    if (isDateTimeGuestRequired) {
      if (!preferredDate) {
        return 'Please select a preferred date for your request.';
      }
      if (preferredDate < todayIso) {
        return 'Preferred date cannot be in the past.';
      }
      if (!preferredTime) {
        return 'Please enter a preferred arrival time.';
      }
      const trimmedGuests = guestCount.trim();
      const parsedGuests = Number(trimmedGuests);
      if (!trimmedGuests || !Number.isInteger(parsedGuests) || parsedGuests < 1 || parsedGuests > 500) {
        return 'Please enter your expected number of guests as a whole number (1 or more).';
      }
    } else if (guestCount.trim()) {
      const parsedGuests = Number(guestCount.trim());
      if (!Number.isInteger(parsedGuests) || parsedGuests < 1 || parsedGuests > 500) {
        return 'If specifying guest count, please enter a whole number of 1 or more.';
      }
    }

    if (preferredDate && preferredDate < todayIso) {
      return 'Preferred date cannot be in the past.';
    }
    return null;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');

    const validationError = validate();
    if (validationError) {
      setError(validationError);
      return;
    }

    const combinedMessageParts: string[] = [];
    if (mode === 'hire' || HIRE_INTENTS.includes(enquiryType)) {
      combinedMessageParts.push(`Format: ${hireFormat}`);
      if (organisation.trim()) {
        combinedMessageParts.push(`Company / Promoter: ${organisation.trim()}`);
      }
    }
    if (message.trim()) {
      combinedMessageParts.push(message.trim());
    }

    setSubmitting(true);
    try {
      const attr = captureAttributionFromUrl();
      const id = await submitEnquiry({
        enquiryType,
        fullName,
        email,
        phone,
        preferredDate,
        preferredTime,
        guestCount: guestCount.trim(),
        eventSlug: defaultEventSlug,
        message: combinedMessageParts.join('\n'),
        marketingOptIn,
        utmSource: attr.utmSource,
        utmMedium: attr.utmMedium,
        utmCampaign: attr.utmCampaign,
      });

      const isPrivate = HIRE_INTENTS.includes(enquiryType);
      await trackConversion(isPrivate ? 'private_hire_enquiry' : 'booking_conversion', currentPath);
      setConfirmationId(id);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'We could not send your request right now. Please check your connection and try again.',
      );
    } finally {
      setSubmitting(false);
    }
  };

  if (confirmationId) {
    const requestLabel =
      mode === 'table' || enquiryType === 'Event Reservation'
        ? 'Table Request Received'
        : HIRE_INTENTS.includes(enquiryType)
          ? 'Venue Hire Request Received'
          : 'Enquiry Received';

    return (
      <div
        role="status"
        aria-live="polite"
        className="bg-[#121113] border border-[#C8A252]/30 p-7 md:p-8 space-y-5"
      >
        <div className="flex items-start gap-3">
          <CheckCircle2 className="w-6 h-6 text-[#C8A252] shrink-0 mt-0.5" aria-hidden="true" />
          <div className="space-y-2">
            <h3 className="font-display text-2xl text-[#F2ECE1]">{requestLabel}</h3>
            <p className="text-sm text-[#B4AA9B] leading-relaxed">
              Thank you, {fullName}. Your request has been logged for review by the St Moritz Soho
              team. This is a request only—we will confirm availability or discuss details directly
              via email ({email}).
            </p>
            <p className="text-xs font-mono text-[#C8A252] tabular-nums">
              Reference: {confirmationId}
            </p>
          </div>
        </div>
        <div className="pt-2 flex flex-wrap gap-3">
          <button
            type="button"
            onClick={() => {
              setConfirmationId('');
              setMessage('');
              setPreferredDate('');
              setPreferredTime('');
              setGuestCount('');
            }}
            className="border border-[#F2ECE1]/20 hover:border-[#C8A252] px-4 py-2 text-xs font-medium text-[#F2ECE1] transition-colors cursor-pointer"
          >
            Send Another Request
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="bg-[#121113] border border-[#C8A252]/20 p-6 md:p-8 space-y-5"
    >
      <div className="space-y-1.5">
        <p className="text-[11px] font-mono uppercase tracking-[0.18em] text-[#C8A252]">
          Request Only · Subject to Confirmation
        </p>
        <h3 className="font-display text-2xl md:text-3xl text-[#F2ECE1]">{resolvedHeading}</h3>
        <p className="text-sm text-[#B4AA9B] leading-relaxed">{resolvedSubheading}</p>
      </div>

      {error && (
        <div
          role="alert"
          className="border border-red-500/40 bg-red-950/30 px-4 py-3 text-xs text-red-200 flex items-start gap-2.5"
        >
          <AlertCircle className="w-4 h-4 text-red-300 shrink-0 mt-0.5" aria-hidden="true" />
          <span>{error}</span>
        </div>
      )}

      {mode === 'table' && (
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <label className="block space-y-1.5">
            <span className="text-xs font-medium text-[#B4AA9B]">Preferred Date *</span>
            <input
              type="date"
              required
              min={new Date().toISOString().slice(0, 10)}
              value={preferredDate}
              onChange={(e) => setPreferredDate(e.target.value)}
              className="w-full bg-[#09090A] border border-[#F2ECE1]/15 focus:border-[#C8A252] px-3.5 py-2.5 text-sm text-[#F2ECE1] outline-none font-mono tabular-nums"
            />
          </label>

          <label className="block space-y-1.5">
            <span className="text-xs font-medium text-[#B4AA9B]">Preferred Time *</span>
            <input
              type="time"
              required
              value={preferredTime}
              onChange={(e) => setPreferredTime(e.target.value)}
              placeholder="HH:MM"
              className="w-full bg-[#09090A] border border-[#F2ECE1]/15 focus:border-[#C8A252] px-3.5 py-2.5 text-sm text-[#F2ECE1] outline-none font-mono tabular-nums"
            />
          </label>

          <label className="block space-y-1.5">
            <span className="text-xs font-medium text-[#B4AA9B]">Number of Guests *</span>
            <input
              type="number"
              min={1}
              max={500}
              step={1}
              required
              inputMode="numeric"
              value={guestCount}
              onChange={(e) => setGuestCount(e.target.value)}
              placeholder="Enter guest count"
              className="w-full bg-[#09090A] border border-[#F2ECE1]/15 focus:border-[#C8A252] px-3.5 py-2.5 text-sm text-[#F2ECE1] outline-none tabular-nums"
            />
          </label>
        </div>
      )}

      {mode === 'hire' && (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <label className="block space-y-1.5">
              <span className="text-xs font-medium text-[#B4AA9B]">Occasion / Hire Type *</span>
              <select
                value={enquiryType}
                onChange={(e) => setEnquiryType(e.target.value as EnquiryType)}
                className="w-full bg-[#09090A] border border-[#F2ECE1]/15 focus:border-[#C8A252] px-3.5 py-2.5 text-sm text-[#F2ECE1] outline-none"
              >
                {HIRE_INTENTS.map((t) => (
                  <option key={t} value={t}>
                    {t}
                  </option>
                ))}
              </select>
            </label>

            <label className="block space-y-1.5">
              <span className="text-xs font-medium text-[#B4AA9B]">Hire Format *</span>
              <select
                value={hireFormat}
                onChange={(e) => setHireFormat(e.target.value)}
                className="w-full bg-[#09090A] border border-[#F2ECE1]/15 focus:border-[#C8A252] px-3.5 py-2.5 text-sm text-[#F2ECE1] outline-none"
              >
                {HIRE_FORMAT_OPTIONS.map((opt) => (
                  <option key={opt} value={opt}>
                    {opt}
                  </option>
                ))}
              </select>
            </label>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <label className="block space-y-1.5">
              <span className="text-xs font-medium text-[#B4AA9B]">Preferred Date *</span>
              <input
                type="date"
                required
                min={new Date().toISOString().slice(0, 10)}
                value={preferredDate}
                onChange={(e) => setPreferredDate(e.target.value)}
                className="w-full bg-[#09090A] border border-[#F2ECE1]/15 focus:border-[#C8A252] px-3.5 py-2.5 text-sm text-[#F2ECE1] outline-none font-mono tabular-nums"
              />
            </label>

            <label className="block space-y-1.5">
              <span className="text-xs font-medium text-[#B4AA9B]">Preferred Start Time *</span>
              <input
                type="time"
                required
                value={preferredTime}
                onChange={(e) => setPreferredTime(e.target.value)}
                className="w-full bg-[#09090A] border border-[#F2ECE1]/15 focus:border-[#C8A252] px-3.5 py-2.5 text-sm text-[#F2ECE1] outline-none font-mono tabular-nums"
              />
            </label>

            <label className="block space-y-1.5">
              <span className="text-xs font-medium text-[#B4AA9B]">Estimated Guests *</span>
              <input
                type="number"
                min={1}
                max={500}
                step={1}
                required
                inputMode="numeric"
                value={guestCount}
                onChange={(e) => setGuestCount(e.target.value)}
                placeholder="Enter guest count"
                className="w-full bg-[#09090A] border border-[#F2ECE1]/15 focus:border-[#C8A252] px-3.5 py-2.5 text-sm text-[#F2ECE1] outline-none tabular-nums"
              />
            </label>
          </div>

          <label className="block space-y-1.5">
            <span className="text-xs font-medium text-[#B4AA9B]">Company, Label or Organisation (optional)</span>
            <input
              type="text"
              value={organisation}
              onChange={(e) => setOrganisation(e.target.value)}
              maxLength={120}
              placeholder="If hiring on behalf of a company or promoter"
              className="w-full bg-[#09090A] border border-[#F2ECE1]/15 focus:border-[#C8A252] px-3.5 py-2.5 text-sm text-[#F2ECE1] outline-none"
            />
          </label>
        </>
      )}

      {mode === 'general' && (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <label className="block space-y-1.5">
              <span className="text-xs font-medium text-[#B4AA9B]">Enquiry Type</span>
              <select
                value={enquiryType}
                onChange={(e) => setEnquiryType(e.target.value as EnquiryType)}
                className="w-full bg-[#09090A] border border-[#F2ECE1]/15 focus:border-[#C8A252] px-3.5 py-2.5 text-sm text-[#F2ECE1] outline-none"
              >
                {ALL_ENQUIRY_TYPES.map((t) => (
                  <option key={t} value={t}>
                    {t === 'Event Reservation' ? 'Table Request' : t}
                  </option>
                ))}
              </select>
            </label>

            <label className="block space-y-1.5">
              <span className="text-xs font-medium text-[#B4AA9B]">
                Number of Guests {isDateTimeGuestRequired ? '*' : '(optional)'}
              </span>
              <input
                type="number"
                min={1}
                max={500}
                step={1}
                inputMode="numeric"
                value={guestCount}
                onChange={(e) => setGuestCount(e.target.value)}
                placeholder="Enter guest count"
                className="w-full bg-[#09090A] border border-[#F2ECE1]/15 focus:border-[#C8A252] px-3.5 py-2.5 text-sm text-[#F2ECE1] outline-none tabular-nums"
              />
            </label>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <label className="block space-y-1.5">
              <span className="text-xs font-medium text-[#B4AA9B]">
                Preferred Date {isDateTimeGuestRequired ? '*' : '(optional)'}
              </span>
              <input
                type="date"
                min={new Date().toISOString().slice(0, 10)}
                value={preferredDate}
                onChange={(e) => setPreferredDate(e.target.value)}
                className="w-full bg-[#09090A] border border-[#F2ECE1]/15 focus:border-[#C8A252] px-3.5 py-2.5 text-sm text-[#F2ECE1] outline-none font-mono tabular-nums"
              />
            </label>

            <label className="block space-y-1.5">
              <span className="text-xs font-medium text-[#B4AA9B]">
                Preferred Time {isDateTimeGuestRequired ? '*' : '(optional)'}
              </span>
              <input
                type="time"
                value={preferredTime}
                onChange={(e) => setPreferredTime(e.target.value)}
                className="w-full bg-[#09090A] border border-[#F2ECE1]/15 focus:border-[#C8A252] px-3.5 py-2.5 text-sm text-[#F2ECE1] outline-none font-mono tabular-nums"
              />
            </label>
          </div>
        </>
      )}

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <label className="block space-y-1.5">
          <span className="text-xs font-medium text-[#B4AA9B]">Full Name *</span>
          <input
            type="text"
            required
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            maxLength={120}
            placeholder="Your full name"
            className="w-full bg-[#09090A] border border-[#F2ECE1]/15 focus:border-[#C8A252] px-3.5 py-2.5 text-sm text-[#F2ECE1] outline-none"
          />
        </label>

        <label className="block space-y-1.5">
          <span className="text-xs font-medium text-[#B4AA9B]">Email Address *</span>
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            maxLength={180}
            placeholder="you@domain.com"
            className="w-full bg-[#09090A] border border-[#F2ECE1]/15 focus:border-[#C8A252] px-3.5 py-2.5 text-sm text-[#F2ECE1] outline-none"
          />
        </label>

        <label className="block space-y-1.5">
          <span className="text-xs font-medium text-[#B4AA9B]">Telephone (optional)</span>
          <input
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            maxLength={40}
            placeholder="Optional contact number"
            className="w-full bg-[#09090A] border border-[#F2ECE1]/15 focus:border-[#C8A252] px-3.5 py-2.5 text-sm text-[#F2ECE1] outline-none"
          />
        </label>
      </div>

      <label className="block space-y-1.5">
        <span className="text-xs font-medium text-[#B4AA9B]">
          {mode === 'hire' ? 'Event Brief, Music & Hospitality Notes' : 'Notes or Requests'}
        </span>
        <textarea
          rows={4}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          maxLength={2000}
          placeholder={
            mode === 'hire'
              ? 'Share your event details, music format, or bar requirements...'
              : 'Add any seating notes, occasion details, or questions...'
          }
          className="w-full bg-[#09090A] border border-[#F2ECE1]/15 focus:border-[#C8A252] px-3.5 py-2.5 text-sm text-[#F2ECE1] outline-none resize-y"
        />
      </label>

      <div className="space-y-2.5">
        <label className="flex items-start gap-3 cursor-pointer">
          <input
            type="checkbox"
            checked={marketingOptIn}
            onChange={(e) => setMarketingOptIn(e.target.checked)}
            className="mt-1 accent-[#C8A252] shrink-0"
          />
          <span className="text-xs text-[#B4AA9B] leading-relaxed">
            I would like to receive invitations, updates, and news from St Moritz Soho.
          </span>
        </label>

        <p className="text-xs text-[#B4AA9B]/85 leading-relaxed">
          Request-only submission: sending this form does not confirm a booking until we reply by
          email. Your details are stored in order to respond in accordance with our{' '}
          <a
            href="/privacy"
            onClick={(e) => {
              if (onNavigate) {
                e.preventDefault();
                onNavigate('/privacy');
              }
            }}
            className="text-[#C8A252] underline hover:text-[#E0C178]"
          >
            Privacy Notice
          </a>
          .
        </p>
      </div>

      <div className="pt-1">
        <button
          type="submit"
          disabled={submitting}
          className="bg-[#6E1423] hover:bg-[#8E1B2E] disabled:opacity-50 text-[#F2ECE1] px-7 py-3 text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          {submitting
            ? 'Sending Request...'
            : mode === 'table'
              ? 'Send Table Request'
              : mode === 'hire'
                ? 'Send Venue Hire Request'
                : 'Send Enquiry'}
        </button>
      </div>
    </form>
  );
};
