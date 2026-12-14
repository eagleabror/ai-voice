import { Bot, LayoutTemplate, MonitorPlay, FolderTree, Send, RefreshCw, PencilRuler } from 'lucide-react';
import SectionHeading from './SectionHeading';
import Reveal from './Reveal';

const FEATURES = [
  {
    icon: Bot,
    title: 'AI editing agent',
    description: "Xom videoni qabul qilib, tayyor Reel qaytaradigan sozlangan agent.",
  },
  {
    icon: LayoutTemplate,
    title: "Tayyor shablonlar",
    description: "Turli montaj uslublari uchun ishlatishga tayyor presetlar.",
  },
  {
    icon: MonitorPlay,
    title: 'Video darslar',
    description: 'Har bir qadam ko\'rsatilgan amaliy video darslar.',
  },
  {
    icon: FolderTree,
    title: 'AI workflow fayllari',
    description: "O'zingizga ko'chirib sozlash mumkin bo'lgan agent konfiguratsiyalari.",
  },
  {
    icon: Send,
    title: 'Yopiq Telegram jamoasi',
    description: 'Savol berish, natija ulashish va tajriba almashish uchun jamoa.',
  },
  {
    icon: RefreshCw,
    title: 'Haftalik yangilanishlar',
    description: 'Yangi AI vositalar va usullar haqida doimiy tahlillar.',
  },
  {
    icon: PencilRuler,
    title: 'Amaliy topshiriqlar',
    description: 'Har moduldan keyin real natija beradigan vazifalar.',
  },
];

export default function CourseContent() {
  return (
    <section id="afzalliklar" className="section-pad">
      <div className="mx-auto max-w-site px-5 sm:px-8">
        <SectionHeading
          eyebrow="Kurs ichida"
          title="Kurs ichida nimalar bor?"
          description="Faqat video darslar emas — darhol ishga tushiradigan to'liq tizim."
        />

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map((feature, i) => (
            <Reveal key={feature.title} delay={(i % 3) * 80}>
              <article className="group h-full rounded-2xl border border-line bg-white p-6 transition-all duration-300 hover:-translate-y-1 hover:border-ink hover:shadow-lg">
                <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-mist transition-colors group-hover:bg-lime">
                  <feature.icon size={20} className="text-ink" />
                </span>
                <h3 className="mt-4 text-lg font-bold">{feature.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-neutral-600">
                  {feature.description}
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
