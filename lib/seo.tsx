import type { Metadata } from "next";
import { legalDetails } from "@/config/legal-details";
import { siteConfig } from "@/config/links";
import { pageInfo, type PageId } from "@/config/pages";
import { formatAmount, plans } from "@/content/plans";
import { faqItems, faqTitle } from "@/content/site-content";

const home = pageInfo("home").url;
const organization = { "@id": home + "#organization" };
const website = { "@id": home + "#website" };
const software = { "@id": home + "#software" };
const faq = { "@id": home + "#faq" };

export function pageMetadata(page: PageId): Metadata {
  const { title, description, url, image, label } = pageInfo(page);
  const alt = siteConfig.name + " — " + label;
  return {
    title,
    description,
    robots: { index: true, follow: true, "max-image-preview": "large" },
    alternates: { canonical: url },
    openGraph: {
      type: "website",
      siteName: siteConfig.name,
      locale: "ru_RU",
      title,
      description,
      url,
      images: [{ url: image, width: 1200, height: 630, type: "image/png", alt }],
    },
    twitter: { card: "summary_large_image", title, description, images: [{ url: image, alt }] },
  };
}

function productData() {
  const prices = plans.map((plan) => plan.price);
  return [
    {
      "@type": "SoftwareApplication",
      ...software,
      name: siteConfig.name,
      url: home,
      publisher: organization,
      description: siteConfig.description,
      applicationCategory: "BusinessApplication",
      operatingSystem: "Web",
      inLanguage: "ru",
      featureList: [
        "Ответы на основе базы знаний компании",
        "Настройка характера и этапов разговора",
        "Чат на сайте, Telegram, ВКонтакте и WhatsApp",
        "Передача диалога сотруднику",
      ],
      offers: {
        "@type": "AggregateOffer",
        url: home + "#pricing",
        lowPrice: Math.min(...prices),
        highPrice: Math.max(...prices),
        priceCurrency: "RUB",
        offerCount: plans.length,
        offers: plans.map(({ name, price, volume, note }) => ({
          "@type": "Offer",
          name,
          description: formatAmount(volume) + " ответов бота в месяц, " + note,
          price,
          priceCurrency: "RUB",
          url: home + "#pricing",
          priceSpecification: {
            "@type": "UnitPriceSpecification",
            price,
            priceCurrency: "RUB",
            billingDuration: "P1M",
          },
        })),
      },
    },
    {
      "@type": "FAQPage",
      ...faq,
      url: faq["@id"],
      name: faqTitle,
      inLanguage: "ru",
      about: software,
      isPartOf: { "@id": home + "#webpage" },
      mainEntity: faqItems.map(({ id, question, answer }) => ({
        "@type": "Question",
        "@id": home + "#" + id,
        url: home + "#" + id,
        name: question,
        acceptedAnswer: { "@type": "Answer", text: answer },
      })),
    },
  ];
}

export function PageSchema({ page }: { page: PageId }) {
  const { url, title, description, image } = pageInfo(page);
  const data = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        ...organization,
        name: siteConfig.name,
        legalName: legalDetails.fullName,
        url: home,
        logo: home + "figma/logo-header.png",
        contactPoint: {
          "@type": "ContactPoint",
          contactType: "customer support",
          availableLanguage: "ru",
          url: pageInfo("support").url,
          email: legalDetails.email,
          telephone: legalDetails.phoneHref.slice(4),
        },
      },
      {
        "@type": "WebSite",
        ...website,
        name: siteConfig.name,
        url: home,
        inLanguage: "ru",
        publisher: organization,
      },
      {
        "@type": page === "contacts" ? "ContactPage" : "WebPage",
        "@id": url + "#webpage",
        url,
        name: title,
        description,
        image,
        inLanguage: "ru",
        isPartOf: website,
        publisher: organization,
        ...(page === "home" ? { mainEntity: software, hasPart: faq } : { about: organization }),
      },
      ...(page === "home" ? productData() : []),
    ],
  };

  const json = JSON.stringify(data).replace(/</g, "\\u003c");
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />;
}
