import { useState, type FormEvent } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { X, CheckCircle2, Calendar, Users, Sparkles, Building2 } from 'lucide-react';
import { PORTFOLIO_DISCLAIMER } from '../data/esgData';

interface InquiryModalProps {
  isOpen: boolean;
  variant: 'wedding' | 'corporate';
  onClose: () => void;
  defaultGuests?: number;
  defaultCoupleOrOrg?: string;
}

export function InquiryModal({
  isOpen,
  variant,
  onClose,
  defaultGuests = 180,
  defaultCoupleOrOrg = '',
}: InquiryModalProps) {
  const [submitted, setSubmitted] = useState(false);

  // Wedding-specific fields (strictly NO company or corporate email!)
  const [coupleNames, setCoupleNames] = useState(
    variant === 'wedding' ? defaultCoupleOrOrg : '',
  );
  const [preferredDate, setPreferredDate] = useState('2026-10-18');
  const [celebrationType, setCelebrationType] = useState('Grand Heritage Ballroom Banquet');
  const [weddingGuests, setWeddingGuests] = useState(String(defaultGuests));
  const [personalEmail, setPersonalEmail] = useState('');
  const [weddingNotes, setWeddingNotes] = useState('');

  // Corporate-specific fields
  const [plannerName, setPlannerName] = useState('');
  const [organization, setOrganization] = useState(
    variant === 'corporate' ? defaultCoupleOrOrg : '',
  );
  const [workEmail, setWorkEmail] = useState('');
  const [eventFormat, setEventFormat] = useState('Regional Leadership & MICE Conference');
  const [delegates, setDelegates] = useState(String(defaultGuests));
  const [corporateNotes, setCorporateNotes] = useState('');

  const isWedding = variant === 'wedding';

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const handleClose = () => {
    setSubmitted(false);
    onClose();
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-labelledby="inquiry-modal-title"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="no-print fixed inset-0 z-50 flex items-center justify-center bg-black/65 p-4"
          onClick={handleClose}
        >
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.97 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.97 }}
            transition={{ type: 'spring', stiffness: 360, damping: 32 }}
            className={`relative max-h-[92vh] w-full max-w-xl overflow-y-auto rounded-3xl border p-6 shadow-2xl sm:p-9 ${
              isWedding
                ? 'border-[#C39A6B]/45 bg-[#FDF8F3] text-[#2D1824]'
                : 'border-[#C5A46D]/40 bg-[#0B1B22] text-[#F4F7F6]'
            }`}
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={handleClose}
              aria-label="Close modal"
              className={`absolute top-5 right-5 flex h-9 w-9 items-center justify-center rounded-full border transition-colors ${
                isWedding
                  ? 'border-[#C39A6B]/30 bg-white/70 text-[#2D1824] hover:bg-[#2D1824] hover:text-white'
                  : 'border-white/15 bg-white/10 text-white hover:bg-[#1F6B4E]'
              }`}
            >
              <X className="h-4 w-4" />
            </button>

            {submitted ? (
              <div className="py-6 text-center">
                <motion.div
                  initial={{ scale: 0.6, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                  className={`mx-auto flex h-14 w-14 items-center justify-center rounded-full ${
                    isWedding ? 'bg-[#2D1824] text-[#FFFFFF]' : 'bg-[#1F6B4E] text-[#FFFFFF]'
                  }`}
                >
                  <CheckCircle2 className="h-7 w-7" />
                </motion.div>
                <p className="mt-5 text-[11px] font-semibold tracking-[0.24em] uppercase opacity-70">
                  Simulated Inquiry Recorded
                </p>
                <h3 id="inquiry-modal-title" className="mt-2 font-serif text-3xl font-medium">
                  {isWedding
                    ? 'Your Private Viewing Preview Is Ready'
                    : 'Your ESG Proposal Brief Preview Is Ready'}
                </h3>
                <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed opacity-80">
                  {isWedding
                    ? `Thank you${coupleNames ? `, ${coupleNames}` : ''}. In a live booking flow, our Capitol Kempinski Singapore Wedding Atelier would prepare a private viewing and EarthCheck sustainable celebration consultation for your ${weddingGuests || defaultGuests}-guest wedding.`
                    : `Thank you${plannerName ? `, ${plannerName}` : ''}. In a live RFP workflow, our MICE & Sustainability desk would compile an ISO 20121 VenueCheck dossier and MyEarthCheck EventCalculator estimate for ${organization || 'your organization'}.`}
                </p>

                <div
                  className={`mt-6 rounded-2xl border p-4 text-left text-xs leading-relaxed ${
                    isWedding
                      ? 'border-[#2D1824]/12 bg-black/[0.03] text-[#4C3441]'
                      : 'border-white/12 bg-white/[0.04] text-[#C6D5D2]'
                  }`}
                >
                  <strong className="font-semibold">Demonstration Notice:</strong>{' '}
                  {PORTFOLIO_DISCLAIMER}
                </div>

                <button
                  type="button"
                  onClick={handleClose}
                  className={`mt-6 inline-flex items-center justify-center rounded-full px-7 py-3 text-xs font-medium tracking-[0.18em] uppercase transition-colors ${
                    isWedding
                      ? 'bg-[#2D1824] text-[#FFFFFF] hover:bg-[#412334]'
                      : 'bg-[#1F6B4E] text-[#FFFFFF] hover:bg-[#195940]'
                  }`}
                >
                  Return to Showcase
                </button>
              </div>
            ) : (
              <div>
                <div className="flex items-center gap-2 text-[11px] font-semibold tracking-[0.24em] uppercase">
                  {isWedding ? (
                    <>
                      <Sparkles className="h-3.5 w-3.5 text-[#9A7142]" />
                      <span className="text-[#9A7142]">Wedding Atelier · Singapore</span>
                    </>
                  ) : (
                    <>
                      <Building2 className="h-3.5 w-3.5 text-[#C5A46D]" />
                      <span className="text-[#C5A46D]">MICE &amp; ESG Desk · Singapore</span>
                    </>
                  )}
                </div>

                <h3 id="inquiry-modal-title" className="mt-2 font-serif text-3xl font-medium">
                  {isWedding
                    ? 'Arrange a Private Wedding Consultation'
                    : 'Request a Board-Ready ESG Proposal'}
                </h3>
                <p className="mt-2 text-sm leading-relaxed opacity-75">
                  {isWedding
                    ? 'Share a few details about your celebration at The Capitol Kempinski Hotel Singapore to preview a sustainable wedding dossier.'
                    : 'Provide your event scope to simulate a VenueCheck & MyEarthCheck EventCalculator RFP response.'}
                </p>

                <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                  {isWedding ? (
                    <>
                      <div>
                        <label
                          htmlFor="wedding-couple-names"
                          className="block text-xs font-medium tracking-[0.14em] uppercase opacity-80"
                        >
                          Couple Names
                        </label>
                        <input
                          id="wedding-couple-names"
                          type="text"
                          required
                          placeholder="e.g., Clara Tan & Julian Lim"
                          value={coupleNames}
                          onChange={(e) => setCoupleNames(e.target.value)}
                          className="mt-1.5 w-full rounded-xl border border-[#2D1824]/18 bg-white/80 px-4 py-3 text-sm text-[#2D1824] focus:border-[#C39A6B] focus:outline-none"
                        />
                      </div>

                      <div className="grid gap-4 sm:grid-cols-2">
                        <div>
                          <label
                            htmlFor="wedding-date"
                            className="flex items-center gap-1.5 text-xs font-medium tracking-[0.14em] uppercase opacity-80"
                          >
                            <Calendar className="h-3.5 w-3.5" />
                            <span>Preferred Date</span>
                          </label>
                          <input
                            id="wedding-date"
                            type="date"
                            required
                            value={preferredDate}
                            onChange={(e) => setPreferredDate(e.target.value)}
                            className="mt-1.5 w-full rounded-xl border border-[#2D1824]/18 bg-white/80 px-4 py-3 text-sm text-[#2D1824] focus:border-[#C39A6B] focus:outline-none"
                          />
                        </div>

                        <div>
                          <label
                            htmlFor="wedding-guests"
                            className="flex items-center gap-1.5 text-xs font-medium tracking-[0.14em] uppercase opacity-80"
                          >
                            <Users className="h-3.5 w-3.5" />
                            <span>Estimated Guests</span>
                          </label>
                          <input
                            id="wedding-guests"
                            type="number"
                            min={20}
                            max={1000}
                            required
                            value={weddingGuests}
                            onChange={(e) => setWeddingGuests(e.target.value)}
                            className="tnum mt-1.5 w-full rounded-xl border border-[#2D1824]/18 bg-white/80 px-4 py-3 text-sm text-[#2D1824] focus:border-[#C39A6B] focus:outline-none"
                          />
                        </div>
                      </div>

                      <div className="grid gap-4 sm:grid-cols-2">
                        <div>
                          <label
                            htmlFor="celebration-type"
                            className="block text-xs font-medium tracking-[0.14em] uppercase opacity-80"
                          >
                            Celebration Type
                          </label>
                          <select
                            id="celebration-type"
                            value={celebrationType}
                            onChange={(e) => setCelebrationType(e.target.value)}
                            className="mt-1.5 w-full rounded-xl border border-[#2D1824]/18 bg-white/80 px-4 py-3 text-sm text-[#2D1824] focus:border-[#C39A6B] focus:outline-none"
                          >
                            <option>Grand Heritage Ballroom Banquet</option>
                            <option>Intimate Solemnisation &amp; Dinner</option>
                            <option>Lunch Reception &amp; Tea Ceremony</option>
                            <option>Multi-Day Destination Celebration</option>
                          </select>
                        </div>

                        <div>
                          <label
                            htmlFor="wedding-personal-email"
                            className="block text-xs font-medium tracking-[0.14em] uppercase opacity-80"
                          >
                            Personal Email
                          </label>
                          <input
                            id="wedding-personal-email"
                            type="email"
                            required
                            placeholder="you@example.com"
                            value={personalEmail}
                            onChange={(e) => setPersonalEmail(e.target.value)}
                            className="mt-1.5 w-full rounded-xl border border-[#2D1824]/18 bg-white/80 px-4 py-3 text-sm text-[#2D1824] focus:border-[#C39A6B] focus:outline-none"
                          />
                        </div>
                      </div>

                      <div>
                        <label
                          htmlFor="wedding-notes"
                          className="block text-xs font-medium tracking-[0.14em] uppercase opacity-80"
                        >
                          Celebration Vision (Optional)
                        </label>
                        <textarea
                          id="wedding-notes"
                          rows={2}
                          placeholder="Seasonal local menu, cage-free catering, keepsake impact cards..."
                          value={weddingNotes}
                          onChange={(e) => setWeddingNotes(e.target.value)}
                          className="mt-1.5 w-full rounded-xl border border-[#2D1824]/18 bg-white/80 px-4 py-2.5 text-sm text-[#2D1824] focus:border-[#C39A6B] focus:outline-none"
                        />
                      </div>
                    </>
                  ) : (
                    <>
                      <div className="grid gap-4 sm:grid-cols-2">
                        <div>
                          <label
                            htmlFor="corp-name"
                            className="block text-xs font-medium tracking-[0.14em] uppercase opacity-80"
                          >
                            Planner / Executive Name
                          </label>
                          <input
                            id="corp-name"
                            type="text"
                            required
                            placeholder="e.g., Evelyn Koh"
                            value={plannerName}
                            onChange={(e) => setPlannerName(e.target.value)}
                            className="mt-1.5 w-full rounded-xl border border-white/15 bg-white/[0.07] px-4 py-3 text-sm text-white placeholder:text-white/40 focus:border-[#C5A46D] focus:outline-none"
                          />
                        </div>

                        <div>
                          <label
                            htmlFor="corp-org"
                            className="block text-xs font-medium tracking-[0.14em] uppercase opacity-80"
                          >
                            Organization / Company
                          </label>
                          <input
                            id="corp-org"
                            type="text"
                            required
                            placeholder="e.g., Straits Meridian Capital"
                            value={organization}
                            onChange={(e) => setOrganization(e.target.value)}
                            className="mt-1.5 w-full rounded-xl border border-white/15 bg-white/[0.07] px-4 py-3 text-sm text-white placeholder:text-white/40 focus:border-[#C5A46D] focus:outline-none"
                          />
                        </div>
                      </div>

                      <div className="grid gap-4 sm:grid-cols-2">
                        <div>
                          <label
                            htmlFor="corp-email"
                            className="block text-xs font-medium tracking-[0.14em] uppercase opacity-80"
                          >
                            Work Email
                          </label>
                          <input
                            id="corp-email"
                            type="email"
                            required
                            placeholder="name@organization.com"
                            value={workEmail}
                            onChange={(e) => setWorkEmail(e.target.value)}
                            className="mt-1.5 w-full rounded-xl border border-white/15 bg-white/[0.07] px-4 py-3 text-sm text-white placeholder:text-white/40 focus:border-[#C5A46D] focus:outline-none"
                          />
                        </div>

                        <div>
                          <label
                            htmlFor="corp-delegates"
                            className="block text-xs font-medium tracking-[0.14em] uppercase opacity-80"
                          >
                            Estimated Delegates
                          </label>
                          <input
                            id="corp-delegates"
                            type="number"
                            min={20}
                            max={1000}
                            required
                            value={delegates}
                            onChange={(e) => setDelegates(e.target.value)}
                            className="tnum mt-1.5 w-full rounded-xl border border-white/15 bg-white/[0.07] px-4 py-3 text-sm text-white focus:border-[#C5A46D] focus:outline-none"
                          />
                        </div>
                      </div>

                      <div>
                        <label
                          htmlFor="corp-format"
                          className="block text-xs font-medium tracking-[0.14em] uppercase opacity-80"
                        >
                          Event Format
                        </label>
                        <select
                          id="corp-format"
                          value={eventFormat}
                          onChange={(e) => setEventFormat(e.target.value)}
                          className="mt-1.5 w-full rounded-xl border border-white/15 bg-[#12262E] px-4 py-3 text-sm text-white focus:border-[#C5A46D] focus:outline-none"
                        >
                          <option>Regional Leadership &amp; MICE Conference</option>
                          <option>Board Summit &amp; Executive Retreat</option>
                          <option>Investor Forum &amp; Gala Dinner</option>
                          <option>Multi-Day Industry Symposium</option>
                        </select>
                      </div>

                      <div>
                        <label
                          htmlFor="corp-notes"
                          className="block text-xs font-medium tracking-[0.14em] uppercase opacity-80"
                        >
                          ESG / Procurement Requirements (Optional)
                        </label>
                        <textarea
                          id="corp-notes"
                          rows={2}
                          placeholder="Scope 3 post-event report, ISO 20121 checklist, plastic-free salons..."
                          value={corporateNotes}
                          onChange={(e) => setCorporateNotes(e.target.value)}
                          className="mt-1.5 w-full rounded-xl border border-white/15 bg-white/[0.07] px-4 py-2.5 text-sm text-white placeholder:text-white/40 focus:border-[#C5A46D] focus:outline-none"
                        />
                      </div>
                    </>
                  )}

                  <div
                    className={`rounded-xl border px-3.5 py-2.5 text-[11px] leading-relaxed ${
                      isWedding
                        ? 'border-[#2D1824]/12 bg-black/[0.03] text-[#5B414F]'
                        : 'border-white/12 bg-white/[0.04] text-[#B8CAC6]'
                    }`}
                  >
                    {PORTFOLIO_DISCLAIMER}
                  </div>

                  <div className="flex flex-col-reverse gap-3 pt-1 sm:flex-row sm:justify-end">
                    <button
                      type="button"
                      onClick={handleClose}
                      className={`rounded-full border px-5 py-2.5 text-xs font-medium tracking-[0.16em] uppercase transition-colors ${
                        isWedding
                          ? 'border-[#2D1824]/25 text-[#2D1824] hover:bg-black/5'
                          : 'border-white/20 text-white hover:bg-white/10'
                      }`}
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className={`rounded-full px-6 py-2.5 text-xs font-semibold tracking-[0.16em] uppercase transition-colors ${
                        isWedding
                          ? 'bg-[#2D1824] text-[#FFFFFF] hover:bg-[#412334]'
                          : 'bg-[#1F6B4E] text-[#FFFFFF] hover:bg-[#195940]'
                      }`}
                    >
                      {isWedding ? 'Preview Consultation Request' : 'Preview RFP Submission'}
                    </button>
                  </div>
                </form>
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
