import {portfolioPath, type Language} from "./language";

export const SITE_ORIGIN = "https://pershindmitrii.com";
export const SOCIAL_IMAGE = `${SITE_ORIGIN}/assets/og-image.png`;

export function socialMetadata(language: Language, cv = false) {
  const russian = language === "ru";
  return {
    title: `${russian ? "Дмитрий Першин" : "Dmitrii Pershin"} — ${cv ? "CV | " : ""}Senior Product Designer`,
    description: russian
      ? `${cv ? "CV: " : ""}AI-процессы, дизайн-системы и сложные fintech-интерфейсы. Около 20 лет опыта в дизайне.`
      : `${cv ? "CV: " : ""}AI-assisted design, design systems and complex fintech interfaces. Around 20 years of experience in design.`,
    url: `${SITE_ORIGIN}${portfolioPath(language, cv)}`,
    locale: russian ? "ru_RU" : "en_US",
    alternateLocale: russian ? "en_US" : "ru_RU",
    imageAlt: "Dmitrii Pershin — Senior Product Designer",
  };
}
