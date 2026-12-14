import { Check, Play, Clock } from 'lucide-react';
import SectionHeading from './SectionHeading';
import Reveal from './Reveal';

const LEARNINGS = [
  "Xom videoni AI agentga berib, tayyor Reel olish",
  "Skriptsiz — ovoz bilan buyruq berish",
  "Montaj uslubini AI'ga o'rgatish",
  "Natijani Instagram'ga tayyorlab chiqarish",
];

export default function FreeLesson() {
  return (
    <section className="section-pad">
      <div className="mx-auto max-w-site px-5 sm:px-8">
        <SectionHeading
          eyebrow="Bepul dars"
          title={
            <>
              Avval ko'ring.
              <br />
              Keyin qaror qiling.
            </>
          }
        />

        <Reveal className="mt-12">
          <div className="mx-auto max-w-4xl overflow-hidden rounded-3xl border border-line bg-white shadow-[0_24px_60px_-30px_rgba(21,21,21,0.25)]">
            <button
              type="button"
              aria-label="Bepul darsni ko'rish"
              className="group relative block w-full"
            >
              <img
                src="https://images.unsplash.com/photo-1605810230434-7631ac76ec81?auto=format&fit=crop&w=1280&h=640&q=70"
                alt="Bepul dars — AI bilan avtomatik montaj"
                loading="lazy"
                className="aspect-video w-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-ink/60 via-ink/10 to-transparent" />
              <span className="absolute inset-0 m-auto flex h-20 w-20 items-center justify-center rounded-full bg-lime shadow-2xl transition-transform duration-300 group-hover:scale-110">
                <Play size={30} className="ml-1 text-ink" />
              </span>
              <span className="absolute bottom-4 left-5 flex items-center gap-1.5 rounded-full bg-ink/70 px-3 py-1.5 text-xs font-semibold text-cream backdrop-blur">
                <Clock size={12} />
                18:03 · AI montaj: avtomatik montaj
              </span>
              <span className="absolute right-4 top-4 rounded-full bg-lime px-3 py-1 text-xs font-bold text-ink">
                Bepul dars
              </span>
            </button>

            <div className="grid gap-6 p-6 sm:p-9 md:grid-cols-[1.2fr_1fr] md:gap-10">
              <div>
                <h3 className="text-xl font-bold sm:text-2xl">
                  AI montaj: birinchi videongizni avtomatik tayyorlash
                </h3>
                <p className="mt-3 leading-relaxed text-neutral-600">
                  Ushbu darsda noldan boshlab — agentni ishga tushirishdan to tayyor Reel
                  chiqarishgacha — to'liq jarayonni ko'rasiz. Hech narsani o'rnatmasdan ham
                  natijani boshdan kechirib ko'rasiz.
                </p>
              </div>
              <div>
                <h4 className="text-sm font-bold uppercase tracking-wider text-neutral-500">
                  Nimalarni o'rganasiz
                </h4>
                <ul className="mt-4 space-y-2.5">
                  {LEARNINGS.map((item) => (
                    <li key={item} className="flex items-start gap-2.5 text-[15px]">
                      <Check size={17} className="mt-0.5 shrink-0 text-lime-deep" strokeWidth={3} />
                      {item}
                    </li>
                  ))}
                </ul>
                <a
                  href="#narx"
                  className="mt-6 inline-flex w-full items-center justify-center gap-2 rounded-full bg-ink px-6 py-3.5 text-base font-semibold text-cream transition-all hover:-translate-y-0.5 hover:shadow-xl"
                >
                  <Play size={16} />
                  Bepul darsni ko'rish
                </a>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
