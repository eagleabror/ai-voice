import { Sparkles, Instagram, Send } from 'lucide-react';
import { SITE } from '../config';

const NAV = [
  { label: 'Natijalar', href: '#natijalar' },
  { label: 'Dastur', href: '#dastur' },
  { label: 'Afzalliklar', href: '#afzalliklar' },
  { label: 'Narx', href: '#narx' },
  { label: 'FAQ', href: '#faq' },
];

export default function Footer() {
  return (
    <footer className="border-t border-line bg-cream">
      <div className="mx-auto max-w-site px-5 py-14 sm:px-8">
        <div className="flex flex-col items-start justify-between gap-10 md:flex-row md:items-center">
          <div>
            <a href="#top" className="flex items-center gap-2">
              <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-lime">
                <Sparkles size={15} strokeWidth={2.5} className="text-ink" />
              </span>
              <span className="text-sm font-extrabold uppercase tracking-[0.12em]">
                {SITE.name}
              </span>
            </a>
            <p className="mt-3 max-w-xs text-sm leading-relaxed text-neutral-600">
              {SITE.tagline}
            </p>
            <div className="mt-5 flex gap-3">
              <a
                href={SITE.instagramUrl}
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-line bg-white transition-colors hover:bg-ink hover:text-cream"
              >
                <Instagram size={17} />
              </a>
              <a
                href={SITE.telegramUrl}
                target="_blank"
                rel="noreferrer"
                aria-label="Telegram"
                className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-line bg-white transition-colors hover:bg-ink hover:text-cream"
              >
                <Send size={17} />
              </a>
            </div>
          </div>

          <nav aria-label="Footer navigatsiya">
            <ul className="grid grid-cols-2 gap-x-10 gap-y-3 sm:grid-cols-1">
              {NAV.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm font-medium text-neutral-600 transition-colors hover:text-ink"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        <div className="mt-12 flex flex-col items-start justify-between gap-4 border-t border-line pt-6 text-xs text-neutral-500 sm:flex-row sm:items-center">
          <p>© {new Date().getFullYear()} {SITE.name}. Barcha huquqlar himoyalangan.</p>
          <div className="flex gap-6">
            <a href={SITE.privacyUrl} className="transition-colors hover:text-ink">
              Maxfiylik siyosati
            </a>
            <a href={SITE.termsUrl} className="transition-colors hover:text-ink">
              Foydalanish shartlari
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
