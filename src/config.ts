/**
 * Markaziy konfiguratsiya — kontent, narx, havolalar shu yerdan o'zgartiriladi.
 */

export const SITE = {
  name: 'AI STUDIO',
  tagline: 'Gapiring yoki yozing. Montajni AI qiladi.',
  telegramUrl: 'https://t.me/ai_studio', // TODO: real Telegram havolasi
  telegramHandle: '@ai_studio',
  instagramUrl: 'https://instagram.com/ai_studio', // TODO: real Instagram havolasi
  instagramHandle: '@ai_studio',
  privacyUrl: '#',
  termsUrl: '#',
};

export const PRICING = {
  /** Kurs narxi — bitta joydan o'zgartiriladi. null bo'lsa "Narx tez orada" ko'rsatiladi. */
  priceUsd: null as number | null,
  oldPriceUsd: null as number | null,
  currency: 'USD',
  ctaLabel: 'Kursga yozilish',
  paymentNote: "To'lov: Click, Payme yoki xalqaro karta. Qulaylik uchun Telegram orqali bog'laning.",
};

export const INSTRUCTOR = {
  name: "Ism Familiya", // TODO: o'zgartiring
  role: 'AI montaj mutaxassisi',
  bio: "Bu yerda qisqa ma'lumot. Kurs muallifi, AI agentlar yordamida video montaj va kontent ishlab chiqarish bo'yicha amaliy tajribaga ega mutaxassis.", // TODO: o'zgartiring
  experience: "5+ yil video montaj va 2+ yil AI vositalari bilan ishlash tajribasi.", // TODO: o'zgartiring
  achievements: [
    'TODO: Kasbiy yutuq 1',
    'TODO: Kasbiy yutuq 2',
    'TODO: Kasbiy yutuq 3',
  ],
  portraitUrl: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=640&h=800&q=70', // TODO: almashtiring
};

export const RESULTS = {
  /** Haqiqiy ma'lumotlar qo'shilganda `null` o'rniga sonlarni yozing. */
  stats: [
    { label: 'Ko\'rishlar (views)', value: null as number | null, placeholder: '—', note: 'TODO: real son' },
    { label: 'Chiqarilgan videolar', value: null as number | null, placeholder: '—', note: 'TODO: real son' },
    { label: 'Obunachilar o\'sishi', value: null as number | null, placeholder: '—', note: 'TODO: real son' },
  ],
  cases: [
    {
      title: 'Mijoz keysi 1',
      description: "TODO: qisqa izoh — qaysi kanal, qanday natija, qancha vaqt ichida.",
      placeholder: true,
    },
    {
      title: 'Mijoz keysi 2',
      description: "TODO: qisqa izoh — qaysi kanal, qanday natija, qancha vaqt ichida.",
      placeholder: true,
    },
    {
      title: 'Mijoz keysi 3',
      description: "TODO: qisqa izoh — qaysi kanal, qanday natija, qancha vaqt ichida.",
      placeholder: true,
    },
  ],
};
