import { Ban, Bot, Check } from 'lucide-react';
import SectionHeading from './SectionHeading';
import Reveal from './Reveal';

const PROBLEMS = [
  {
    problem: 'Montajchi band',
    solution: 'AI agent 24/7 ishlaydi — navbat kutish shart emas.',
  },
  {
    problem: "Kontent chiqarishga vaqt yo'q",
    solution: 'Xom videoni bering, qisqa vaqtda tayyor Reel oling.',
  },
  {
    problem: 'Bir nechta video varianti kerak',
    solution: "Bir xom videodan turli uslublarda bir nechta variant.",
  },
  {
    problem: 'Har bir videoga alohida pul ketadi',
    solution: 'Bir obuna — cheksiz montaj. Kalkulyatorda hisoblang.',
  },
];

export default function ProblemSolution() {
  return (
    <section className="section-pad bg-mist/60">
      <div className="mx-auto max-w-site px-5 sm:px-8">
        <SectionHeading
          eyebrow="Muammo va yechim"
          title={
            <>
              Montajga ortiqcha pul sarflamang.
            </>
          }
          description="Har bir montaj muammosining AI yechimi bor."
        />

        <div className="mt-12 grid gap-5 sm:grid-cols-2">
          {PROBLEMS.map((item, i) => (
            <Reveal key={item.problem} delay={i * 80}>
              <article className="flex h-full flex-col gap-4 rounded-2xl border border-line bg-white p-6 transition-shadow hover:shadow-lg sm:p-7">
                <div className="flex items-start gap-3">
                  <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-neutral-100">
                    <Ban size={15} className="text-neutral-400" />
                  </span>
                  <h3 className="pt-1 text-lg font-bold leading-snug text-neutral-500 line-through decoration-neutral-300">
                    {item.problem}
                  </h3>
                </div>
                <div className="flex items-start gap-3 border-t border-line pt-4">
                  <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-lime">
                    <Bot size={15} className="text-ink" />
                  </span>
                  <p className="pt-1 text-[15px] font-medium leading-relaxed">{item.solution}</p>
                </div>
              </article>
            </Reveal>
          ))}
        </div>

        <Reveal delay={200}>
          <div className="mt-8 flex items-center justify-center gap-2 text-sm text-neutral-600">
            <Check size={15} className="text-lime-deep" strokeWidth={3} />
            Natija: xuddi shu ishni bajaradigan xodimga to'lashdan ko'ra ancha arzon.
          </div>
        </Reveal>
      </div>
    </section>
  );
}
