import { ArrowRight } from 'lucide-react';
import { useState, type FormEvent } from 'react'
import Reveal from './Reveal';
import { SITE } from '../config';

export default function FinalCta() {
const [status, setStatus] = useState('');
  const [busy, setBusy] = useState(false);

  async function register(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (busy) return;
    const form = e.currentTarget;
    setBusy(true);
    setStatus('');
    try {
      const res = await fetch('https://ai-voice.eagleabror.workers.dev/register', {
        method: 'POST',
        body: new URLSearchParams({
          name: String(new FormData(form).get('name') ?? ''),
          phone: String(new FormData(form).get('phone') ?? ''),
        }),
      });
      if (!res.ok) throw new Error();
      form.reset();
      setStatus('✅ Arizangiz qabul qilindi!');
    } catch {
      setStatus('Ariza yuborilmadi. Ma’lumotlarni tekshirib, qayta urinib ko‘ring.');
    } finally {
      setBusy(false);
    }
}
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
    <form onSubmit={register} className="relative mx-auto mt-9 grid max-w-sm gap-3">
  <label htmlFor="reg-name">Ismingiz</label>
  <input id="reg-name" name="name" autoComplete="name" required maxLength={80}
    className="rounded-xl bg-cream px-4 py-3 text-ink" />
  <label htmlFor="reg-phone">Telefon raqamingiz</label>
  <input id="reg-phone" name="phone" type="tel" autoComplete="tel" required
    maxLength={24} placeholder="+998 90 123 45 67"
    className="rounded-xl bg-cream px-4 py-3 text-ink" />
  <p className="text-xs text-cream/70">
    Ism va raqamingiz kurs adminlariga yuboriladi.
  </p>
  <button disabled={busy} className="rounded-full bg-lime px-6 py-3 font-bold text-ink disabled:opacity-60">
    {busy ? 'Yuborilyapti…' : 'Kursga yozilish'}
    <ArrowRight size={18} className="ml-2 inline" />
  </button>
  <p role="status">{status}</p>
</form>
            <p className="relative mt-4 text-xs text-cream/50">
              Savollaringiz bormi? {SITE.telegramHandle} orqali yozing.
            </p>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
