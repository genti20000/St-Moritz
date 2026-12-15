import React, { useState } from 'react';
import { CheckCircle2, Phone, MessageSquare } from 'lucide-react';
import { captureAttributionFromUrl, trackConversion } from '../lib/analytics';
import { submitEnquiry } from '../lib/venueService';
import type { EnquiryType, VenueSettings } from '../types/venue';

interface BookingFormProps {
  defaultType?: EnquiryType;
  defaultEventSlug?: string;
  heading?: string;
  subheading?: string;
  settings: VenueSettings;
  currentPath: string;
}

const ENQUIRY_TYPES: EnquiryType[] = [
  'Event Reservation',
  'Private Hire',
  'Birthday Party',
  'Corporate Event',
  'Christmas Party',
  'Promoter Hire',
  'Membership Application',
  'General Enquiry',
];

export const BookingForm: React.FC<BookingFormProps> = ({
  defaultType = 'Event Reservation',
  defaultEventSlug = '',
  heading = 'Reserve a Table or Send an Enquiry',
  subheading = 'Requests are reviewed directly by the St Moritz Soho floor & events team.',
  settings,
  currentPath,
}) => {
  const [enquiryType, setEnquiryType] = useState<EnquiryType>(defaultType);
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [preferredDate, setPreferredDate] = useState('');
  const [preferredTime, setPreferredTime] = useState('21:00');
  const [guestCount, setGuestCount] = useState('4');
  const [message, setMessage] = useState('');
  const [marketingOptIn, setMarketingOptIn] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState('');
  const [confirmationId, setConfirmationId] = useState('');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError('');
    if (fullName.trim().length < 2) {
      setError('Please enter your full name.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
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
        guestCount,
        eventSlug: defaultEventSlug,
        message,
        marketingOptIn,
        utmSource: attr.utmSource,
        utmMedium: attr.utmMedium,
        utmCampaign: attr.utmCampaign,
      });

      const isPrivate =
        enquiryType === 'Private Hire' ||
        enquiryType === 'Birthday Party' ||
        enquiryType === 'Corporate Event' ||
        enquiryType === 'Christmas Party' ||
        enquiryType === 'Promoter Hire';

      await trackConversion(isPrivate ? 'private_hire_enquiry' : 'booking_conversion', currentPath);
      setConfirmationId(id);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : 'Unable to submit your enquiry right now. Please call +44 20 7734 3324.',
      );
    } finally {
      setSubmitting(false);
    }
  };

  if (confirmationId) {
    return (
      <div className="bg-[#121113] border border-[#C8A252]/30 p-8 space-y-5">
        <div className="flex items-start gap-3">
          <CheckCircle2 className="w-6 h-6 text-[#C8A252] shrink-0 mt-0.5" aria-hidden="true" />
          <div className="space-y-2">
            <h3 className="font-display text-2xl text-[#F2ECE1]">Enquiry Received</h3>
            <p className="text-sm text-[#B4AA9B] leading-relaxed">
              Thank you, {fullName}. Our Soho bookings desk has logged your {enquiryType.toLowerCase()} request
              and will respond via email ({email}) shortly.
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
            }}
            className="border border-[#F2ECE1]/20 hover:border-[#C8A252] px-4 py-2 text-xs font-medium text-[#F2ECE1] transition-colors cursor-pointer"
          >
            Submit Another Enquiry
          </button>
          {settings.telephone && (
            <a
              href={`tel:${settings.telephone.replace(/\s+/g, '')}`}
              onClick={() => trackConversion('telephone_click', currentPath)}
              className="inline-flex items-center gap-2 bg-[#6E1423] hover:bg-[#8E1B2E] px-4 py-2 text-xs font-medium text-[#F2ECE1] transition-colors"
            >
              <Phone className="w-3.5 h-3.5" aria-hidden="true" />
              Call {settings.telephone}
            </a>
          )}
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="bg-[#121113] border border-[#C8A252]/20 p-6 md:p-8 space-y-5">
      <div className="space-y-1.5">
        <h3 className="font-display text-2xl md:text-3xl text-[#F2ECE1]">{heading}</h3>
        <p className="text-sm text-[#B4AA9B]">{subheading}</p>
      </div>

      {error && (
        <div role="alert" className="border border-red-500/40 bg-red-950/30 px-4 py-3 text-xs text-red-200">
          {error}
        </div>
      )}

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <label className="block space-y-1.5">
          <span className="text-xs font-medium text-[#B4AA9B]">Enquiry Type</span>
          <select
            value={enquiryType}
            onChange={(e) => setEnquiryType(e.target.value as EnquiryType)}
            className="w-full bg-[#09090A] border border-[#F2ECE1]/15 focus:border-[#C8A252] px-3.5 py-2.5 text-sm text-[#F2ECE1] outline-none"
          >
            {ENQUIRY_TYPES.map((t) => (
              <option key={t} value={t}>
                {t}
              </option>
            ))}
          </select>
        </label>

        <label className="block space-y-1.5">
          <span className="text-xs font-medium text-[#B4AA9B]">Guest Numbers</span>
          <input
            type="text"
            value={guestCount}
            onChange={(e) => setGuestCount(e.target.value)}
            placeholder="e.g. 6 guests or 80 buyout"
            maxLength={30}
            className="w-full bg-[#09090A] border border-[#F2ECE1]/15 focus:border-[#C8A252] px-3.5 py-2.5 text-sm text-[#F2ECE1] outline-none"
          />
        </label>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <label className="block space-y-1.5">
          <span className="text-xs font-medium text-[#B4AA9B]">Preferred Date</span>
          <input
            type="date"
            value={preferredDate}
            onChange={(e) => setPreferredDate(e.target.value)}
            className="w-full bg-[#09090A] border border-[#F2ECE1]/15 focus:border-[#C8A252] px-3.5 py-2.5 text-sm text-[#F2ECE1] outline-none font-mono tabular-nums"
          />
        </label>

        <label className="block space-y-1.5">
          <span className="text-xs font-medium text-[#B4AA9B]">Preferred Arrival Time</span>
          <input
            type="time"
            value={preferredTime}
            onChange={(e) => setPreferredTime(e.target.value)}
            className="w-full bg-[#09090A] border border-[#F2ECE1]/15 focus:border-[#C8A252] px-3.5 py-2.5 text-sm text-[#F2ECE1] outline-none font-mono tabular-nums"
          />
        </label>
      </div>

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
          <span className="text-xs font-medium text-[#B4AA9B]">Telephone</span>
          <input
            type="tel"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            maxLength={40}
            placeholder="+44 7..."
            className="w-full bg-[#09090A] border border-[#F2ECE1]/15 focus:border-[#C8A252] px-3.5 py-2.5 text-sm text-[#F2ECE1] outline-none"
          />
        </label>
      </div>

      <label className="block space-y-1.5">
        <span className="text-xs font-medium text-[#B4AA9B]">Notes, Booth Preference or Event Brief</span>
        <textarea
          rows={4}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          maxLength={2000}
          placeholder="Tell us about your evening, music requirements, or table preference..."
          className="w-full bg-[#09090A] border border-[#F2ECE1]/15 focus:border-[#C8A252] px-3.5 py-2.5 text-sm text-[#F2ECE1] outline-none resize-y"
        />
      </label>

      <label className="flex items-start gap-3 cursor-pointer">
        <input
          type="checkbox"
          checked={marketingOptIn}
          onChange={(e) => setMarketingOptIn(e.target.checked)}
          className="mt-1 accent-[#C8A252] shrink-0"
        />
        <span className="text-xs text-[#B4AA9B] leading-relaxed">
          I would like to receive invitations and programme updates from St Moritz Soho.
        </span>
      </label>

      <div className="flex flex-wrap items-center gap-4 pt-2">
        <button
          type="submit"
          disabled={submitting}
          className="bg-[#6E1423] hover:bg-[#8E1B2E] disabled:opacity-50 text-[#F2ECE1] px-7 py-3 text-sm font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer"
        >
          {submitting ? 'Submitting Enquiry...' : 'Send Enquiry'}
        </button>

        {settings.telephone && (
          <a
            href={`tel:${settings.telephone.replace(/\s+/g, '')}`}
            onClick={() => trackConversion('telephone_click', currentPath)}
            className="inline-flex items-center gap-2 border border-[#F2ECE1]/20 hover:border-[#C8A252] px-5 py-3 text-sm text-[#F2ECE1] transition-colors whitespace-nowrap shrink-0"
          >
            <Phone className="w-4 h-4 text-[#C8A252]" aria-hidden="true" />
            <span>Call {settings.telephone}</span>
          </a>
        )}

        {settings.whatsappNumber && (
          <a
            href={`https://wa.me/${settings.whatsappNumber.replace(/[^0-9]/g, '')}`}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => trackConversion('whatsapp_click', currentPath)}
            className="inline-flex items-center gap-2 border border-[#F2ECE1]/20 hover:border-[#C8A252] px-5 py-3 text-sm text-[#F2ECE1] transition-colors whitespace-nowrap shrink-0"
          >
            <MessageSquare className="w-4 h-4 text-[#C8A252]" aria-hidden="true" />
            <span>WhatsApp Concierge</span>
          </a>
        )}
      </div>
    </form>
  );
};
