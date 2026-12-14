import { Bot, Check, Film, Mic, Play, Scissors, Sparkles, Wand2 } from 'lucide-react';
import { SITE } from '../config';

const chatMessages = [
  { from: 'user', text: 'Bu xom videodan Instagram Reel tayyorla.' },
  { from: 'ai', text: 'Tahlil qilindi. 3 ta variant tayyorladim, ovozni tozaladim.' },
];

function ChatMock() {
  return (
    <div className="rounded-2xl border border-line bg-white p-4 shadow-sm">
      <div className="flex items-center gap-2 border-b border-line pb-3">
        <span className="flex h-6 w-6 items-center justify-center rounded-full bg-lime">
          <Bot size={13} className="text-ink" />
        </span>
        <span className="text-xs font-semibold">AI assistent</span>
        <span className="pulse-dot ml-auto h-2 w-2 rounded-full bg-lime-deep" />
      </div>
      <div className="mt-3 space-y-2.5">
        {chatMessages.map((m, i) => (
          <div
            key={i}
            className={`max-w-[85%] rounded-2xl px-3 py-2 text-[11px] leading-snug ${
              m.from === 'user'
                ? 'ml-auto bg-ink text-cream'
                : 'bg-mist text-ink'
            }`}
          >
            {m.text}
          </div>
        ))}
      </div>
    </div>
  );
}

function EditorMock() {
  return (
    <div className="overflow-hidden rounded-3xl border border-line bg-white shadow-[0_24px_60px_-24px_rgba(21,21,21,0.18)]">
      {/* window bar */}
      <div className="flex items-center gap-1.5 border-b border-line bg-mist/70 px-4 py-2.5">
        <span className="h-2.5 w-2.5 rounded-full bg-neutral-300" />
        <span className="h-2.5 w-2.5 rounded-full bg-neutral-300" />
        <span className="h-2.5 w-2.5 rounded-full bg-lime-deep" />
        <span className="ml-3 rounded-md bg-white px-2 py-0.5 text-[10px] font-medium text-neutral-500 ring-1 ring-line">
          ai-studio / montage-agent
        </span>
      </div>

      <div className="space-y-4 p-4 sm:p-5">
        {/* raw video + final preview */}
        <div className="grid grid-cols-[1fr_auto_1fr] items-stretch gap-3">
          <div className="relative aspect-[4/5] overflow-hidden rounded-xl bg-ink">
            <img
              src="https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?auto=format&fit=crop&w=480&h=600&q=70"
              alt="Xom video"
              loading="lazy"
              className="h-full w-full object-cover opacity-80"
            />
            <span className="absolute left-2 top-2 rounded-md bg-ink/70 px-2 py-0.5 text-[10px] font-semibold text-cream backdrop-blur">
              XOM · 04:36
            </span>
          </div>

          <div className="flex flex-col items-center justify-center gap-2 px-1">
            <span className="flex h-9 w-9 items-center justify-center rounded-full bg-lime">
              <Wand2 size={16} className="text-ink" />
            </span>
            <div className="h-1 w-10 overflow-hidden rounded-full bg-line">
              <div className="progress-slide h-full w-1/3 rounded-full bg-lime-deep" />
            </div>
            <span className="text-[9px] font-semibold uppercase tracking-wider text-neutral-500">
              AI
            </span>
          </div>

          <div className="relative aspect-[4/5] overflow-hidden rounded-xl bg-ink ring-2 ring-lime">
            <img
              src="https://images.unsplash.com/photo-1529374255404-311a2a4f1fd9?auto=format&fit=crop&w=480&h=600&q=70"
              alt="Tayyor Reel"
              loading="lazy"
              className="h-full w-full object-cover"
            />
            <span className="absolute left-2 top-2 rounded-md bg-lime px-2 py-0.5 text-[10px] font-bold text-ink">
              REEL · 00:34
            </span>
            <span className="absolute inset-0 m-auto flex h-11 w-11 items-center justify-center rounded-full bg-cream/90">
              <Play size={16} className="ml-0.5 text-ink" />
            </span>
          </div>
        </div>

        {/* timeline */}
        <div>
          <div className="mb-1.5 flex items-center justify-between text-[10px] font-medium text-neutral-500">
            <span className="flex items-center gap-1">
              <Scissors size={11} /> Timeline
            </span>
            <span>00:34 / 04:36</span>
          </div>
          <div className="space-y-1.5">
            <div className="flex h-5 gap-1 overflow-hidden rounded-md">
              <div className="w-[22%] rounded-md bg-lime" />
              <div className="w-[30%] rounded-md bg-lime-soft" />
              <div className="w-[28%] rounded-md bg-lime" />
              <div className="w-[14%] rounded-md bg-lime-soft" />
            </div>
            <div className="flex h-4 gap-1 overflow-hidden rounded-md">
              <div className="w-[45%] rounded-md bg-neutral-200" />
              <div className="w-[30%] rounded-md bg-neutral-300" />
              <div className="w-[18%] rounded-md bg-neutral-200" />
            </div>
          </div>
        </div>

        <ChatMock />
      </div>
    </div>
  );
}

