# Purple People — сайт школи вокала

Next.js (App Router) + TypeScript + GSAP/ScrollTrigger + Lenis + WebGL-шейдер. Контент піде з WordPress (headless).

```
npm run dev     # http://localhost:3000
npm run build
```

## Структура
- `src/lib/content.ts` — єдиний шар контенту. Зараз статичні дані (з поточного сайту). Для WordPress міняється лише `getContent()`.
- `src/components/AuroraBackground.tsx` — WebGL-шейдер (фіолетова аврора, реагує на курсор).
- `src/components/SmoothScroll.tsx` — Lenis + синхронізація з GSAP ticker.
- `Hero`, `Marquee` (швидкість від скролу), `Services` (pin + горизонтальний скрол), `Pricing`, `Contact` (магнітна кнопка).
- `prefers-reduced-motion` відключає анімації; на мобільних послуги йдуть вертикально.

## Форма заявки («Здійснити мрію»)
Кнопка відкриває форму на сайті, дані йдуть у `POST /api/lead` (`src/app/api/lead/route.ts`): валідація, honeypot від ботів, ліміт 5 запитів/хв.
Куди доставляти — задається в `.env.local` (приклад у `.env.example`): **Telegram-бот** (`TELEGRAM_BOT_TOKEN` + `TELEGRAM_CHAT_ID`) і/або **webhook** (`LEAD_WEBHOOK_URL`: WordPress, Make, Zapier, CRM).
Без цих змінних у dev-режимі заявка лише друкується в консоль сервера, а в production запит повертає помилку — щоб заявки не губилися непомітно.

## Підключення WordPress (headless)
Адмінка WP лишається для редагування, сайт читає дані через API.

1. На поточному WP `/wp-json/` повертає **404** — REST API вимкнено або не працюють постійні посилання. Потрібно: Settings → Permalinks → зберегти не "Plain", і перевірити, що плагін безпеки не блокує REST.
2. Плагіни: **ACF** (поля: послуги, ціни, контакти, "про нас") + відкрити їх у REST (`show_in_rest`) або **WPGraphQL + WPGraphQL for ACF**.
3. Мови: **Polylang** (uk/ru) → у Next маршрути `/` та `/ru`.
4. У `getContent()` замінити статику на `fetch(process.env.WP_URL + "/wp-json/...", { next: { revalidate: 60 } })` і мапнути у типи `SiteContent`.
5. Оновлення без передеплою: webhook із WP (плагін на кшталт WP Webhooks) → `revalidateTag` у Next.

Хостинг: Next потребує Node (Vercel або VPS); WordPress лишається на поточному хостингу.

## TODO
- Маршрут `/ru` (зараз посилання веде в нікуди).
- Розділ «Медіа» (фото/відео/аудіо), логотип-мікрофон, реальні фото.
- Форма «Передзвоніть мені».
- Мобільна полірування, favicon/OG-картинка.
