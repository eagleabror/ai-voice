import { ArrowRight } from 'lucide-react';
import Reveal from './Reveal';
import { SITE } from '../config';

export default function FinalCta() {
  return (
    <section className="section-pad">
      <div className="mx-auto max-w-site px-5 sm:px-8">
        <Reveal>
          <div className="relative overflow-hidden rounded-[2.5rem] bg-ink px-6 py-16 text-center text-cream sm:px-12 sm:py-20">
            <div
              aria-hidden
              className="pointer-events-none absolute -left-24 -top-24 h-72 w-72 rounded-full bg-lime/25 blur-[100px]"
            />
            <div
              aria-hidden
              className="pointer-events-none absolute -bottom-24 -right-24 h-72 w-72 rounded-full bg-lime/25 blur-[100px]"
            />

            <h2 className="relative mx-auto max-w-2xl text-3xl font-extrabold leading-[1.1] tracking-tight sm:text-5xl">
              Reel chiqadi.
              <br />
              Vaqtingiz o'zingizga qoladi.
            </h2>
            <p className="relative mx-auto mt-5 max-w-md text-base leading-relaxed text-cream/70 sm:text-lg">
              AI yordamida kontent ishlab chiqarishni bugundan boshlang.
            </p>
            <a
              href={SITE.telegramUrl}
              target="_blank"
              rel="noreferrer"
              className="relative mt-9 inline-flex items-center justify-center gap-2 rounded-full bg-lime px-9 py-4 text-base font-bold text-ink transition-all hover:-translate-y-0.5 hover:shadow-[0_16px_40px_-12px_rgba(199,243,107,0.6)]"
            >
              Kursga yozilish
              <ArrowRight size={18} />
            </a>
            <p className="relative mt-4 text-xs text-cream/50">
              Savollaringiz bormi? {SITE.telegramHandle} orqali yozing.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
