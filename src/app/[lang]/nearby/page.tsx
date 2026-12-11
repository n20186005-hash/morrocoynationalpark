import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { guideLabels, guides, languages, siteUrl } from "@/i18n/guides";
import { nearbyLabels } from "@/i18n/nearby-guides";
import { ui } from "@/i18n/ui";

const descriptions = {
  en: "Explore the cays of Morrocoy and the coastal stops from Chichiriviche through Boca de Tocuyo to San Juan de los Cayos.",
  es: "Explora los cayos de Morrocoy y las paradas de la costa entre Chichiriviche, Boca de Tocuyo y San Juan de los Cayos.",
  zh: "浏览莫罗科伊国家公园的岛屿，以及奇奇里维切、博卡德尔托库约至圣胡安德洛斯卡约斯沿线的海滩、湿地和古迹。",
};

const counts = {
  es: (count: number) => `${count} guías de lugares`,
  en: (count: number) => `${count} place guides`,
  zh: (count: number) => `共 ${count} 篇景点专页`,
};

const languageNames = { en: "English", es: "Español", zh: "中文" };

type Props = { params: Promise<{ lang: string }> };

async function resolveLocale(params: Props["params"]) {
  const { lang } = await params;
  const locale = languages.find((language) => language === lang);
  if (!locale) notFound();
  return locale;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const locale = await resolveLocale(params);
  const title = nearbyLabels[locale].nearby;
  const description = descriptions[locale];
  const canonical = `${siteUrl}/${locale}/nearby`;

  return {
    title,
    description,
    alternates: {
      canonical,
      languages: {
        ...Object.fromEntries(languages.map((lang) => [lang, `${siteUrl}/${lang}/nearby`])),
        "x-default": `${siteUrl}/en/nearby`,
      },
    },
    openGraph: { title, description, url: canonical, type: "website", siteName: ui[locale].site },
    twitter: { card: "summary", title, description },
  };
}

export default async function NearbyPage({ params }: Props) {
  const locale = await resolveLocale(params);

  return (
    <main className="attraction-guide">
      <nav className="site-nav scrolled guide-nav" aria-label={guideLabels[locale].home}>
        <Link className="guide-brand" href={`/${locale}`}>{ui[locale].park}</Link>
        <div className="lang-switcher">
          {languages.map((lang) => (
            <Link
              key={lang}
              className={`lang-btn${lang === locale ? " active" : ""}`}
              href={`/${lang}/nearby`}
              hrefLang={lang}
              lang={lang}
              aria-current={lang === locale ? "page" : undefined}
            >
              {languageNames[lang]}
            </Link>
          ))}
        </div>
      </nav>
      <section className="section">
        <h1 className="section-title">{nearbyLabels[locale].nearby}</h1>
        <p className="section-subtitle">{descriptions[locale]} · {counts[locale](guides.length)}</p>
        <div className="section-divider" />
        <div className="transport-grid">
          {guides.map(({ slug, copy }) => (
            <article className="transport-card" key={slug}>
              <h2 className="transport-title">
                <a href={`/${locale}/explore/${slug}`}>{copy[locale].title}</a>
              </h2>
              <p className="transport-content">{copy[locale].intro}</p>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
