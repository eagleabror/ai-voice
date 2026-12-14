import { Check, Sparkles, ShieldCheck } from 'lucide-react';
import Reveal from './Reveal';
import { PRICING, SITE } from '../config';

const INCLUDES = [
  "Butun kursga to'liq kirish",
  'Barcha o\'quv modullari',
  "Tayyor AI montaj workflow'lari",
  'Amaliy materiallar va topshiriqlar',
  'Yopiq Telegram jamoasiga kirish',
  'Kursning kelgusi yangilanishlari',
];

export default function PricingSection() {
  const hasPrice = typeof PRICING.priceUsd === 'number';

  return (
    <section id="narx" className="section-pad bg-mist/60">
      <div className="mx-auto max-w-site px-5 sm:px-8">
        <Reveal className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-line bg-white px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-neutral-600">
            <span className="h-1.5 w-1.5 rounded-full bg-lime-deep" />
            Narx
          </span>
          <h2 className="mt-5 text-3xl font-bold leading-[1.15] tracking-tight sm:text-4xl lg:text-[2.75rem]">
            Bitta to'lov. Cheksiz montaj.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-neutral-600 sm:text-lg">
            Kursni bir marta sotib oling — AI montaj tizimi umrbod sizniki qoladi.
          </p>
        </Reveal>

        <Reveal delay={120} className="mt-12">
          <div className="mx-auto max-w-md">
            <div className="relative overflow-hidden rounded-3xl border-2 border-ink bg-white shadow-[0_32px_70px_-30px_rgba(21,21,21,0.35)]">
              <div className="bg-ink px-8 py-4 text-center">
                <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-[0.16em] text-lime">
                  <Sparkles size={13} />
                  Premium kurs
                </span>
              </div>

              <div className="p-8 sm:p-10">
                <div className="text-center">
                  {hasPrice ? (
                    <div className="flex items-baseline justify-center gap-2">
                      <span className="text-6xl font-extrabold tracking-tight">
                        ${PRICING.priceUsd}
                      </span>
                      {PRICING.oldPriceUsd && (
                        <span className="text-xl font-semibold text-neutral-400 line-through">
                          ${PRICING.oldPriceUsd}
                        </span>
                      )}
                    </div>
                  ) : (
                    <div>
                      <p className="text-4xl font-extrabold tracking-tight text-neutral-400">
                        Narx tez orada
                      </p>
                      <p className="mt-2 text-sm text-neutral-500">
                        Narx hali e'lon qilinmagan — Telegram orqali so'rang.
                      </p>
                    </div>
                  )}
                  <p className="mt-2 text-sm text-neutral-500">
                    Bir martalik to'lov · Ommabop litsenziya
                  </p>
                </div>

                <ul className="mt-8 space-y-3.5">
                  {INCLUDES.map((item) => (
                    <li key={item} className="flex items-start gap-3 text-[15px]">
                      <span className="mt-0.5 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-lime">
                        <Check size={12} strokeWidth={3.5} className="text-ink" />
                      </span>
                      {item}
                    </li>
                  ))}
                </ul>

                <a
                  href={SITE.telegramUrl}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-9 flex w-full items-center justify-center gap-2 rounded-full bg-ink px-6 py-4 text-base font-semibold text-cream transition-all hover:-translate-y-0.5 hover:shadow-xl"
                >
                  {PRICING.ctaLabel}
                  <Sparkles size={16} className="text-lime" />
                </a>

                <p className="mt-5 flex items-start justify-center gap-1.5 text-center text-xs leading-relaxed text-neutral-500">
                  <ShieldCheck size={14} className="mt-0.5 shrink-0" />
                  {PRICING.paymentNote}
                </p>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
