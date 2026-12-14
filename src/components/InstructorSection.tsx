import { GraduationCap, Instagram, Send, BadgeCheck } from 'lucide-react';
import SectionHeading from './SectionHeading';
import Reveal from './Reveal';
import { INSTRUCTOR, SITE } from '../config';

export default function InstructorSection() {
  return (
    <section className="section-pad">
      <div className="mx-auto max-w-site px-5 sm:px-8">
        <SectionHeading
          eyebrow="Kurs muallifi"
          title="AI bilan ishlashni amalda o'rganing."
        />

        <Reveal className="mt-12">
          <div className="mx-auto grid max-w-4xl items-center gap-10 overflow-hidden rounded-3xl border border-line bg-white p-7 shadow-sm sm:p-10 lg:grid-cols-[300px_1fr]">
            <div className="relative mx-auto w-full max-w-[280px]">
              <img
                src={INSTRUCTOR.portraitUrl}
                alt={`${INSTRUCTOR.name} — kurs muallifi`}
                loading="lazy"
                className="aspect-[4/5] w-full rounded-2xl object-cover"
              />
              <span className="absolute -bottom-3 -right-3 rounded-2xl bg-lime px-4 py-2.5 text-sm font-bold shadow-lg">
                {INSTRUCTOR.role}
              </span>
            </div>

            <div>
              <h3 className="flex items-center gap-2 text-2xl font-bold">
                {INSTRUCTOR.name}
                <BadgeCheck size={20} className="text-lime-deep" />
              </h3>
              <p className="mt-4 leading-relaxed text-neutral-600">{INSTRUCTOR.bio}</p>
              <p className="mt-3 flex items-start gap-2 text-sm font-medium">
                <GraduationCap size={17} className="mt-0.5 shrink-0 text-lime-deep" />
                {INSTRUCTOR.experience}
              </p>

              <ul className="mt-5 space-y-2">
                {INSTRUCTOR.achievements.map((a) => (
                  <li key={a} className="flex items-start gap-2.5 text-[15px] text-neutral-700">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-lime-deep" />
                    {a}
                  </li>
                ))}
              </ul>

              <div className="mt-7 flex gap-3">
                <a
                  href={SITE.instagramUrl}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Instagram"
                  className="inline-flex items-center gap-2 rounded-full border border-line px-4 py-2.5 text-sm font-semibold transition-colors hover:border-ink hover:bg-mist"
                >
                  <Instagram size={16} />
                  {SITE.instagramHandle}
                </a>
                <a
                  href={SITE.telegramUrl}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="Telegram"
                  className="inline-flex items-center gap-2 rounded-full border border-line px-4 py-2.5 text-sm font-semibold transition-colors hover:border-ink hover:bg-mist"
                >
                  <Send size={16} />
                  {SITE.telegramHandle}
                </a>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
