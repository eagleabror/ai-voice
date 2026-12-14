import { useEffect, useState } from 'react';
import { Menu, X, Sparkles } from 'lucide-react';
import { SITE } from '../config';

const LINKS = [
  { label: 'Natijalar', href: '#natijalar' },
  { label: 'Dastur', href: '#dastur' },
  { label: 'Afzalliklar', href: '#afzalliklar' },
  { label: 'Narx', href: '#narx' },
  { label: 'FAQ', href: '#faq' },
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [open]);

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-cream/90 shadow-[0_1px_0_0_var(--tw-ring-color)] backdrop-blur-md ring-1 ring-line' : 'bg-transparent'
      }`}
    >
      <nav className="mx-auto flex h-16 max-w-site items-center justify-between px-5 sm:px-8">
        <a href="#top" className="flex items-center gap-2 font-bold tracking-tight">
          <span className="flex h-7 w-7 items-center justify-center rounded-lg bg-lime">
            <Sparkles size={15} strokeWidth={2.5} className="text-ink" />
          </span>
          <span className="text-sm font-extrabold uppercase tracking-[0.12em]">{SITE.name}</span>
        </a>

        <ul className="hidden items-center gap-8 lg:flex">
          {LINKS.map((link) => (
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

        <div className="flex items-center gap-3">
          <a
            href={SITE.telegramUrl}
            target="_blank"
            rel="noreferrer"
            className="hidden rounded-full bg-ink px-5 py-2.5 text-sm font-semibold text-cream transition-all hover:-translate-y-0.5 hover:shadow-lg sm:inline-flex"
          >
            Kursga yozilish
          </a>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-expanded={open}
            aria-label={open ? 'Menyuni yopish' : 'Menyuni ochish'}
            className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-line bg-white lg:hidden"
          >
            {open ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </nav>

      {open && (
        <div className="fixed inset-0 top-16 z-40 bg-cream lg:hidden">
          <ul className="flex flex-col gap-1 px-5 pt-6">
            {LINKS.map((link) => (
              <li key={link.href}>
                <a
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="block rounded-xl px-4 py-3.5 text-lg font-semibold transition-colors hover:bg-mist"
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="px-5 pt-4">
            <a
              href={SITE.telegramUrl}
              target="_blank"
              rel="noreferrer"
              className="flex w-full items-center justify-center rounded-full bg-ink px-6 py-4 text-base font-semibold text-cream"
            >
              Kursga yozilish
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