export default function HeroSection() {
  return (
    <section id="top" className="relative overflow-hidden pb-16 pt-28 sm:pt-32 lg:pb-24 lg:pt-40">
      <div
        aria-hidden
        className="pointer-events-none absolute -top-40 right-[-10%] h-[480px] w-[480px] rounded-full bg-lime/30 blur-[120px]"
      />
      <div className="mx-auto grid max-w-site items-center gap-14 px-5 sm:px-8 lg:grid-cols-[1.05fr_1fr] lg:gap-12">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full border border-line bg-white px-4 py-2 text-xs font-bold uppercase tracking-[0.16em] text-neutral-700">
            <Sparkles size={13} className="text-lime-deep" />
            AI Video Editing Agent
          </span>

          <h1 className="mt-6 text-[2.6rem] font-extrabold leading-[1.06] tracking-tight sm:text-6xl lg:text-[4.2rem]">
            Gapiring yoki yozing.
            <br />
            Montajni{' '}
            <span className="relative inline-block">
              <span className="relative z-10">AI qiladi.</span>
              <span
                aria-hidden
                className="absolute inset-x-0 bottom-1 z-0 h-[0.42em] -rotate-1 rounded-sm bg-lime"
              />
            </span>
          </h1>

          <p className="mt-6 max-w-lg text-lg leading-relaxed text-neutral-600">
            Xom videongizni yoki oddiy matningizni AI agentga bering. U siz uchun professional
            Instagram Reel tayyorlaydi. Buning uchun dasturchi bo'lish shart emas.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a
              href="#natijalar"
              className="inline-flex items-center justify-center gap-2 rounded-full border border-ink bg-transparent px-7 py-4 text-base font-semibold text-ink transition-all hover:-translate-y-0.5 hover:bg-ink hover:text-cream"
            >
              <Play size={17} />
              Natijani ko'rish
            </a>
            <a
              href={SITE.telegramUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-ink px-7 py-4 text-base font-semibold text-cream transition-all hover:-translate-y-0.5 hover:shadow-xl"
            >
              Kursga yozilish
              <Sparkles size={17} className="text-lime" />
            </a>
          </div>

          <ul className="mt-10 flex flex-wrap gap-x-6 gap-y-2 text-sm text-neutral-600">
            {['Dasturlash bilimi shart emas', 'O\'zbek tilida', 'Amaliy natija'].map((t) => (
              <li key={t} className="flex items-center gap-1.5">
                <Check size={15} className="text-lime-deep" strokeWidth={3} />
                {t}
              </li>
            ))}
          </ul>
        </div>

        <div className="relative">
          <div
            aria-hidden
            className="absolute -inset-4 rounded-[2.5rem] bg-gradient-to-br from-lime/40 via-transparent to-transparent"
          />
          <div className="relative">
            <EditorMock />
            <span className="absolute -top-3 right-4 flex items-center gap-1.5 rounded-full bg-ink px-3.5 py-1.5 text-[10px] font-bold uppercase tracking-[0.14em] text-lime shadow-lg">
              <Film size={11} />
              AI Video Editing Agent
            </span>
          </div>
        </div>
      </div>
    </section>
  );
}
