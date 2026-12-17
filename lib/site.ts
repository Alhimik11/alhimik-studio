// Основной адрес сайта: canonical, sitemap, robots и разметка schema.org.
// Пока сайт живёт на vercel.app, а alhimik-studio.ru ещё на WordPress, в Vercel можно задать
// NEXT_PUBLIC_SITE_URL=https://alhimik-studio.vercel.app, иначе canonical укажет на старый сайт.
export const SITE_URL = (process.env.NEXT_PUBLIC_SITE_URL || "https://alhimik-studio.ru").replace(/\/+$/, "");

export const SITE_NAME = "ALHIMIK Studio";

export const SITE_TITLE = "AI-видео и 3D-ролики для застройщиков и инвестпроектов — Хабаровск";

export const SITE_DESCRIPTION =
  "Студия AI-продакшна и 3D из Хабаровска: рекламные ролики ЖК без съёмки, 3D-ролики инвестпроектов до начала стройки, архитектурная визуализация, VR-тренажёры и BIM. Ролик за 7–14 дней, версии на русском, английском и китайском.";

export const CONTACTS = {
  email: "info@alhimik-studio.ru",
  telegram: "https://t.me/alhimik11",
};
