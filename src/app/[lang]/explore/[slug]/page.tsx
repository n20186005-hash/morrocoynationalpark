import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { guideLabels, guides, languages, originalGuides, parkManagement, siteUrl } from "@/i18n/guides";

import { photos, placePins, ratings, visitDetails, visitLabels } from "@/i18n/guide-visits";

import { bridgeSource, discovery, fareSource, planning, profileLabels, profiles, reportedFare } from "@/i18n/guide-profile";
import { sourceLabels, ui } from "@/i18n/ui";
import { coastalPlanning, cuareManagement, cuareSource, localShoreCare } from "@/i18n/coastal-guides";
import { extraVisitQuestions, visitPlanLabels, visitPlans } from "@/i18n/visit-plans";
import { outingDetails } from "@/i18n/outing-details";
import { outingPhotos, preciseMapQueries } from "@/i18n/outing-media";
import { nearbyLabels } from "@/i18n/nearby-guides";

type Locale = (typeof languages)[number];
type Props = { params: Promise<{ lang: string; slug: string }> };

async function resolveGuide({ params }: Props) {
  const { lang, slug } = await params;
  const locale = languages.find((value) => value === lang);
  const guide = guides.find((entry) => entry.slug === slug);
  if (!locale || !guide) notFound();
  return { locale, guide, copy: guide.copy[locale] };
}

export function generateStaticParams() {
  return guides.map(({ slug }) => ({ slug }));
}

export async function generateMetadata(props: Props): Promise<Metadata> {
  const { locale, guide, copy } = await resolveGuide(props);
  const path = `/explore/${guide.slug}`;
  const canonical = `${siteUrl}/${locale}${path}`;
  return {
    title: copy.title,
    description: copy.intro,
    alternates: {
      canonical,
      languages: {
        ...Object.fromEntries(languages.map((lang) => [lang, `${siteUrl}/${lang}${path}`])),
        "x-default": `${siteUrl}/en${path}`,
      },
    },
    openGraph: { title: copy.title, description: copy.intro, url: canonical, siteName: ui[locale].site, type: "article" },
    twitter: { card: "summary", title: copy.title, description: copy.intro },
  };
}

function languageName(locale: Locale) {
  return { es: "Español", en: "English", zh: "中文" }[locale];
}

