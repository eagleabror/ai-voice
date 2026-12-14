import { Play, Clock } from 'lucide-react';
import SectionHeading from './SectionHeading';
import Reveal from './Reveal';

const STYLES = [
  {
    name: 'Brooks',
    desc: 'Tez ritm, katta titrlar, dinamik kesishlar.',
    original: '04:36',
    final: '00:34',
    img: 'https://images.unsplash.com/photo-1516035069371-29a1b244cc32?auto=format&fit=crop&w=640&h=800&q=70',
  },
  {
    name: 'Volt',
    desc: 'Energetik transitionalar va kuchli b-roll.',
    original: '06:12',
    final: '00:41',
    img: 'https://images.unsplash.com/photo-1531297484001-80022131f5a1?auto=format&fit=crop&w=640&h=800&q=70',
  },
  {
    name: 'Kallaway',
    desc: 'Hikoya aytuvchi, sokin va ishonchli uslub.',
    original: '05:48',
    final: '00:52',
    img: 'https://images.unsplash.com/photo-1492724441997-5dc865305967?auto=format&fit=crop&w=640&h=800&q=70',
  },
  {
    name: 'Custom Style',
    desc: "O'zingizga xos uslubni AI'ga o'rgatish mumkin.",
    original: '07:20',
    final: '00:47',
    img: 'https://images.unsplash.com/photo-1574717024653-61fd2cf4d44d?auto=format&fit=crop&w=640&h=800&q=70',
  },
];

export default function VideoShowcase() {
  return (
    <section id="natijalar" className="section-pad bg-mist/60">
      <div className="mx-auto max-w-site px-5 sm:px-8">
        <SectionHeading
          eyebrow="Before / After"
          title={
            <>
              Bitta xom video.
              <br />
              Har gal boshqa uslub.
            </>
          }
          description="Xom videoni AI agentga bering — u tanlagan uslubingizda tayyor Reel qaytaradi."
        />

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {STYLES.map((style, i) => (
            <Reveal key={style.name} delay={i * 90}>
              <article className="group overflow-hidden rounded-2xl border border-line bg-white transition-all duration-300 hover:-translate-y-1.5 hover:shadow-xl">
                <div className="relative aspect-[4/5] overflow-hidden bg-ink">
                  <img
                    src={style.img}
                    alt={`${style.name} uslubidagi Reel`}
                    loading="lazy"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink/70 via-transparent to-ink/20" />
                  <button
                    type="button"
                    aria-label={`${style.name} uslubini ko'rish`}
                    className="absolute inset-0 m-auto flex h-14 w-14 items-center justify-center rounded-full bg-cream/95 shadow-lg transition-all duration-300 group-hover:scale-110 group-hover:bg-lime"
                  >
                    <Play size={20} className="ml-0.5 text-ink" />
                  </button>
                  <div className="absolute bottom-3 left-3 flex items-center gap-1.5 rounded-full bg-ink/70 px-2.5 py-1 text-[11px] font-semibold text-cream backdrop-blur">
                    <Clock size={11} />
                    {style.original} → {style.final}
                  </div>
                </div>
                <div className="p-4">
                  <h3 className="text-base font-bold">{style.name}</h3>
                  <p className="mt-1 text-sm leading-snug text-neutral-600">{style.desc}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <p className="mt-6 text-center text-xs text-neutral-500">
          * Namoyish uchun placeholder rasmlar ishlatilgan — kurs ishga tushganda real videolar
          bilan almashtiriladi.
        </p>
      </div>
    </section>
  );
}
