import { ArrowRight, FileText, Mic, Image as ImageIcon, UserCheck, Send } from 'lucide-react';
import SectionHeading from './SectionHeading';
import Reveal from './Reveal';

const STEPS = [
  { icon: FileText, label: 'Skript yozing' },
  { icon: Mic, label: 'Ovoz yarating' },
  { icon: ImageIcon, label: 'Vizual sahnalar' },
  { icon: UserCheck, label: 'Dodak sinxron' },
  { icon: Send, label: 'Final video' },
];

const SCRIPT_LINES = [
  { type: 'title', text: 'Reels skripti — AI montaj' },
  { type: 'text', text: 'Hook: "Sizning montajchingiz bir kechada 10 ta Reel tayyorlay oladimi?"' },
  { type: 'text', text: 'Asosiy qism: AI agent xom videoni oladi, tahlil qiladi va eng kuchli lahzalarni ajratadi.' },
  { type: 'accent', text: 'CTA: "To\'liq kurs haqida Kanalda o\'qing 👇"' },
  { type: 'note', text: 'Davomiyligi: 30-40 soniya · Ovoz: erkak, tabiiy temp' },
] as const;

function ScriptEditor() {
  return (
    <div className="overflow-hidden rounded-2xl border border-line bg-white shadow-sm">
      <div className="flex items-center gap-2 border-b border-line bg-mist/70 px-4 py-2.5">
        <FileText size={13} className="text-neutral-500" />
        <span className="text-xs font-semibold text-neutral-600">script.txt</span>
        <span className="ml-auto text-[10px] font-medium text-neutral-400">Qoralam</span>
      </div>
      <div className="space-y-3 p-5 text-[13px] leading-relaxed">
        {SCRIPT_LINES.map((line, i) => (
          <p
            key={i}
            className={
              line.type === 'title'
                ? 'text-sm font-bold'
                : line.type === 'accent'
                  ? 'rounded-lg bg-lime/40 px-3 py-2 font-semibold'
                  : line.type === 'note'
                    ? 'text-xs italic text-neutral-500'
                    : 'text-neutral-700'
            }
          >
            {line.text}
          </p>
        ))}
      </div>
    </div>
  );
}

function GeneratedPreview() {
  return (
    <div className="overflow-hidden rounded-2xl border border-line bg-ink shadow-lg">
      <div className="relative aspect-[9/13]">
        <img
          src="https://images.unsplash.com/photo-1611162616305-c69b3fa7fbe0?auto=format&fit=crop&w=640&h=920&q=70"
          alt="AI yaratgan video"
          loading="lazy"
          className="h-full w-full object-cover opacity-90"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ink/80 via-transparent to-ink/30" />
        <span className="absolute left-3 top-3 rounded-full bg-lime px-3 py-1 text-[11px] font-bold text-ink">
          AI yaratdi
        </span>
        <div className="absolute bottom-4 left-4 right-4">
          <p className="text-sm font-bold text-cream">
            "Kameraga chiqmasdan kontent ishlab chiqarish"
          </p>
          <div className="mt-2 flex items-center gap-2 text-[11px] text-cream/70">
            <span className="rounded bg-cream/15 px-2 py-0.5">AI ovoz</span>
            <span className="rounded bg-cream/15 px-2 py-0.5">Lips sync</span>
            <span className="rounded bg-cream/15 px-2 py-0.5">00:36</span>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function TextToVideo() {
  return (
    <section className="section-pad">
      <div className="mx-auto max-w-site px-5 sm:px-8">
        <SectionHeading
          eyebrow="Text to Video"
          title={
            <>
              Kameraga chiqish ham shart emas.
              <br />
              Matn yetadi.
            </>
          }
          description="Skript yozing — AI ovoz beradi, sahnalarni yaratadi, dodakni sinxronlaydi va tayyor videoni qaytaradi."
        />

        <div className="mt-12 grid items-center gap-8 lg:grid-cols-[1.2fr_1fr]">
          <Reveal>
            <ScriptEditor />
          </Reveal>
          <Reveal delay={120}>
            <GeneratedPreview />
          </Reveal>
        </div>

        <Reveal delay={150}>
          <ol className="mt-12 flex flex-col gap-3 sm:flex-row sm:items-stretch sm:justify-between">
            {STEPS.map((step, i) => (
              <li key={step.label} className="flex items-center gap-3 sm:flex-1">
                <div className="flex w-full items-center gap-3 rounded-xl border border-line bg-white px-4 py-3.5">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-lime">
                    <step.icon size={16} className="text-ink" />
                  </span>
                  <div>
                    <span className="block text-[10px] font-bold uppercase tracking-wider text-neutral-400">
                      Qadam {i + 1}
                    </span>
                    <span className="text-sm font-semibold">{step.label}</span>
                  </div>
                </div>
                {i < STEPS.length - 1 && (
                  <ArrowRight size={16} className="hidden shrink-0 text-neutral-400 sm:block" />
                )}
              </li>
            ))}
          </ol>
        </Reveal>
      </div>
    </section>
  );
}
