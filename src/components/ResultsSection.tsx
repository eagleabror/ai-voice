import { BarChart3, Video, Users, Briefcase } from 'lucide-react';
import SectionHeading from './SectionHeading';
import Reveal from './Reveal';
import { RESULTS } from '../config';

const STAT_ICONS = [BarChart3, Video, Users];

export default function ResultsSection() {
  return (
    <section id="natijalar-kesim" className="section-pad bg-ink text-cream">
      <div className="mx-auto max-w-site px-5 sm:px-8">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex items-center gap-2 rounded-full border border-cream/15 bg-cream/5 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-cream/70">
            <span className="h-1.5 w-1.5 rounded-full bg-lime" />
            Natijalar
          </span>
          <h2 className="mt-5 text-3xl font-bold leading-[1.15] tracking-tight sm:text-4xl lg:text-[2.75rem]">
            Natijalar gapiradi.
          </h2>
          <p className="mt-4 text-base leading-relaxed text-cream/60 sm:text-lg">
            Kurs talabalari va mijozlar AI yordamida erishgan real ko'rsatkichlar.
          </p>
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-3">
          {RESULTS.stats.map((stat, i) => {
            const Icon = STAT_ICONS[i % STAT_ICONS.length];
            return (
              <Reveal key={stat.label} delay={i * 90}>
                <div className="rounded-2xl border border-cream/10 bg-cream/5 p-7 text-center">
                  <Icon size={22} className="mx-auto text-lime" />
                  <p className="mt-4 text-5xl font-extrabold tracking-tight text-lime">
                    {stat.value !== null ? stat.value.toLocaleString('en-US') : stat.placeholder}
                  </p>
                  <p className="mt-2 text-sm font-medium text-cream/70">{stat.label}</p>
                  {stat.value === null && (
                    <p className="mt-2 text-xs italic text-cream/40">
                      Placeholder — real ma'lumot kutilmoqda
                    </p>
                  )}
                </div>
              </Reveal>
            );
          })}
        </div>

        <div className="mt-6 grid gap-5 md:grid-cols-3">
          {RESULTS.cases.map((item, i) => (
            <Reveal key={item.title} delay={i * 90}>
              <article className="h-full rounded-2xl border border-cream/10 bg-cream/5 p-6">
                <div className="flex items-center gap-2 text-sm font-semibold text-lime">
                  <Briefcase size={15} />
                  {item.title}
                </div>
                <p className="mt-3 text-sm leading-relaxed text-cream/70">{item.description}</p>
                {item.placeholder && (
                  <p className="mt-3 inline-block rounded-full bg-cream/10 px-2.5 py-1 text-[10px] font-bold uppercase tracking-wider text-cream/50">
                    Joylovchi — tahrirlanadi
                  </p>
                )}
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
