import { useState } from 'react';
import { ChevronDown } from 'lucide-react';
import SectionHeading from './SectionHeading';
import Reveal from './Reveal';

const FAQS = [
  {
    q: 'Dasturlashni bilish kerakmi?',
    a: "Yo'q. Kurs noldan boshlanadi — barcha vositalar tayyor sozlamalar bilan beriladi. Faqat kompyuterda asosiy ishlarni bilish kifoya.",
  },
  {
    q: 'Telefonda ishlaydimi?',
    a: "Asosiy jarayon kompyuterda olib boriladi. Ba'zi natijalarni telefonda ko'rish va Instagram'ga joylash mumkin, lekin montaj uchun kompyuter kerak.",
  },
  {
    q: 'Qanday kompyuter kerak?',
    a: "O'rtacha darajadagi zamonaviy kompyuter yetarli (Windows yoki Mac). Kuchli video karta yoki qimmat texnika talab qilinmaydi — og'ir ishlarni AI bajaradi.",
  },
  {
    q: 'Claude obunasi kerakmi?',
    a: "Ha, AI agentlarning to'liq ishlashi uchun Claude obunasi tavsiya etiladi. Kursda qanday tarif yetarli bo'lishini alohida ko'rsatamiz.",
  },
  {
    q: "O'zbek tilini tushunadimi?",
    a: "Ha. Agentga o'zbek tilida buyruq berasiz, u xom videodan o'zbek tilidagi mazmunni tahlil qilib, mos titrlar bilan Reel tayyorlaydi.",
  },
  {
    q: "Birinchi videoni qancha vaqtda tayyorlash mumkin?",
    a: "Dastlabki modullarni o'rganib, tizimni sozlagach — birinchi kunning oxiridayoq tayyor Reel oling. Odatda bu 1-2 kun oladi.",
  },
  {
    q: "Kursni qancha muddat o'qiyman?",
    a: "O'z tempingizda o'qiyman: o'rtacha 2-3 hafta. Kurs materiallari sotib olingandan keyin doimiy qoladi.",
  },
  {
    q: "Qanday to'lov qilaman?",
    a: "Click, Payme yoki xalqaro karta orqali to'lash mumkin. Qiyinchilik bo'lsa, Telegram orqali bog'laning — birga ko'rib chiqamiz.",
  },
];

export default function FAQSection() {
  const [open, setOpen] = useState<number | null>(0);

  return (
    <section id="faq" className="section-pad bg-mist/60">
      <div className="mx-auto max-w-3xl px-5 sm:px-8">
        <SectionHeading
          eyebrow="FAQ"
          title="Ko'p beriladigan savollar"
          description="Javobini topa olmadingizmi? Telegram orqali so'rang."
        />

        <div className="mt-12 space-y-3">
          {FAQS.map((item, i) => {
            const isOpen = open === i;
            return (
              <Reveal key={item.q} delay={i * 50}>
                <div
                  className={`overflow-hidden rounded-2xl border bg-white transition-colors ${
                    isOpen ? 'border-ink' : 'border-line'
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => setOpen(isOpen ? null : i)}
                    aria-expanded={isOpen}
                    className="flex w-full items-center justify-between gap-4 px-6 py-5 text-left"
                  >
                    <span className="text-[15px] font-semibold sm:text-base">{item.q}</span>
                    <span
                      className={`flex h-7 w-7 shrink-0 items-center justify-center rounded-full transition-colors ${
                        isOpen ? 'bg-lime' : 'bg-mist'
                      }`}
                    >
                      <ChevronDown
                        size={15}
                        className={`transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`}
                      />
                    </span>
                  </button>
                  {isOpen && (
                    <div className="px-6 pb-5">
                      <p className="text-[15px] leading-relaxed text-neutral-600">{item.a}</p>
                    </div>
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
