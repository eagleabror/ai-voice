import { useMemo, useState } from 'react';
import { Calculator, TrendingDown, Wallet } from 'lucide-react';
import SectionHeading from './SectionHeading';
import Reveal from './Reveal';

interface NumberFieldProps {
  label: string;
  value: number;
  min: number;
  max: number;
  step: number;
  prefix?: string;
  onChange: (v: number) => void;
}

function NumberField({ label, value, min, max, step, prefix, onChange }: NumberFieldProps) {
  const clamp = (v: number) => Math.min(max, Math.max(min, v));
  return (
    <div>
      <label className="block text-sm font-semibold text-neutral-700" htmlFor={`calc-${label}`}>
        {label}
      </label>
      <div className="mt-2 flex items-center rounded-xl border border-line bg-white focus-within:ring-2 focus-within:ring-lime">
        {prefix && <span className="pl-4 text-sm font-medium text-neutral-500">{prefix}</span>}
        <input
          id={`calc-${label}`}
          type="number"
          inputMode="numeric"
          min={min}
          max={max}
          step={step}
          value={value}
          onChange={(e) => {
            const v = Number(e.target.value);
            if (!Number.isNaN(v)) onChange(clamp(v));
          }}
          className="w-full bg-transparent px-3 py-3 text-lg font-bold outline-none [appearance:textfield] [&::-webkit-inner-spin-button]:appearance-none [&::-webkit-outer-spin-button]:appearance-none"
        />
        <div className="flex flex-col gap-0.5 pr-2">
          <button
            type="button"
            aria-label="Oshirish"
            onClick={() => onChange(clamp(value + step))}
            className="rounded px-2 text-xs font-bold text-neutral-500 hover:bg-mist hover:text-ink"
          >
            +
          </button>
          <button
            type="button"
            aria-label="Kamaytirish"
            onClick={() => onChange(clamp(value - step))}
            className="rounded px-2 text-xs font-bold text-neutral-500 hover:bg-mist hover:text-ink"
          >
            −
          </button>
        </div>
      </div>
    </div>
  );
}

export default function SavingsCalculator() {
  const [reels, setReels] = useState(8);
  const [pricePerReel, setPricePerReel] = useState(35);
  const [aiCost, setAiCost] = useState(26);

  const result = useMemo(() => {
    const traditional = reels * pricePerReel;
    const monthlySavings = Math.max(0, traditional - aiCost);
    return {
      traditional,
      monthlySavings,
      annualSavings: monthlySavings * 12,
    };
  }, [reels, pricePerReel, aiCost]);

  const fmt = (n: number) => `$${n.toLocaleString('en-US')}`;

  return (
    <section id="kalkulyator" className="section-pad">
      <div className="mx-auto max-w-site px-5 sm:px-8">
        <SectionHeading
          eyebrow="Kalkulyator"
          title="Qancha tejaysiz?"
          description="Sonlarni o'zgartiring — natija darhol yangilanadi."
        />

        <Reveal className="mt-12">
          <div className="mx-auto grid max-w-4xl overflow-hidden rounded-3xl border border-line bg-white shadow-[0_24px_60px_-30px_rgba(21,21,21,0.25)] lg:grid-cols-2">
            <div className="space-y-6 p-7 sm:p-9">
              <div className="flex items-center gap-2">
                <Calculator size={18} className="text-lime-deep" />
                <h3 className="font-bold">Hisob-kitob parametrlari</h3>
              </div>
              <NumberField
                label="Oylik Reels soni"
                value={reels}
                min={1}
                max={200}
                step={1}
                onChange={setReels}
              />
              <NumberField
                label="1 Reel narxi"
                value={pricePerReel}
                min={5}
                max={500}
                step={5}
                prefix="$"
                onChange={setPricePerReel}
              />
              <NumberField
                label="AI obunasi (oyiga)"
                value={aiCost}
                min={0}
                max={300}
                step={1}
                prefix="$"
                onChange={setAiCost}
              />
            </div>

            <div className="flex flex-col justify-between gap-6 bg-ink p-7 text-cream sm:p-9">
              <div className="space-y-5">
                <div className="flex items-center justify-between border-b border-cream/10 pb-4">
                  <span className="flex items-center gap-2 text-sm text-cream/70">
                    <Wallet size={15} /> An'anaviy montaj (oyiga)
                  </span>
                  <span className="text-xl font-bold text-cream/50 line-through decoration-cream/40">
                    {fmt(result.traditional)}
                  </span>
                </div>
                <div className="flex items-center justify-between border-b border-cream/10 pb-4">
                  <span className="text-sm text-cream/70">AI bilan (oyiga)</span>
                  <span className="text-xl font-bold">{fmt(aiCost)}</span>
                </div>
              </div>

              <div>
                <div className="rounded-2xl bg-lime p-6 text-ink">
                  <span className="flex items-center gap-2 text-sm font-semibold">
                    <TrendingDown size={16} strokeWidth={2.5} />
                    Oylik tejashingiz
                  </span>
                  <p className="mt-1 text-4xl font-extrabold tracking-tight sm:text-5xl">
                    {fmt(result.monthlySavings)}
                  </p>
                  <p className="mt-2 text-sm font-medium">
                    Yiliga: <strong>{fmt(result.annualSavings)}</strong>
                  </p>
                </div>
                <p className="mt-4 text-xs leading-relaxed text-cream/50">
                  * Hisob-kitob taxminiy. An'anaviy montaj narxi 1 Reel uchun ko'rsatilgan
                  narxdan hisoblangan.
                </p>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
