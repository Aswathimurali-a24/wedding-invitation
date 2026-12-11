import React, { useState } from 'react';
import {
  CalendarPlus,
  Check,
  Copy,
  Flame,
  MapPin,
  MessageCircle,
  Phone,
  Printer,
  Share2,
} from 'lucide-react';
import { motion } from 'motion/react';
import {
  AntiqueBorderWeave,
  AntiqueCeremonyMotif,
  AntiqueCornerMandala,
  AntiqueGaneshaSeal,
  HangingLotusCanopy,
  HangingLotusDrop,
  HangingThookkuvilakku,
  LotusDivider,
  PurnaKalasham,
  ThaliyolaBindingEyelet,
} from './components/KeralaMotifs';
import { CountdownStrip } from './components/CountdownStrip';
import { LocationQR } from './components/LocationQR';
import {
  buildGoogleCalendarUrl,
  buildIcsContent,
  buildShareMessage,
  WEDDING_DATA,
} from './data/weddingData';

type ProgramTab = 'both' | 'thalennu' | 'wedding';

export default function App() {
  const [programTab, setProgramTab] = useState<ProgramTab>('both');
  const [copiedLink, setCopiedLink] = useState(false);
  const [copiedWishes, setCopiedWishes] = useState(false);
  const [calendarSaved, setCalendarSaved] = useState<'wedding' | 'thalennu' | null>(null);
  const [lampBlessed, setLampBlessed] = useState(false);

  const [guestName, setGuestName] = useState('');
  const [blessingNote, setBlessingNote] = useState('');
  const [formError, setFormError] = useState('');

  const getInviteUrl = () => {
    if (typeof window !== 'undefined') {
      return window.location.href;
    }
    return '';
  };

  const handleDownloadIcs = (eventType: 'wedding' | 'thalennu' = 'wedding') => {
    const ics = buildIcsContent(eventType);
    const blob = new Blob([ics], { type: 'text/calendar;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download =
      eventType === 'thalennu'
        ? 'Jothika-Kalyana-Thalennu-30Jan2027.ics'
        : 'Jothika-Hariharan-Wedding-31Jan2027.ics';
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    URL.revokeObjectURL(url);
    setCalendarSaved(eventType);
    window.setTimeout(() => setCalendarSaved(null), 3000);
  };

  const handleCopyInviteLink = async () => {
    const url = getInviteUrl();
    try {
      await navigator.clipboard.writeText(url);
      setCopiedLink(true);
      window.setTimeout(() => setCopiedLink(false), 2600);
    } catch {
      setCopiedLink(false);
    }
  };

  const handleShareWhatsApp = () => {
    const text = buildShareMessage(getInviteUrl());
    const waUrl = `https://wa.me/?text=${encodeURIComponent(text)}`;
    window.location.assign(waUrl);
  };

  const handleNativeShare = async () => {
    const url = getInviteUrl();
    const text = buildShareMessage(url);
    if (typeof navigator !== 'undefined' && navigator.share) {
      try {
        await navigator.share({
          title: 'Jothika & Hariharan — Wedding Invitation',
          text,
          url,
        });
        return;
      } catch {
        // Fall through to WhatsApp share
      }
    }
    handleShareWhatsApp();
  };

  const buildBlessingsMessage = () => {
    const trimmedName = guestName.trim();
    const wish = blessingNote.trim();
    const lines = [
      'Namaskaram Murali & Reeja family,',
      '',
      `From: ${trimmedName}`,
      wish ||
        'Sending our warmest blessings and heartfelt wishes to Dr. Jothika.M & Hariharan.V.T.',
    ];
    return lines.join('\n');
  };

  const handleSendBlessingsWhatsApp = (e: React.FormEvent) => {
    e.preventDefault();
    if (!guestName.trim()) {
      setFormError('Please enter your name before sending.');
      return;
    }
    setFormError('');
    const message = buildBlessingsMessage();
    const waUrl = `https://wa.me/${WEDDING_DATA.primaryWhatsappNumber}?text=${encodeURIComponent(
      message
    )}`;
    window.location.assign(waUrl);
  };

  const handleCopyBlessingsMessage = async () => {
    if (!guestName.trim()) {
      setFormError('Please enter your name before copying.');
      return;
    }
    setFormError('');
    try {
      await navigator.clipboard.writeText(buildBlessingsMessage());
      setCopiedWishes(true);
      window.setTimeout(() => setCopiedWishes(false), 2600);
    } catch {
      setCopiedWishes(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#6B1218] text-[#2A1610]">
      {/* Top Hindu Toran & Mango-Leaf Border */}
      <AntiqueBorderWeave />

      {/* Strict 3-Zone Top Bar */}
      <header className="no-print border-b border-[#E9B44C]/40 bg-[#560D12]">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 py-4 flex items-center justify-between gap-8">
          <a
            href="#invitation"
            className="font-[var(--font-display)] font-bold text-xl sm:text-2xl tracking-wide text-[#E9B44C] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E9B44C] rounded-sm"
          >
            {WEDDING_DATA.shortMark}
          </a>

          <nav
            aria-label="Invitation sections"
            className="hidden md:flex items-center gap-7 text-base font-medium text-[#FBF1DA]/90"
          >
            <a
              href="#invitation"
              className="hover:text-[#E9B44C] hover:underline underline-offset-4 decoration-[#E9B44C] transition-colors whitespace-nowrap shrink-0"
            >
              Invitation
            </a>
            <a
              href="#programs"
              className="hover:text-[#E9B44C] hover:underline underline-offset-4 decoration-[#E9B44C] transition-colors whitespace-nowrap shrink-0"
            >
              Programs
            </a>
            <a
              href="#families"
              className="hover:text-[#E9B44C] hover:underline underline-offset-4 decoration-[#E9B44C] transition-colors whitespace-nowrap shrink-0"
            >
              Families
            </a>
            <a
              href="#venue"
              className="hover:text-[#E9B44C] hover:underline underline-offset-4 decoration-[#E9B44C] transition-colors whitespace-nowrap shrink-0"
            >
              Venue
            </a>
          </nav>

          <button
            type="button"
            onClick={() => handleDownloadIcs('wedding')}
            className="inline-flex items-center gap-2 px-4 py-2.5 min-h-[40px] text-xs font-semibold bg-[#E9B44C] text-[#560D12] hover:bg-[#FBF1DA] transition-colors rounded-sm whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E9B44C] focus-visible:ring-offset-2 focus-visible:ring-offset-[#560D12]"
          >
            {calendarSaved === 'wedding' ? (
              <>
                <Check className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Saved</span>
              </>
            ) : (
              <>
                <CalendarPlus className="w-3.5 h-3.5" aria-hidden="true" />
                <span>Save the Date</span>
              </>
            )}
          </button>
        </div>
      </header>

      {/* Main Split-Folio Traditional Hindu Patrika Book Spread */}
      <main id="invitation">
        <section className="max-w-6xl mx-auto px-4 sm:px-8 pt-8 pb-10 sm:pt-11 sm:pb-12">
          {/* Open Two-Page Royal Hindu Patrika Spread */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
            className="grid grid-cols-1 lg:grid-cols-2 items-stretch border-2 border-[#E9B44C] shadow-[0_28px_70px_-15px_rgba(0,0,0,0.55)] rounded-sm overflow-hidden"
          >
            {/* LEFT FOLIO: Kumkum Crimson Royal Crest, Purna Kalasham & Couple Title */}
            <div className="relative bg-[#560D12] text-[#FBF1DA] p-6 sm:p-10 flex flex-col justify-between border-b-2 lg:border-b-0 lg:border-r-2 border-[#E9B44C]">
              <AntiqueCornerMandala className="w-12 h-12 absolute top-2 left-2 pointer-events-none" />
              <AntiqueCornerMandala
                className="w-12 h-12 absolute bottom-2 left-2 pointer-events-none"
                flipY
              />

              <div>
                <HangingLotusCanopy className="mb-3" />

                <div className="flex flex-col items-center text-center">
                  <p className="font-serif italic text-base text-[#E9B44C] tracking-wide mb-3">
                    || Om Sri Ganeshaya Namah ||
                  </p>

                  {/* Ganesha Seal Flanked by Twin Sacred Purna Kalasham Vessels */}
                  <div className="flex items-center justify-center gap-4 sm:gap-6 mb-5">
                    <PurnaKalasham className="w-11 h-14 sm:w-12 sm:h-16" />
                    <div className="bg-[#FBF1DA] p-2 rounded-full border-2 border-[#E9B44C] shadow-md">
                      <AntiqueGaneshaSeal className="w-20 h-20 sm:w-24 sm:h-24" />
                    </div>
                    <PurnaKalasham className="w-11 h-14 sm:w-12 sm:h-16" />
                  </div>

                  <p className="text-xs tracking-widest uppercase text-[#E9B44C] font-semibold mb-3">
                    Shubha Vivaha Mangalam · Vadakara · Mahe
                  </p>

                  <h1
                    className="font-[var(--font-display)] font-bold leading-[1.08] tracking-wide"
                    style={{
                      fontSize: 'clamp(2.35rem, 4.2vw, 3.5rem)',
                      textWrap: 'balance',
                    }}
                  >
                    <span className="block text-[#FBF1DA]">{WEDDING_DATA.brideName}</span>
                    <span className="block my-2 font-serif italic font-normal text-2xl sm:text-3xl text-[#E9B44C]">
                      with
                    </span>
                    <span className="block text-[#FBF1DA]">{WEDDING_DATA.groomName}</span>
                  </h1>
                  <p className="mt-2.5 font-serif font-light text-xs sm:text-sm text-[#FBF1DA]/85 max-w-sm leading-relaxed">
                    S/o Mr. Thankappan.V &amp; Mrs. Vijayalakshmi P.K., Thanikkal House,
                    Thekkethara, Puduserry, Palakkad.
                  </p>
                </div>
              </div>

              {/* Dual Celebration Dates on the Left Cover */}
              <div className="mt-8 pt-6 border-t border-[#E9B44C]/40 space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-center">
                  <div className="p-3.5 bg-[#7C151B]/85 border border-[#E9B44C]/55 rounded-sm">
                    <span className="block text-[11px] uppercase tracking-widest text-[#E9B44C] font-semibold">
                      Kalyana Thalennu
                    </span>
                    <p className="mt-1 font-[var(--font-display)] font-bold text-lg text-[#FBF1DA] tabular-nums">
                      Sat, 30 Jan 2027
                    </p>
                    <p className="mt-0.5 text-sm text-[#FBF1DA]/85">
                      5:00 PM onwards · Vadakara
                    </p>
                  </div>

                  <div className="p-3.5 bg-[#7C151B]/85 border border-[#E9B44C]/55 rounded-sm">
                    <span className="block text-[11px] uppercase tracking-widest text-[#E9B44C] font-semibold">
                      Wedding Muhurtham
                    </span>
                    <p className="mt-1 font-[var(--font-display)] font-bold text-lg text-[#FBF1DA] tabular-nums">
                      Sun, 31 Jan 2027
                    </p>
                    <p className="mt-0.5 text-sm text-[#FBF1DA]/85 tabular-nums">
                      10:00 AM – 10:45 AM · Mahe
                    </p>
                  </div>
                </div>

                <div className="no-print flex flex-wrap items-center justify-center gap-3 pt-2">
                  <button
                    type="button"
                    onClick={handleNativeShare}
                    className="inline-flex items-center gap-2 px-4 py-2.5 min-h-[42px] text-sm font-semibold bg-[#E9B44C] text-[#560D12] hover:bg-[#FBF1DA] transition-colors rounded-sm whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    <Share2 className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Share Digital Invite</span>
                  </button>

                  <button
                    type="button"
                    onClick={handleCopyInviteLink}
                    className="inline-flex items-center gap-2 px-4 py-2.5 min-h-[42px] text-sm font-medium border border-[#E9B44C]/65 text-[#FBF1DA] hover:bg-[#7C151B] transition-colors rounded-sm whitespace-nowrap shrink-0 cursor-pointer"
                  >
                    {copiedLink ? (
                      <>
                        <Check className="w-3.5 h-3.5 text-[#E9B44C]" aria-hidden="true" />
                        <span className="text-[#E9B44C]">Invite Link Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="w-3.5 h-3.5 text-[#E9B44C]" aria-hidden="true" />
                        <span>Copy Invite Link</span>
                      </>
                    )}
                  </button>
                </div>
              </div>
            </div>

            {/* RIGHT FOLIO: Sandalwood & Turmeric-Silk Parchment Invitation */}
            <div className="relative bg-gradient-to-b from-[#FBF1DA] via-[#F8E9C8] to-[#F4DFB4] p-6 sm:p-10 flex flex-col justify-between text-center lg:text-left">
              <AntiqueCornerMandala
                className="w-12 h-12 absolute top-2 right-2 pointer-events-none"
                flipX
              />
              <AntiqueCornerMandala
                className="w-12 h-12 absolute bottom-2 right-2 pointer-events-none"
                flipX
                flipY
              />

              <div>
                <div className="flex items-center justify-center lg:justify-between gap-4 mb-5">
                  <span className="text-xs uppercase tracking-widest font-semibold text-[#B3261E]">
                    From the Bride’s Parents
                  </span>
                  <HangingLotusDrop className="hidden sm:block w-8 h-16 -mt-4 opacity-95" />
                </div>

                <h2 className="font-[var(--font-display)] font-bold text-2xl sm:text-3xl text-[#7C151B]">
                  Mr. Murali.B &amp; Mrs. Reeja.P.P
                </h2>
                <p className="mt-1.5 text-base text-[#5F3F34]">
                  Thraya, Padinjare Puthiyaduth, Madapally College P.O., Vadakara, Kozhikode
                </p>

                <div className="my-6 h-[1px] bg-[#D48817]/45" />

                <p className="font-serif italic text-sm sm:text-base text-[#5F3F34] leading-relaxed">
                  With the blessings of our families, we cordially invite you to join the Kalyana
                  Thalennu celebration and the sacred wedding of our daughter Dr. Jothika.M with
                  Hariharan.V.T.
                </p>

                <div className="mt-5">
                  <p className="font-[var(--font-display)] font-bold text-xl sm:text-2xl text-[#7C151B] leading-snug">
                    {WEDDING_DATA.groomName}
                  </p>
                  <p className="mt-1 font-serif font-light text-xs sm:text-sm text-[#5F3F34] leading-relaxed">
                    S/o Mr. Thankappan.V &amp; Mrs. Vijayalakshmi P.K., Thanikkal House,
                    Thekkethara, Puduserry, Palakkad.
                  </p>
                </div>

                {/* Kalyana Thalennu & Wedding Summary */}
                <div className="mt-7 space-y-4 border-t border-[#D48817]/40 pt-6">
                  <div className="pb-4 border-b border-[#D48817]/25">
                    <p className="text-xs uppercase tracking-wider font-semibold text-[#B3261E]">
                      01. Kalyana Thalennu · Saturday
                    </p>
                    <p className="font-[var(--font-display)] font-bold text-lg text-[#7C151B]">
                      30 January 2027 · Starts from 5:00 PM onwards
                    </p>
                    <p className="text-sm text-[#5F3F34]">
                      At &quot;Thraya&quot;, Madapally College P.O., Vadakara
                    </p>
                  </div>

                  <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 pt-1">
                    <div>
                      <p className="text-xs uppercase tracking-wider font-semibold text-[#B3261E]">
                        02. Wedding Muhurtham · Sunday
                      </p>
                      <p className="font-[var(--font-display)] font-bold text-lg text-[#7C151B]">
                        31 January 2027 · 10:00 AM – 10:45 AM
                      </p>
                      <p className="text-sm text-[#5F3F34]">
                        Cacatte Conventional Centre, Manjakkal, Mahe
                      </p>
                    </div>
                    <a
                      href={WEDDING_DATA.mapsUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="no-print inline-flex items-center justify-center gap-1.5 px-3.5 py-2 min-h-[38px] text-sm font-medium bg-[#7C151B] text-[#FBF1DA] hover:bg-[#560D12] transition-colors rounded-sm whitespace-nowrap shrink-0"
                    >
                      <MapPin className="w-3.5 h-3.5 text-[#E9B44C]" aria-hidden="true" />
                      <span>Mahe Map</span>
                    </a>
                  </div>
                </div>
              </div>

              <div className="no-print mt-7 pt-4 border-t border-[#D48817]/35 flex flex-wrap items-center justify-center lg:justify-between gap-3">
                <span className="text-sm italic text-[#7C151B]">
                  Your presence and blessings are our greatest gift
                </span>
                <a
                  href="#blessings-form"
                  className="text-sm font-semibold text-[#7C151B] underline underline-offset-4 decoration-[#D48817] hover:text-[#B3261E]"
                >
                  Send Blessings →
                </a>
              </div>
            </div>
          </motion.div>
        </section>

        {/* Sacred Padma Lotus Mandala Countdown */}
        <section className="max-w-6xl mx-auto px-4 sm:px-8 pb-8">
          <CountdownStrip />
        </section>

        {/* Two-Day Celebrations: Kalyana Thalennu & Wedding Muhurtham */}
        <section id="programs" className="max-w-5xl mx-auto px-4 sm:px-8 py-10 sm:py-14">
          <div className="text-center mb-8">
            <LotusDivider />
            <h2 className="mt-4 font-[var(--font-display)] font-bold text-3xl sm:text-4xl text-[#FBF1DA]">
              Celebration Programs
            </h2>
            <p className="mt-2 text-base text-[#E9B44C] max-w-xl mx-auto">
              Join our daughter’s Kalyana Thalennu in Vadakara and the Wedding Muhurtham in Mahe
            </p>

            {/* Interactive Day Segmented Control */}
            <div className="no-print mt-6 inline-flex flex-wrap justify-center items-center gap-1 p-1 bg-[#560D12] border border-[#E9B44C]/55 rounded-sm">
              <button
                type="button"
                onClick={() => setProgramTab('both')}
                className={`px-4 py-2 text-xs sm:text-sm font-medium rounded-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  programTab === 'both'
                    ? 'bg-[#E9B44C] text-[#560D12] font-semibold'
                    : 'text-[#FBF1DA]/85 hover:text-[#FBF1DA]'
                }`}
              >
                Both Days
              </button>
              <button
                type="button"
                onClick={() => setProgramTab('thalennu')}
                className={`px-4 py-2 text-xs sm:text-sm font-medium rounded-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  programTab === 'thalennu'
                    ? 'bg-[#E9B44C] text-[#560D12] font-semibold'
                    : 'text-[#FBF1DA]/85 hover:text-[#FBF1DA]'
                }`}
              >
                30 Jan · Kalyana Thalennu
              </button>
              <button
                type="button"
                onClick={() => setProgramTab('wedding')}
                className={`px-4 py-2 text-xs sm:text-sm font-medium rounded-sm transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                  programTab === 'wedding'
                    ? 'bg-[#E9B44C] text-[#560D12] font-semibold'
                    : 'text-[#FBF1DA]/85 hover:text-[#FBF1DA]'
                }`}
              >
                31 Jan · Wedding Day
              </button>
            </div>
          </div>

          <div className="space-y-8">
            {/* Day 1: Kalyana Thalennu (30 Jan 2027 — Starts from 5:00 PM onwards, no hourly breakdown) */}
            {(programTab === 'both' || programTab === 'thalennu') && (
              <div className="relative bg-gradient-to-b from-[#FBF1DA] to-[#F4DFB4] border-2 border-[#E9B44C] px-6 sm:px-14 py-9 sm:py-11 rounded-sm shadow-lg">
                <ThaliyolaBindingEyelet className="hidden sm:block absolute top-1/2 -translate-y-1/2 left-3" />
                <ThaliyolaBindingEyelet className="hidden sm:block absolute top-1/2 -translate-y-1/2 right-3" />
                <AntiqueCornerMandala className="w-11 h-11 absolute top-2 left-2 pointer-events-none" />
                <AntiqueCornerMandala
                  className="w-11 h-11 absolute top-2 right-2 pointer-events-none"
                  flipX
                />

                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-[#D48817]/40">
                  <div>
                    <p className="text-xs tracking-widest uppercase text-[#B3261E] font-semibold">
                      {WEDDING_DATA.thalennuDate}
                    </p>
                    <h3 className="mt-1 font-[var(--font-display)] font-bold text-2xl sm:text-3xl text-[#7C151B]">
                      Kalyana Thalennu — Our Daughter’s Eve
                    </h3>
                    <p className="mt-1 text-base text-[#5F3F34]">
                      {WEDDING_DATA.thalennuAddress}
                    </p>
                  </div>

                  <div className="no-print flex flex-wrap gap-2.5 shrink-0">
                    <button
                      type="button"
                      onClick={() => handleDownloadIcs('thalennu')}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 min-h-[40px] text-xs font-medium bg-[#7C151B] text-[#FBF1DA] hover:bg-[#560D12] border border-[#D48817] rounded-sm whitespace-nowrap cursor-pointer"
                    >
                      <CalendarPlus className="w-3.5 h-3.5 text-[#E9B44C]" aria-hidden="true" />
                      <span>
                        {calendarSaved === 'thalennu' ? 'Saved' : 'Save 30 Jan (.ics)'}
                      </span>
                    </button>
                    <a
                      href={buildGoogleCalendarUrl('thalennu')}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 min-h-[40px] text-xs font-medium border border-[#7C151B]/55 text-[#7C151B] hover:bg-[#FBF1DA] rounded-sm whitespace-nowrap"
                    >
                      <span>Google Calendar</span>
                    </a>
                  </div>
                </div>

                {/* Single Simple Invitation Block for Kalyana Thalennu (5:00 PM onwards) */}
                <div className="pt-7 grid grid-cols-1 md:grid-cols-[240px_1fr] gap-4 md:gap-8 items-start">
                  <div className="flex items-center gap-3.5">
                    <AntiqueCeremonyMotif motif="lamp" />
                    <div>
                      <span className="block text-xs text-[#B3261E] font-semibold uppercase tracking-wider">
                        Celebration Time
                      </span>
                      <span className="font-[var(--font-display)] font-bold text-lg text-[#7C151B]">
                        {WEDDING_DATA.thalennuSummary.time}
                      </span>
                    </div>
                  </div>
                  <div>
                    <h4 className="font-[var(--font-display)] font-bold text-xl text-[#2A1610]">
                      {WEDDING_DATA.thalennuSummary.title}
                    </h4>
                    <p className="mt-1.5 text-base sm:text-lg text-[#5F3F34] leading-relaxed">
                      {WEDDING_DATA.thalennuSummary.description}
                    </p>
                  </div>
                </div>
              </div>
            )}

            {/* Day 2: Wedding Muhurtham & Sadya (31 Jan 2027) */}
            {(programTab === 'both' || programTab === 'wedding') && (
              <div className="relative bg-gradient-to-b from-[#FBF1DA] to-[#F4DFB4] border-2 border-[#E9B44C] px-6 sm:px-14 py-9 sm:py-11 rounded-sm shadow-lg">
                <ThaliyolaBindingEyelet className="hidden sm:block absolute top-1/2 -translate-y-1/2 left-3" />
                <ThaliyolaBindingEyelet className="hidden sm:block absolute top-1/2 -translate-y-1/2 right-3" />
                <AntiqueCornerMandala className="w-11 h-11 absolute top-2 left-2 pointer-events-none" />
                <AntiqueCornerMandala
                  className="w-11 h-11 absolute top-2 right-2 pointer-events-none"
                  flipX
                />

                <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-[#D48817]/40">
                  <div>
                    <p className="text-xs tracking-widest uppercase text-[#B3261E] font-semibold">
                      {WEDDING_DATA.dateDisplay}
                    </p>
                    <h3 className="mt-1 font-[var(--font-display)] font-bold text-2xl sm:text-3xl text-[#7C151B]">
                      Wedding Muhurtham &amp; Sadya
                    </h3>
                    <p className="mt-1 text-base text-[#5F3F34]">
                      {WEDDING_DATA.venueName}, {WEDDING_DATA.venueAddress}
                    </p>
                  </div>

                  <div className="no-print flex flex-wrap gap-2.5 shrink-0">
                    <button
                      type="button"
                      onClick={() => handleDownloadIcs('wedding')}
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 min-h-[40px] text-xs font-medium bg-[#7C151B] text-[#FBF1DA] hover:bg-[#560D12] border border-[#D48817] rounded-sm whitespace-nowrap cursor-pointer"
                    >
                      <CalendarPlus className="w-3.5 h-3.5 text-[#E9B44C]" aria-hidden="true" />
                      <span>
                        {calendarSaved === 'wedding' ? 'Saved' : 'Save 31 Jan (.ics)'}
                      </span>
                    </button>
                    <a
                      href={buildGoogleCalendarUrl('wedding')}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3.5 py-2 min-h-[40px] text-xs font-medium border border-[#7C151B]/55 text-[#7C151B] hover:bg-[#FBF1DA] rounded-sm whitespace-nowrap"
                    >
                      <span>Google Calendar</span>
                    </a>
                  </div>
                </div>

                <div className="divide-y divide-[#D48817]/30">
                  {WEDDING_DATA.weddingDayProgram.map((item, idx) => (
                    <div
                      key={item.time}
                      className="py-6 grid grid-cols-1 md:grid-cols-[240px_1fr] gap-4 md:gap-8 items-start"
                    >
                      <div className="flex items-center gap-3.5">
                        <AntiqueCeremonyMotif motif={item.motif} />
                        <div>
                          <span className="block text-xs text-[#B3261E] font-semibold tabular-nums">
                            0{idx + 1}.
                          </span>
                          <span className="font-[var(--font-display)] font-bold text-lg text-[#7C151B] tabular-nums">
                            {item.time}
                          </span>
                        </div>
                      </div>
                      <div>
                        <h4 className="font-[var(--font-display)] font-bold text-xl text-[#2A1610]">
                          {item.title}
                        </h4>
                        <p className="mt-1 text-base sm:text-lg text-[#5F3F34] leading-relaxed">
                          {item.description}
                        </p>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </section>

        {/* Two Families Heritage Folio & Interactive Lamp Blessing */}
        <section id="families" className="max-w-5xl mx-auto px-4 sm:px-8 py-12 sm:py-16">
          <div className="text-center mb-12">
            <LotusDivider />
            <h2 className="mt-4 font-[var(--font-display)] font-bold text-3xl sm:text-4xl text-[#FBF1DA]">
              Two Families United
            </h2>
            <p className="mt-2 text-base text-[#E9B44C] max-w-xl mx-auto">
              From the coastal heritage of Vadakara and the heartland of Palakkad to Mahe
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-[1fr_auto_1fr] items-center gap-8">
            {/* Bride's Family Parchment Card */}
            <article className="relative bg-[#FBF1DA] border-2 border-[#E9B44C] p-7 sm:p-8 rounded-sm text-center lg:text-left shadow-lg">
              <HangingLotusDrop className="w-8 h-16 absolute -top-2 right-5 pointer-events-none opacity-90" />
              <p className="text-xs tracking-widest uppercase text-[#B3261E] font-semibold">
                {WEDDING_DATA.families[0].role}
              </p>
              <h3 className="mt-2 font-[var(--font-display)] font-bold text-2xl sm:text-3xl text-[#7C151B]">
                {WEDDING_DATA.families[0].personName}
              </h3>
              <p className="mt-2 text-base text-[#5F3F34]">
                {WEDDING_DATA.families[0].relation}{' '}
                <strong className="font-semibold text-[#2A1610]">
                  {WEDDING_DATA.families[0].parents}
                </strong>
              </p>

              <div className="mt-5 pt-5 border-t border-[#D48817]/35 text-base text-[#5F3F34] leading-relaxed">
                {WEDDING_DATA.families[0].addressLines.map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
              </div>

              {WEDDING_DATA.families[0].phones && (
                <div className="mt-5 pt-4 border-t border-[#D48817]/30 flex flex-wrap items-center justify-center lg:justify-start gap-4">
                  {WEDDING_DATA.families[0].phones.map((phone) => (
                    <a
                      key={phone.tel}
                      href={`tel:${phone.tel}`}
                      className="inline-flex items-center gap-1.5 text-base font-semibold text-[#7C151B] hover:text-[#B3261E] hover:underline underline-offset-4 tabular-nums min-h-[40px]"
                    >
                      <Phone className="w-3.5 h-3.5 text-[#D48817]" aria-hidden="true" />
                      <span>{phone.display}</span>
                    </a>
                  ))}
                </div>
              )}
            </article>

            {/* Center Interactive Hanging Thookkuvilakku Brass Lamp */}
            <div className="flex flex-col items-center justify-center py-2 max-w-[200px] mx-auto text-center">
              <HangingThookkuvilakku className="w-20 h-36" lit={lampBlessed} />
              <span className="mt-1 font-serif italic text-xl text-[#E9B44C]">
                Shubham Bhavatu
              </span>
              <button
                type="button"
                onClick={() => setLampBlessed((prev) => !prev)}
                className="no-print mt-3 inline-flex items-center gap-1.5 px-3.5 py-2 min-h-[38px] text-xs font-medium bg-[#560D12] text-[#E9B44C] border border-[#E9B44C]/65 hover:bg-[#E9B44C] hover:text-[#560D12] transition-colors rounded-sm whitespace-nowrap cursor-pointer"
              >
                <Flame className="w-3.5 h-3.5" aria-hidden="true" />
                <span>
                  {lampBlessed ? 'Lamp Lit with Blessings' : 'Light the Lamp'}
                </span>
              </button>
            </div>

            {/* Groom's Family Parchment Card */}
            <article className="relative bg-[#FBF1DA] border-2 border-[#E9B44C] p-7 sm:p-8 rounded-sm text-center lg:text-right shadow-lg">
              <HangingLotusDrop className="w-8 h-16 absolute -top-2 left-5 pointer-events-none opacity-90" />
              <p className="text-xs tracking-widest uppercase text-[#B3261E] font-semibold">
                {WEDDING_DATA.families[1].role}
              </p>
              <h3 className="mt-2 font-[var(--font-display)] font-bold text-2xl sm:text-3xl text-[#7C151B]">
                {WEDDING_DATA.families[1].personName}
              </h3>
              <p className="mt-2 text-base text-[#5F3F34]">
                {WEDDING_DATA.families[1].relation}{' '}
                <strong className="font-semibold text-[#2A1610]">
                  {WEDDING_DATA.families[1].parents}
                </strong>
              </p>

              <div className="mt-5 pt-5 border-t border-[#D48817]/35 text-base text-[#5F3F34] leading-relaxed">
                {WEDDING_DATA.families[1].addressLines.map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
              </div>

              <div className="mt-5 pt-4 border-t border-[#D48817]/30 text-xs font-semibold tracking-wider uppercase text-[#B3261E]">
                {WEDDING_DATA.families[1].region}
              </div>
            </article>
          </div>
        </section>

        {/* Venues, Scannable Antique QR Pass & Warm Blessings */}
        <section id="venue" className="max-w-5xl mx-auto px-4 sm:px-8 py-12 sm:py-16">
          <div className="text-center mb-12">
            <LotusDivider />
            <h2 className="mt-4 font-[var(--font-display)] font-bold text-3xl sm:text-4xl text-[#FBF1DA]">
              Venues &amp; Warm Blessings
            </h2>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-stretch">
            {/* Venues & Location QR Seal */}
            <div className="relative p-7 sm:p-9 bg-[#560D12] text-[#FBF1DA] border-2 border-[#E9B44C] rounded-sm flex flex-col justify-between shadow-lg">
              <HangingLotusDrop className="w-8 h-16 absolute -top-2 right-5 pointer-events-none" />
              <div className="space-y-6">
                <div>
                  <p className="text-xs tracking-widest uppercase text-[#E9B44C] font-semibold">
                    Kalyana Thalennu · 30 Jan · Starts 5:00 PM onwards
                  </p>
                  <h3 className="mt-1 font-[var(--font-display)] font-bold text-xl sm:text-2xl text-[#FBF1DA]">
                    {WEDDING_DATA.thalennuVenue}
                  </h3>
                  <p className="mt-1 text-base text-[#FBF1DA]/85">
                    {WEDDING_DATA.thalennuAddress}
                  </p>
                </div>

                <div className="h-[1px] bg-[#E9B44C]/35" />

                <div>
                  <p className="text-xs tracking-widest uppercase text-[#E9B44C] font-semibold">
                    Wedding Venue · 31 January
                  </p>
                  <h3 className="mt-1 font-[var(--font-display)] font-bold text-2xl sm:text-3xl text-[#FBF1DA]">
                    {WEDDING_DATA.venueName}
                  </h3>
                  <p className="mt-1 text-base font-medium text-[#E9B44C]">
                    {WEDDING_DATA.venueLocality}
                  </p>
                  <p className="mt-2 text-base text-[#FBF1DA]/85 leading-relaxed max-w-md">
                    {WEDDING_DATA.venueAddress}
                  </p>
                </div>
              </div>

              <div className="mt-8 pt-7 border-t border-[#E9B44C]/35 flex flex-col sm:flex-row items-center gap-6">
                <div className="shrink-0">
                  <LocationQR />
                </div>
                <div className="text-center sm:text-left">
                  <p className="font-[var(--font-display)] font-bold text-lg text-[#FBF1DA]">
                    Scan for Mahe location
                  </p>
                  <p className="mt-1 text-sm text-[#FBF1DA]/80 leading-relaxed">
                    Near Mahe Boat House, Boulevard Road, Manjakkal, Mahe.
                  </p>
                  <a
                    href={WEDDING_DATA.mapsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="no-print mt-4 inline-flex items-center gap-2 px-4 py-2.5 min-h-[42px] text-sm font-semibold bg-[#E9B44C] text-[#560D12] hover:bg-[#FBF1DA] transition-colors rounded-sm whitespace-nowrap shrink-0"
                  >
                    <MapPin className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Open Mahe Directions</span>
                  </a>
                </div>
              </div>
            </div>

            {/* Sandalwood Parchment Blessings Composer */}
            <div
              id="blessings-form"
              className="no-print p-7 sm:p-9 bg-[#FBF1DA] border-2 border-[#E9B44C] rounded-sm flex flex-col justify-between shadow-lg"
            >
              <div>
                <p className="text-xs tracking-widest uppercase text-[#B3261E] font-semibold">
                  Warm Blessings
                </p>
                <h3 className="mt-2 font-[var(--font-display)] font-bold text-2xl sm:text-3xl text-[#7C151B]">
                  Send Your Blessings
                </h3>
                <p className="mt-2 text-base text-[#5F3F34] leading-relaxed">
                  Share your prayers and warm wishes for Dr. Jothika.M &amp; Hariharan.V.T
                  directly with the family on WhatsApp.
                </p>

                <form onSubmit={handleSendBlessingsWhatsApp} className="mt-6 space-y-4">
                  <div>
                    <label
                      htmlFor="guest-name"
                      className="block text-sm font-semibold text-[#2A1610] mb-1.5"
                    >
                      Your Name / Family Name
                    </label>
                    <input
                      id="guest-name"
                      type="text"
                      value={guestName}
                      onChange={(e) => {
                        setGuestName(e.target.value);
                        if (formError) setFormError('');
                      }}
                      placeholder="e.g. Rajesh Nair & Family"
                      className="w-full px-3.5 py-2.5 min-h-[44px] text-base bg-[#FFF9EC] border border-[#D48817]/55 rounded-sm text-[#2A1610] placeholder:text-[#5F3F34]/60 focus:outline-none focus:border-[#7C151B] focus:ring-1 focus:ring-[#7C151B]"
                    />
                  </div>

                  <div>
                    <label
                      htmlFor="blessing-note"
                      className="block text-sm font-semibold text-[#2A1610] mb-1.5"
                    >
                      Your Blessings &amp; Wishes
                    </label>
                    <textarea
                      id="blessing-note"
                      rows={4}
                      value={blessingNote}
                      onChange={(e) => setBlessingNote(e.target.value)}
                      placeholder="Wishing Dr. Jothika & Hariharan a blessed and joyful life together..."
                      className="w-full px-3.5 py-2.5 text-base bg-[#FFF9EC] border border-[#D48817]/55 rounded-sm text-[#2A1610] placeholder:text-[#5F3F34]/60 focus:outline-none focus:border-[#7C151B] focus:ring-1 focus:ring-[#7C151B]"
                    />
                  </div>

                  {formError && (
                    <p role="alert" className="text-xs font-semibold text-[#B3261E]">
                      {formError}
                    </p>
                  )}

                  <div className="pt-2 flex flex-wrap items-center gap-3">
                    <button
                      type="submit"
                      className="inline-flex items-center gap-2 px-5 py-3 min-h-[44px] text-base font-medium bg-[#7C151B] text-[#FBF1DA] hover:bg-[#560D12] border border-[#D48817] transition-colors rounded-sm whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      <MessageCircle className="w-4 h-4 text-[#E9B44C]" aria-hidden="true" />
                      <span>Send via WhatsApp</span>
                    </button>

                    <button
                      type="button"
                      onClick={handleCopyBlessingsMessage}
                      className="inline-flex items-center gap-2 px-4 py-3 min-h-[44px] text-sm font-medium border border-[#D48817]/60 text-[#5F3F34] hover:text-[#2A1610] hover:bg-[#F4DFB4] transition-colors rounded-sm whitespace-nowrap shrink-0 cursor-pointer"
                    >
                      {copiedWishes ? (
                        <>
                          <Check className="w-3.5 h-3.5 text-[#245938]" aria-hidden="true" />
                          <span className="text-[#245938] font-semibold">Message Copied</span>
                        </>
                      ) : (
                        <>
                          <Copy className="w-3.5 h-3.5 text-[#D48817]" aria-hidden="true" />
                          <span>Copy Message</span>
                        </>
                      )}
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </section>

        {/* Closing Host Signature Medallion */}
        <section className="max-w-3xl mx-auto px-4 sm:px-8 pt-2 pb-16 text-center">
          <div className="bg-[#FBF1DA] border-2 border-[#E9B44C] py-8 px-6 rounded-sm shadow-md">
            <LotusDivider />
            <p className="mt-4 font-serif italic text-xl sm:text-2xl text-[#B3261E]">
              {WEDDING_DATA.hostClosing}
            </p>
            <p className="mt-1 font-[var(--font-display)] font-bold text-2xl sm:text-3xl text-[#7C151B] tracking-wide">
              {WEDDING_DATA.hostName}
            </p>
          </div>
        </section>
      </main>

      {/* Kumkum & Gold Footer */}
      <footer className="no-print border-t border-[#E9B44C]/45 bg-[#560D12] text-[#FBF1DA]/85">
        <div className="max-w-6xl mx-auto px-5 sm:px-8 py-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-sm">
          <div>
            <span className="font-[var(--font-display)] font-bold text-[#E9B44C]">
              Dr. Jothika.M &amp; Hariharan.V.T
            </span>
            <span className="mx-2 text-[#E9B44C]" aria-hidden="true">
              ·
            </span>
            <span className="tabular-nums">30 &amp; 31 January 2027</span>
            <span className="mx-2 text-[#E9B44C]" aria-hidden="true">
              ·
            </span>
            <span>Vadakara &amp; Mahe</span>
          </div>

          <div className="flex items-center gap-5">
            <button
              type="button"
              onClick={() => window.print()}
              className="inline-flex items-center gap-1.5 hover:text-[#E9B44C] transition-colors cursor-pointer"
            >
              <Printer className="w-3.5 h-3.5 text-[#E9B44C]" aria-hidden="true" />
              <span>Print Invite</span>
            </button>
            <button
              type="button"
              onClick={handleShareWhatsApp}
              className="inline-flex items-center gap-1.5 hover:text-[#E9B44C] transition-colors cursor-pointer"
            >
              <MessageCircle className="w-3.5 h-3.5 text-[#E9B44C]" aria-hidden="true" />
              <span>Forward on WhatsApp</span>
            </button>
          </div>
        </div>
      </footer>

      {/* Bottom Hindu Toran & Mango-Leaf Border */}
      <AntiqueBorderWeave />
    </div>
  );
}
