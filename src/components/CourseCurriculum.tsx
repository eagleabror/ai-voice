import { useState } from 'react';
import { ChevronDown, Clock, PlayCircle, Lock } from 'lucide-react';
import SectionHeading from './SectionHeading';
import Reveal from './Reveal';

interface Lesson {
  title: string;
  duration: string;
  free: boolean;
  description: string;
}

interface Module {
  title: string;
  summary: string;
  lessons: Lesson[];
}

const MODULES: Module[] = [
  {
    title: 'Boshlash',
    summary: 'Kurs va platforma bilan tanishish.',
    lessons: [
      {
        title: 'Kurs bilan tanishish',
        duration: '08:24',
        free: true,
        description: "Kurs tuzilishi, nimalarni o'rganasiz va qanday natijaga erishasiz.",
      },
      {
        title: 'Platformadan foydalanish',
        duration: '05:12',
        free: false,
        description: 'Darslar bilan ishlash, materiallarni yuklab olish va vazifa topshirish.',
      },
    ],
  },
  {
    title: 'AI bilan tanishuv',
    summary: 'Asosiy AI vositalari va agentlar bilan ishlash.',
    lessons: [
      {
        title: 'Claude Desktop',
        duration: '12:40',
        free: false,
        description: "Claude Desktop'ni o'rnatish va montaj uchun sozlash.",
      },
      {
        title: 'ChatGPT va Codex',
        duration: '10:05',
        free: false,
        description: 'ChatGPT va Codex yordamida skript va vazifalar tayyorlash.',
      },
      {
        title: 'AI agentlarga vazifa berish',
        duration: '14:18',
        free: false,
        description: 'Agentga aniq va bajariladigan topshiriq berish san\'ati.',
      },
    ],
  },
  {
    title: 'AI montaj',
    summary: "Xom videodan tayyor Reel olishning to'liq sikli.",
    lessons: [
      {
        title: "AI montaj tizimini o'rnatish",
        duration: '16:32',
        free: false,
        description: "Montaj agentini kompyuterda ishga tayyorlash va sozlash.",
      },
      {
        title: 'Video tahlili',
        duration: '11:47',
        free: false,
        description: 'AI xom videodan eng kuchli lahzalarni qanday topadi.',
      },
      {
        title: 'Avtomatik montaj',
        duration: '18:03',
        free: true,
        description: "Bitta buyruq bilan kesish, titr va musiqali Reel yaratish.",
      },
      {
        title: 'Ovoz bilan ishlash',
        duration: '09:56',
        free: false,
        description: "Ovozni tozalash, tilni almashtirish va dodak sinxroni.",
      },
      {
        title: "Yangi montaj uslubini o'rgatish",
        duration: '13:29',
        free: false,
        description: "Custom Style — agentga o'zingizning uslubingizni o'rgatish.",
      },
    ],
  },
  {
    title: 'AI avtomatlashtirish',
    summary: 'Kontent ishlab chiqarishni konveyerga qo\'yish.',
    lessons: [
      {
        title: 'Instagram avtomatlashtirish',
        duration: '15:44',
        free: false,
        description: "Reelsni yarim avtomatik chiqarish va rejalashtirish.",
      },
      {
        title: 'Kontent ishlab chiqarish',
        duration: '12:11',
        free: false,
        description: "Haftalik kontent-reja va uning AI bilan bajarilishi.",
      },
      {
        title: 'YouTube workflow',
        duration: '14:52',
        free: false,
        description: "Uzun formatdan Shorts va verticalar yaratish oqimi.",
      },
      {
        title: 'AI yordamida karusel yaratish',
        duration: '10:37',
        free: false,
        description: "Videodan avtomatik karusel postlar tayyorlash.",
      },
    ],
  },
];

export default function CourseCurriculum() {
  const [openModule, setOpenModule] = useState<number | null>(0);

  return (
    <section id="dastur" className="section-pad bg-mist/60">
      <div className="mx-auto max-w-3xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="Kurs dasturi"
          title="Har modul oxirida qo'lingizda natija qoladi."
          description="4 modul, amaliy topshiriqlar va ishlatishga tayyor AI workflow'lar."
        />

        <div className="mt-12 space-y-4">
          {MODULES.map((module, mi) => {
            const isOpen = openModule === mi;
            const total = module.lessons.length;
            const duration = module.lessons.reduce((acc, l) => {
              const [m, s] = l.duration.split(':').map(Number);
              return acc + m * 60 + s;
            }, 0);
            const durMin = Math.round(duration / 60);

            return (
              <Reveal key={module.title} delay={mi * 70}>
                <div
                  className={`overflow-hidden rounded-2xl border bg-white transition-colors ${
                    isOpen ? 'border-ink' : 'border-line'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setOpenModule(isOpen ? null : mi)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center gap-4 p-5 text-left sm:p-6"
                  >
                    <span
                      className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl text-sm font-extrabold transition-colors ${
                        isOpen ? 'bg-lime text-ink' : 'bg-mist text-neutral-500'
                      }`}
                    >
                      {String(mi + 1).padStart(2, '0')}
                    </span>
                    <span className="min-w-0 flex-1">
                      <span className="block text-base font-bold sm:text-lg">{module.title}</span>
                      <span className="mt-0.5 block text-sm text-neutral-600">
                        {module.summary}
                      </span>
                    </span>
                    <span className="hidden shrink-0 items-center gap-1.5 text-xs font-medium text-neutral-500 sm:flex">
                      <Clock size={13} />
                      {total} dars · ~{durMin} daq
                    </span>
                    <ChevronDown
                      size={18}
                      className={`shrink-0 text-neutral-400 transition-transform duration-300 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                    />
                  </button>

                  {isOpen && (
                    <ul className="border-t border-line px-3 pb-4 sm:px-4">
                      {module.lessons.map((lesson) => (
                        <li
                          key={lesson.title}
                          className="flex items-start gap-4 rounded-xl px-3 py-4 transition-colors hover:bg-mist/70"
                        >
                          <span className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center rounded-full border border-line bg-white">
                            {lesson.free ? (
                              <PlayCircle size={15} className="text-lime-deep" />
                            ) : (
                              <Lock size={13} className="text-neutral-400" />
                            )}
                          </span>
                          <div className="min-w-0 flex-1">
                            <div className="flex flex-wrap items-center gap-2">
                              <h4 className="text-[15px] font-semibold">{lesson.title}</h4>
                              <span
                                className={`rounded-full px-2 py-0.5 text-[10px] font-bold uppercase tracking-wide ${
                                  lesson.free ? 'bg-lime text-ink' : 'bg-neutral-100 text-neutral-500'
                                }`}
                              >
                                {lesson.free ? 'Bepul' : 'Pullik'}
                              </span>
                            </div>
                            <p className="mt-1 text-sm leading-relaxed text-neutral-600">
                              {lesson.description}
                            </p>
                            <span className="mt-1.5 flex items-center gap-1 text-xs text-neutral-400">
                              <Clock size={11} />
                              {lesson.duration}
                            </span>
                          </div>
                        </li>
                      ))}
                    </ul>
                  )}
                </div>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
