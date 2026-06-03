import { useEffect, useMemo } from "react";
import { useLocation } from "react-router-dom";
import { contactPageCopies } from "@/data/contactPage";
import { authorProfile } from "@/data/profile";
import { pdfLibraryCopies } from "@/data/pdfLibrary";
import { useLanguage } from "@/i18n/useLanguage";

const localeMap = {
  uz: "uz_UZ",
  en: "en_US",
  ru: "ru_RU",
} as const;

const ensureMetaTag = (
  selector: string,
  attributeName: "name" | "property",
  attributeValue: string,
) => {
  let tag = document.head.querySelector(selector) as HTMLMetaElement | null;

  if (!tag) {
    tag = document.createElement("meta");
    tag.setAttribute(attributeName, attributeValue);
    document.head.appendChild(tag);
  }

  return tag;
};

const RouteSeo = () => {
  const location = useLocation();
  const { language, t } = useLanguage();

  const seo = useMemo(() => {
    const siteName = t.home.heroTitle;
    const shortName = t.common.siteTitle;
    const libraryCopy = t.library ?? pdfLibraryCopies[language];
    const contactCopy = contactPageCopies[language];

    switch (location.pathname) {
      case "/":
        return {
          title: siteName,
          description: `${t.home.heroDescription}. ${t.home.groupsDescription}`,
        };
      case "/dictionary":
        return {
          title: `${t.dictionary.title} | ${shortName}`,
          description: t.dictionary.description,
        };
      case "/statistics":
        return {
          title: `${t.statistics.title} | ${shortName}`,
          description: `${t.statistics.cards.byGroup}, ${t.statistics.cards.expressiveLevel}, ${t.statistics.cards.origin}.`,
        };
      case "/preface":
        return {
          title: `${t.preface.title} | ${shortName}`,
          description: t.preface.paragraphs[0] ?? t.dictionary.description,
        };
      case "/abbreviations":
        return {
          title: `${t.abbreviations.title} | ${shortName}`,
          description: `${t.abbreviations.title}. ${t.dictionary.description}`,
        };
      case "/pdf-lugatlar":
        return {
          title: `${libraryCopy.title} | ${shortName}`,
          description: libraryCopy.description,
        };
      case "/contact":
        return {
          title: `${contactCopy.title} | ${shortName}`,
          description: contactCopy.description,
        };
      default:
        return {
          title: `${t.notFound.cta} | ${shortName}`,
          description: t.notFound.description,
        };
    }
  }, [language, location.pathname, t]);

  useEffect(() => {
    document.title = seo.title;
    document.documentElement.lang = language;

    const descriptionTag = ensureMetaTag(
      'meta[name="description"]',
      "name",
      "description",
    );
    descriptionTag.content = seo.description;

    const authorTag = ensureMetaTag('meta[name="author"]', "name", "author");
    authorTag.content = authorProfile.name;

    const robotsTag = ensureMetaTag('meta[name="robots"]', "name", "robots");
    robotsTag.content = "index, follow";

    const keywordsTag = ensureMetaTag(
      'meta[name="keywords"]',
      "name",
      "keywords",
    );
    keywordsTag.content =
      "o'zbek tili, haqoratli so'zlar, izohli lug'at, lingvistika, tilshunoslik, so'zboshi, qisqartmalar, pdf lug'atlar";

    const themeTag = ensureMetaTag(
      'meta[name="theme-color"]',
      "name",
      "theme-color",
    );
    themeTag.content = "#dc2626";

    const ogTypeTag = ensureMetaTag(
      'meta[property="og:type"]',
      "property",
      "og:type",
    );
    ogTypeTag.content = "website";

    const ogLocaleTag = ensureMetaTag(
      'meta[property="og:locale"]',
      "property",
      "og:locale",
    );
    ogLocaleTag.content = localeMap[language];

    const ogSiteNameTag = ensureMetaTag(
      'meta[property="og:site_name"]',
      "property",
      "og:site_name",
    );
    ogSiteNameTag.content = t.home.heroTitle;

    const ogTitleTag = ensureMetaTag(
      'meta[property="og:title"]',
      "property",
      "og:title",
    );
    ogTitleTag.content = seo.title;

    const ogDescriptionTag = ensureMetaTag(
      'meta[property="og:description"]',
      "property",
      "og:description",
    );
    ogDescriptionTag.content = seo.description;

    const twitterCardTag = ensureMetaTag(
      'meta[name="twitter:card"]',
      "name",
      "twitter:card",
    );
    twitterCardTag.content = "summary";

    const twitterTitleTag = ensureMetaTag(
      'meta[name="twitter:title"]',
      "name",
      "twitter:title",
    );
    twitterTitleTag.content = seo.title;

    const twitterDescriptionTag = ensureMetaTag(
      'meta[name="twitter:description"]',
      "name",
      "twitter:description",
    );
    twitterDescriptionTag.content = seo.description;
  }, [language, seo, t.home.heroTitle]);

  return null;
};

export default RouteSeo;
