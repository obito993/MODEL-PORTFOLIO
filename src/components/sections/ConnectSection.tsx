import { useState, type ChangeEvent, type FormEvent } from 'react';
import { CheckCircle2, Upload, X } from 'lucide-react';
import Magnet from '@/components/Magnet';
import { SOCIAL_AND_BOOKING } from '@/data/portfolio';

interface UploadedPortrait {
  id: string;
  file: File;
  previewUrl: string;
}

const ENQUIRY_OPTIONS = [
  'Model Booking',
  'Casting',
  'Brand Collaboration',
  'Photography',
  'Content Collaboration',
  'General Enquiry',
] as const;

const ALLOWED_TYPES = new Set(['image/jpeg', 'image/png', 'image/webp']);
const MAX_SIZE_BYTES = 5 * 1024 * 1024;
const MAX_FILES = 5;

function fileToBase64(file: File): Promise<string> {
  return new Promise((resolve, reject) => {
    const reader = new FileReader();
    reader.onload = () => {
      const result = String(reader.result || '');
      resolve(result.split(',')[1] || '');
    };
    reader.onerror = reject;
    reader.readAsDataURL(file);
  });
}

export function ConnectSection() {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [enquiryType, setEnquiryType] = useState<string>(ENQUIRY_OPTIONS[0]);
  const [message, setMessage] = useState('');
  const [honeypot, setHoneypot] = useState('');
  const [portraits, setPortraits] = useState<UploadedPortrait[]>([]);
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [progress, setProgress] = useState(0);
  const [submitted, setSubmitted] = useState(false);

  const handleFiles = (e: ChangeEvent<HTMLInputElement>) => {
    setError(null);
    const files = Array.from(e.target.files || []);
    if (!files.length) return;

    if (portraits.length + files.length > MAX_FILES) {
      setError(`You can upload up to ${MAX_FILES} portraits.`);
      return;
    }

    const valid: UploadedPortrait[] = [];
    for (const file of files) {
      if (!ALLOWED_TYPES.has(file.type)) {
        setError(`"${file.name}" is not supported. Use JPG, PNG, or WebP.`);
        return;
      }
      if (file.size > MAX_SIZE_BYTES) {
        setError(`"${file.name}" exceeds the 5 MB limit.`);
        return;
      }
      valid.push({
        id: `${file.name}-${file.lastModified}-${Math.random()}`,
        file,
        previewUrl: URL.createObjectURL(file),
      });
    }

    setPortraits((prev) => [...prev, ...valid]);
    e.target.value = '';
  };

  const removePortrait = (id: string) => {
    setPortraits((prev) => {
      const target = prev.find((p) => p.id === id);
      if (target) URL.revokeObjectURL(target.previewUrl);
      return prev.filter((p) => p.id !== id);
    });
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!fullName.trim() || !email.trim() || !phone.trim() || !enquiryType) {
      setError('Please fill in all required fields.');
      return;
    }

    setSubmitting(true);
    setProgress(25);

    try {
      const encoded = await Promise.all(
        portraits.map(async (p) => ({
          filename: p.file.name,
          contentType: p.file.type,
          size: p.file.size,
          base64: await fileToBase64(p.file),
        }))
      );
      setProgress(65);

      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          fullName,
          email,
          phone,
          enquiryType,
          message,
          website: honeypot,
          portraits: encoded,
        }),
      });

      const data = await res.json().catch(() => ({}));
      setProgress(100);

      if (!res.ok) {
        throw new Error(data.error || 'Submission failed. Your details have been preserved.');
      }

      setSubmitted(true);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Unable to send enquiry. Please try again.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section id="connect" className="py-24 md:py-36 bg-[#070708] border-t border-[#242429]">
      <div className="max-w-[1440px] mx-auto px-6 md:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-14 items-start">
          {/* Left Editorial Invitation */}
          <div className="lg:col-span-5 space-y-6">
            <span className="font-mono text-xs tracking-[0.28em] uppercase text-[#9E2A33]">
              Connect &amp; Apply
            </span>
            <h2 className="font-display text-4xl md:text-6xl text-[#F5F4F0] leading-[0.95]">
              Modelling &amp; Creative Enquiries
            </h2>
            <p className="text-sm text-[#A1A1AA] leading-relaxed">
              Submit casting enquiries, editorial or commercial collaborations, or modelling
              portraits for review.
            </p>

            <div className="pt-4 border-t border-[#242429] space-y-2 text-xs font-mono uppercase tracking-[0.2em] text-[#A1A1AA]">
              <div>
                Agency: <span className="text-[#F5F4F0]">{SOCIAL_AND_BOOKING.agencyName}</span>
              </div>
              <div>
                Phone:{' '}
                <a
                  href={`tel:${SOCIAL_AND_BOOKING.phone}`}
                  className="text-[#F5F4F0] hover:text-[#9E2A33] transition-colors"
                >
                  {SOCIAL_AND_BOOKING.phone}
                </a>
              </div>
              <div>
                Email:{' '}
                <a
                  href={`mailto:${SOCIAL_AND_BOOKING.bookingEmail}`}
                  className="text-[#F5F4F0] hover:text-[#9E2A33] transition-colors"
                >
                  {SOCIAL_AND_BOOKING.bookingEmail}
                </a>
              </div>
              <div>
                Instagram:{' '}
                <a
                  href={SOCIAL_AND_BOOKING.instagramUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="text-[#F5F4F0] hover:text-[#9E2A33] transition-colors"
                >
                  {SOCIAL_AND_BOOKING.instagramHandle}
                </a>
              </div>
            </div>
          </div>

          {/* Right Application Form */}
          <div className="lg:col-span-7 bg-[#111114] border border-[#242429] rounded-sm p-6 md:p-10">
            {submitted ? (
              <div className="py-12 text-center space-y-4">
                <CheckCircle2 className="w-10 h-10 text-[#9E2A33] mx-auto" />
                <h3 className="font-display text-3xl text-[#F5F4F0]">Enquiry Received</h3>
                <p className="text-sm text-[#A1A1AA] max-w-md mx-auto">
                  Thank you, {fullName}. Your enquiry and {portraits.length} portrait(s) have been
                  submitted.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-6" noValidate>
                {/* Honeypot */}
                <input
                  type="text"
                  name="website"
                  value={honeypot}
                  onChange={(e) => setHoneypot(e.target.value)}
                  tabIndex={-1}
                  autoComplete="off"
                  className="hidden"
                  aria-hidden="true"
                />

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="fullName" className="block text-xs font-mono uppercase tracking-[0.2em] text-[#A1A1AA] mb-2">
                      Full Name *
                    </label>
                    <input
                      id="fullName"
                      type="text"
                      required
                      value={fullName}
                      onChange={(e) => setFullName(e.target.value)}
                      className="w-full bg-[#070708] border border-[#242429] focus:border-[#9E2A33] rounded-sm px-4 py-3 text-sm text-[#F5F4F0] outline-none transition-colors"
                    />
                  </div>

                  <div>
                    <label htmlFor="email" className="block text-xs font-mono uppercase tracking-[0.2em] text-[#A1A1AA] mb-2">
                      Email Address *
                    </label>
                    <input
                      id="email"
                      type="email"
                      required
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      className="w-full bg-[#070708] border border-[#242429] focus:border-[#9E2A33] rounded-sm px-4 py-3 text-sm text-[#F5F4F0] outline-none transition-colors"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label htmlFor="phone" className="block text-xs font-mono uppercase tracking-[0.2em] text-[#A1A1AA] mb-2">
                      Phone Number *
                    </label>
                    <input
                      id="phone"
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      className="w-full bg-[#070708] border border-[#242429] focus:border-[#9E2A33] rounded-sm px-4 py-3 text-sm text-[#F5F4F0] outline-none transition-colors"
                    />
                  </div>

                  <div>
                    <label htmlFor="enquiryType" className="block text-xs font-mono uppercase tracking-[0.2em] text-[#A1A1AA] mb-2">
                      Enquiry Type *
                    </label>
                    <select
                      id="enquiryType"
                      required
                      value={enquiryType}
                      onChange={(e) => setEnquiryType(e.target.value)}
                      className="w-full bg-[#070708] border border-[#242429] focus:border-[#9E2A33] rounded-sm px-4 py-3 text-sm text-[#F5F4F0] outline-none transition-colors"
                    >
                      {ENQUIRY_OPTIONS.map((opt) => (
                        <option key={opt} value={opt}>
                          {opt}
                        </option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label htmlFor="message" className="block text-xs font-mono uppercase tracking-[0.2em] text-[#A1A1AA] mb-2">
                    Message (Optional)
                  </label>
                  <textarea
                    id="message"
                    rows={3}
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    className="w-full bg-[#070708] border border-[#242429] focus:border-[#9E2A33] rounded-sm px-4 py-3 text-sm text-[#F5F4F0] outline-none transition-colors resize-y"
                  />
                </div>

                {/* Portrait Upload */}
                <div>
                  <label className="block text-xs font-mono uppercase tracking-[0.2em] text-[#A1A1AA] mb-2">
                    Portrait Upload (JPG, PNG, WebP &bull; Max 5 files, 5 MB each)
                  </label>
                  <label className="flex flex-col items-center justify-center gap-2 p-6 border border-dashed border-[#242429] hover:border-[#7A1C24] rounded-sm bg-[#070708] cursor-pointer transition-colors">
                    <Upload className="w-5 h-5 text-[#9E2A33]" />
                    <span className="text-xs font-mono text-[#A1A1AA]">
                      Select modelling portraits
                    </span>
                    <input
                      type="file"
                      accept="image/jpeg,image/png,image/webp"
                      multiple
                      onChange={handleFiles}
                      className="sr-only"
                    />
                  </label>

                  {portraits.length > 0 && (
                    <div className="grid grid-cols-3 sm:grid-cols-5 gap-3 mt-4">
                      {portraits.map((p) => (
                        <div key={p.id} className="relative aspect-[3/4] bg-[#070708] border border-[#242429] rounded-sm overflow-hidden">
                          <img src={p.previewUrl} alt={p.file.name} className="w-full h-full object-cover" />
                          <button
                            type="button"
                            onClick={() => removePortrait(p.id)}
                            aria-label={`Remove ${p.file.name}`}
                            className="absolute top-1 right-1 p-1 rounded-full bg-[#070708]/85 text-[#F5F4F0] hover:text-[#9E2A33] cursor-pointer"
                          >
                            <X className="w-3.5 h-3.5" />
                          </button>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {submitting && (
                  <div className="w-full h-1 bg-[#242429] rounded-full overflow-hidden">
                    <div
                      className="h-full bg-[#9E2A33] transition-all duration-300"
                      style={{ width: `${progress}%` }}
                    />
                  </div>
                )}

                {error && (
                  <p role="alert" className="text-xs font-mono text-[#E57373]">
                    {error}
                  </p>
                )}

                <Magnet padding={30} magnetStrength={2}>
                  <button
                    type="submit"
                    disabled={submitting}
                    className="px-8 py-3.5 rounded-sm bg-[#7A1C24] hover:bg-[#9E2A33] disabled:opacity-50 text-xs font-mono uppercase tracking-[0.22em] text-[#F5F4F0] transition-colors cursor-pointer"
                  >
                    {submitting ? 'Submitting...' : 'Submit Enquiry'}
                  </button>
                </Magnet>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
