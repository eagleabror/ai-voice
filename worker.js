export default {
  async fetch(req, env) {
    const url = new URL(req.url);
    if (url.pathname !== "/register") return env.ASSETS.fetch(req);
    if (req.method !== "POST") {
      return new Response("Method not allowed", {
        status: 405, headers: { Allow: "POST" }
      });
    }

    if (req.headers.get("Origin") !== url.origin)
      return new Response("Forbidden", { status: 403 });

    const form = await req.formData().catch(() => null);
    const name = String(form?.get("name") ?? "").trim();
    const phone = String(form?.get("phone") ?? "").replace(/[\s()-]/g, "");

    if (name.length < 2 || name.length > 80 || !/^\+?\d{9,15}$/.test(phone))
      return new Response("Ma’lumotlar noto‘g‘ri", { status: 400 });

    if (!env.BOT_TOKEN || !env.GROUP_ID)
      return new Response("Worker sozlanmagan", { status: 503 });

    try {
      const res = await fetch(
        `https://api.telegram.org/bot${env.BOT_TOKEN}/sendMessage`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({
            chat_id: env.GROUP_ID,
            text: `📥 Saytdan yangi ariza — AI Montaj\n👤 Ism: ${name}\n📞 Telefon: ${phone}`
          })
        }
      );
      const result = await res.json();
      if (res.ok && result.ok) return new Response("OK");
    } catch {
      // Telegram bilan ulanishda xato bo‘lsa, forma muvaffaqiyat ko‘rsatmaydi.
    }
    return new Response("Telegramga yuborilmadi", { status: 502 });
  }
};