export default async function GuidePage(props: Props) {
  const { locale, guide, copy } = await resolveGuide(props);
  const labels = guideLabels[locale];
  const details = visitLabels[locale];
  const extra = nearbyLabels[locale];
  const coastal = "area" in guide ? guide : undefined;
  const legacySlug = "area" in guide ? undefined : guide.slug;
  const coastalCopy = coastal?.copy[locale];
  const coastalPlan = coastal && coastalPlanning(coastal, locale);
  const [transport, hours] = visitDetails[guide.slug]?.[locale] ?? [copy.access, coastalPlan?.hours ?? extra.hours];
  const localCopy = "heritage" in copy ? copy : undefined;
  const isRockArtCave = guide.slug === "cueva-del-indio";
  const inCuare = coastal?.protection === "cuare";
  const siteManagement = coastal?.management ?? localShoreCare[guide.slug];
  const management = siteManagement?.text[locale] ?? (isRockArtCave ? extra.cave : inCuare ? cuareManagement[locale] : coastal && !coastal.protection ? undefined : parkManagement[locale]);
  const managementSource = siteManagement?.source ?? (inCuare || isRockArtCave ? cuareSource : guide.sources[0][1]);
  const managementName = siteManagement?.name ?? "INPARQUES";
  const reviewMap = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(preciseMapQueries[guide.slug] ?? guide.mapQuery)}`;
  const pin = placePins[guide.slug];
  const map = pin ? `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(pin)}` : reviewMap;
  const profile = profileLabels[locale];
  const [tagline, features, rules, photoTip] = legacySlug ? profiles[legacySlug].text[locale] : [
    copy.intro, localCopy?.observation, coastalPlan?.rules, localCopy?.camera,
  ];
  const plan = legacySlug ? planning(legacySlug, locale) : coastalPlan!;
  const fare = legacySlug && reportedFare(legacySlug, locale);
  const heritage = localCopy?.heritage ?? (legacySlug && discovery[legacySlug]?.[locale]);
  const rating = ratings[guide.slug];
  const photo = photos[guide.slug];
  const outing = outingDetails[guide.slug]?.[locale];
  const gallery = outingPhotos[guide.slug];
  const visitPlan = visitPlans[guide.slug];
  const visitCopy = visitPlan?.copy[locale];
  const additionalQuestion = extraVisitQuestions[guide.slug]?.[locale];
  const visitText = visitPlanLabels[locale];
  const duration = visitPlan && `${visitPlan.minutes.join("–")} ${visitText.unit} (${visitText.excluded})`;
  const questions = [
    [copy.question, copy.answer],
    ...(coastalCopy?.faq ?? []),
    ...(outing ? [[outing[1], outing[2]]] : []),
    ...(visitCopy ? [[visitCopy[1], visitCopy[2]]] : []),
    ...(additionalQuestion ? [additionalQuestion] : []),
  ];
  const steps = outing && copy.steps[1] === localCopy?.observation
    ? [copy.steps[0], outing[0], ...copy.steps.slice(2)]
    : copy.steps;
  const aboutTitle = { es: `Sobre ${copy.title}`, en: `About ${copy.title}`, zh: `关于${copy.title}` }[locale];
  const checkedDate = rating?.checkedAt && new Intl.DateTimeFormat(locale, {
    dateStyle: "long", timeZone: "UTC",
  }).format(new Date(rating.checkedAt));

  return (
    <main className="attraction-guide">
      <nav className="site-nav scrolled guide-nav" aria-label={labels.home}>
        <Link className="guide-brand" href={`/${locale}`}>{ui[locale].park}</Link>
        <div className="guide-nav-actions">
          <Link href={`/${locale}/nearby`}>{extra.nearby}</Link>
          <div className="lang-switcher">
            {languages.map((lang) => (
              <Link key={lang} className={`lang-btn${lang === locale ? " active" : ""}`}
                href={`/${lang}/explore/${guide.slug}`} hrefLang={lang} lang={lang}
                aria-current={lang === locale ? "page" : undefined}>
                {languageName(lang)}
              </Link>
            ))}
          </div>
        </div>
      </nav>
      <header className="hero guide-hero">
        {photo && (
          <div className="guide-cover">
            <Image src={`/explore/${guide.slug}.webp`} alt={copy.title} fill sizes="100vw" unoptimized />
          </div>
        )}
        <div className="hero-content guide-hero-content">
          <p className="hero-tagline">{plan.baseName}</p>
          <h1 className="hero-title">{copy.title}</h1>
          <p className="hero-subtitle">{tagline}</p>
          <div className="guide-hero-actions">
            <a className="hero-cta" href={map} target="_blank" rel="noreferrer">{labels.map}</a>
            <a href="#reviews">
              {rating ? `${rating.score.toLocaleString(locale)} / 5 · ${rating.count} ${details.count}` : profile.ratings}
            </a>
            <a href="#hours">{profile.schedule}</a>
          </div>
          <p className="guide-hero-hours">{hours}</p>
        </div>
      </header>
      <div className="section guide-body">
        {photo && (
          <p className="guide-credit"><a href={photo.source}>{photo.credit}{photo.collection === undefined ? " / Wikimedia Commons" : photo.collection && ` / ${photo.collection}`}</a></p>
        )}
        {management && (
          <section id="about-visit">
            <h2>{outing ? aboutTitle : labels.about}</h2>
            <p>{management} <a href={managementSource}>{managementName}</a></p>
            {outing && heritage && <p>{heritage}</p>}
          </section>
        )}
        <section>
          <h2>{profile.overview}</h2>
          <p className="about-text">{copy.intro}</p>
        </section>
        <section>
          <h2>{labels.advice}</h2>
          <p>{copy.advice}</p>
        </section>
        <section>
          <h2>{profile.features}</h2>
          {legacySlug && <p>{features}</p>}
          {localCopy && <p>{localCopy.observation}</p>}
        </section>
        <section>
          <h2>{labels.facts}</h2>
          <table className="guide-facts">
            <tbody>
              <tr><th scope="row">{labels.place}</th><td>{copy.location}</td></tr>
              <tr><th scope="row">{profile.type}</th><td>{plan.type}</td></tr>
              <tr><th scope="row">{profile.base}</th><td>{plan.baseName}</td></tr>
              <tr><th scope="row">{labels.access}</th><td>{copy.access}</td></tr>
              {duration && <tr><th scope="row">{visitText.duration}</th><td>{duration}</td></tr>}
              {visitCopy && <tr><th scope="row">{visitText.highlight}</th><td><a href="#experience">{visitText.experience}</a></td></tr>}
              {management && <tr><th scope="row">{siteManagement ? details.management : profile.operator}</th><td><a href={managementSource}>{managementName}</a></td></tr>}
            </tbody>
          </table>
        </section>
        <section id="hours">
          <h2>{profile.schedule}</h2>
          <p>{hours}</p>
        </section>
        <section>
          <h2>{profile.fees}</h2>
          <p>{plan.fees}</p>
          {fare && <p>{fare} <a href={fareSource}>Noticiascol</a></p>}
        </section>
        <section>
          <h2>{details.travel}</h2>
          <p>{transport}</p>
          <p><a href={map}>{labels.map} · {copy.title}</a></p>
        </section>
        {heritage && (!outing || !management) && (
          <section>
            <h2>{extra.heritage}</h2>
            <p>{heritage}</p>
          </section>
        )}
        {visitCopy && (
          <section id="experience">
            <h2>{visitText.experience}</h2>
            <p>{visitCopy[0]}</p>
          </section>
        )}
        <section>
          <h2>{labels.route}</h2>
          <ol>{steps.map((step) => <li key={step}>{step}</li>)}</ol>
          {outing && steps === copy.steps && <p>{outing[0]}</p>}
        </section>
        <section>
          <h2>{profile.rules}</h2>
          <p>{rules} {guide.slug === "tucacas-beaches" && <a href={bridgeSource}>Prensa Punto Fijo</a>}</p>
        </section>
        <section>
          <h2>{extra.photo}</h2>
          <p>{localCopy?.camera ?? photoTip}</p>
          {gallery?.map(({ file, width, height, caption, credit, source }) => (
            <figure key={file} className="guide-photo">
              <Image src={`/explore/${file}`} alt={caption[locale]} width={width} height={height} unoptimized />
              <figcaption>{caption[locale]} <a href={source}>{credit}</a></figcaption>
            </figure>
          ))}
        </section>
        <section>
          <h2>{profile.stay}</h2>
          <p>{plan.stay}</p>
        </section>
        <section id="faq">
          <h2>{labels.faq}</h2>
          {questions.map(([question, answer]) => (
            <div key={question}>
              <h3>{question}</h3>
              <p>{answer}</p>
            </div>
          ))}
        </section>
        <section id="reviews">
          <h2>{details.reviews}</h2>
          {rating ? (
            <p>
              <strong>{rating.score.toLocaleString(locale)} / 5 · {rating.count} {details.count}</strong>
              {" · "}<a href={rating.source}>{rating.sourceName ?? "Google Travel"}</a>
              {" · "}{checkedDate ?? details.checked}
            </p>
          ) : <p>{details.lookup}</p>}
          <a href={reviewMap}>{details.viewReviews}</a>
        </section>
        <section>
          <h2>{profile.directions}</h2>
          <p>{copy.location}</p>
          <a href={map}>{labels.map}</a>
        </section>
        <section>
          <h2>{profile.more}</h2>
          <p><Link href={`/${locale}/nearby`}>{extra.nearby}</Link></p>
          <ul className="guide-nearby">{originalGuides.filter(({ slug }) => slug !== guide.slug).map(({ slug, copy }) => (
            <li key={slug}><Link className="transport-card" href={`/${locale}/explore/${slug}`}>{copy[locale].title}</Link></li>
          ))}</ul>
        </section>
        <section>
          <h2>{labels.sources}</h2>
          <ul>{(["cayo-sal", "cayo-muerto"].includes(guide.slug)) && (
            <li><a href="https://musguito.net.ve/anapro/ecosig.org.ve/pdf/V_PN_Morocoy_DC.pdf">{sourceLabels["Decreto 113"][locale]}</a></li>
          )}{guide.sources.map(([name, url]) => <li key={url}><a href={url}>{sourceLabels[name]?.[locale] ?? name}</a></li>)}</ul>
        </section>
      </div>
    </main>
  );
}
