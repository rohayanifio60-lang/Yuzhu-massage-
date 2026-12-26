import { useState } from 'react';
import { Check, Copy } from 'lucide-react';
import { BOOKING_STEPS, BUSINESS, TRUST_PILLARS } from '../data/content';
import { buildGeneralWhatsappMessage, buildWhatsappUrl } from '../utils/whatsapp';
import { WhatsAppIcon } from './WhatsAppIcon';

export function BookingGuideSection() {
  const [copied, setCopied] = useState(false);
  const generalWaHref = buildWhatsappUrl(buildGeneralWhatsappMessage());

  async function handleCopyNumber() {
    const numberToCopy = BUSINESS.whatsappDisplay;
    try {
      await navigator.clipboard.writeText(numberToCopy);
      setCopied(true);
    } catch {
      const textarea = document.createElement('textarea');
      textarea.value = numberToCopy;
      textarea.setAttribute('readonly', '');
      textarea.style.position = 'fixed';
      textarea.style.opacity = '0';
      document.body.appendChild(textarea);
      textarea.select();
      document.execCommand('copy');
      document.body.removeChild(textarea);
      setCopied(true);
    }
    window.setTimeout(() => setCopied(false), 2400);
  }

  return (
    <section
      id="cara-pesan"
      className="scroll-mt-20 bg-[#F6F8F7] py-14 sm:py-20"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 md:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-12">
          {/* 3 langkah pemesanan */}
          <div className="lg:col-span-7">
            <p className="text-xs font-medium tracking-wide text-[#14533D] sm:text-sm">
              Cara Pemesanan
            </p>
            <h2
              className="mt-2 font-display text-[clamp(1.75rem,3vw,2.35rem)] font-semibold leading-tight tracking-tight text-[#12201B]"
              style={{ textWrap: 'balance' }}
            >
              Tiga langkah mudah memesan terapis ke lokasi Anda
            </h2>

            <ol className="mt-7 divide-y divide-[#DFE7E3] border-y border-[#DFE7E3]">
              {BOOKING_STEPS.map((step) => (
                <li
                  key={step.number}
                  className="flex items-start gap-4 py-5 sm:gap-6 sm:py-6"
                >
                  <span className="font-display text-2xl font-semibold text-[#14533D] tabular-nums">
                    {step.number}
                  </span>
                  <div>
                    <h3 className="font-display text-lg font-semibold text-[#12201B] sm:text-xl">
                      {step.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-[#4C6058] sm:text-[15px]">
                      {step.description}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>

          {/* Kartu kontak WA resmi */}
          <div className="flex flex-col justify-between rounded-[22px] border border-[#DFE7E3] bg-white p-6 sm:p-8 lg:col-span-5">
            <div>
              <p className="text-xs font-medium tracking-wide text-[#14533D] sm:text-sm">
                WhatsApp Resmi · 24 Jam
              </p>
              <h3 className="mt-2 font-display text-2xl font-semibold text-[#12201B]">
                Hubungi Admin Yuzhu massage
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-[#4C6058]">
                Tanyakan ketersediaan terapis, pilihan layanan, maupun konfirmasi jadwal kedatangan langsung ke nomor resmi kami.
              </p>

              <div className="mt-6 rounded-2xl border border-[#DFE7E3] bg-[#F6F8F7] px-5 py-4">
                <p className="text-xs font-medium text-[#4C6058]">
                  Nomor WhatsApp Resmi
                </p>
                <p className="mt-1 font-display text-2xl font-semibold tracking-tight text-[#12201B] tabular-nums sm:text-3xl">
                  {BUSINESS.whatsappDisplay}
                </p>
                <p className="mt-1 text-xs text-[#4C6058]">
                  {BUSINESS.hoursLabel}
                </p>
              </div>
            </div>

            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <button
                type="button"
                onClick={handleCopyNumber}
                className="inline-flex h-12 flex-1 items-center justify-center gap-2 rounded-xl border border-[#C8D5CF] bg-white px-4 text-sm font-semibold text-[#12201B] whitespace-nowrap transition-colors hover:border-[#14533D] hover:text-[#14533D] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14533D]"
              >
                {copied ? (
                  <>
                    <Check className="h-4 w-4 shrink-0 text-[#168A47]" strokeWidth={2.25} />
                    <span>Nomor Tersalin</span>
                  </>
                ) : (
                  <>
                    <Copy className="h-4 w-4 shrink-0" strokeWidth={1.75} />
                    <span>Salin Nomor</span>
                  </>
                )}
              </button>

              <a
                href={generalWaHref}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-12 flex-1 items-center justify-center gap-2 rounded-xl bg-[#168A47] px-4 text-sm font-semibold text-white whitespace-nowrap transition-colors hover:bg-[#12743B] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14533D]"
              >
                <WhatsAppIcon className="h-4 w-4 shrink-0" />
                <span>Chat WhatsApp</span>
              </a>
            </div>
          </div>
        </div>

        {/* 4 pilar kepercayaan */}
        <div className="mt-12 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:mt-14 lg:grid-cols-4">
          {TRUST_PILLARS.map((pillar) => (
            <div
              key={pillar.title}
              className="rounded-2xl border border-[#DFE7E3] bg-white p-5"
            >
              <h3 className="font-display text-lg font-semibold text-[#12201B]">
                {pillar.title}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-[#4C6058]">
                {pillar.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
