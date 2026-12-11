import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { guideLabels, guides, languages, siteUrl } from "@/i18n/guides";
import { nearbyLabels } from "@/i18n/nearby-guides";
import { ui } from "@/i18n/ui";

const descriptions = {
  en: "Explore cays, beaches and boat departure points around Morrocoy National Park, from Tucacas to Chichiriviche.",
  es: "Explora los cayos, las playas y los puntos de embarque del Parque Nacional Morrocoy, desde Tucacas hasta Chichiriviche.",
  zh: "从图卡卡斯到奇奇里维切，浏览莫罗科伊国家公园的岛屿、海滩与乘船点。",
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
        <p className="section-subtitle">{descriptions[locale]}</p>
        <div className="section-divider" />
        <div className="transport-grid">
          {guides.map(({ slug, copy }) => (
            <article className="transport-card" key={slug}>
              <h2 className="transport-title">
                <Link href={`/${locale}/explore/${slug}`}>{copy[locale].title}</Link>
              </h2>
              <p className="transport-content">{copy[locale].intro}</p>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
