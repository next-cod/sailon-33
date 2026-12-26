import type { Metadata } from "next";
import { legalDetails } from "@/config/legal-details";
import { siteConfig } from "@/config/links";
import { pageInfo, type PageId } from "@/config/pages";
import { formatAmount, plans } from "@/content/plans";
import { faqItems, faqTitle } from "@/content/site-content";

const homePage = pageInfo("home");
const home = homePage.url;
const supportPage = pageInfo("support");
const organization = { "@id": home + "#organization" };
const website = { "@id": home + "#website" };
const software = { "@id": home + "#software" };
const faq = { "@id": home + "#faq" };

export function pageMetadata(page: PageId): Metadata {
  const { title, description, url, image, label } = pageInfo(page);
  const alt = siteConfig.name + " – " + label;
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
  return [
    {
      "@type": "SoftwareApplication",
      ...software,
      name: `${siteConfig.name} – ${homePage.label}`,
      url: home,
      image: homePage.image,
      mainEntityOfPage: { "@id": home + "#webpage" },
      publisher: organization,
      description: homePage.description,
      applicationCategory: "BusinessApplication",
      operatingSystem: "Web",
      inLanguage: "ru",
      softwareHelp: {
        "@type": "WebPage",
        "@id": supportPage.url + "#webpage",
        name: supportPage.title,
        url: supportPage.url,
      },
      featureList: [
        "Ответы по прайсу и условиям компании",
        "Сбор заявок в чате на сайте, Telegram, ВКонтакте и WhatsApp",
        "Настройка стиля общения и правил передачи диалога менеджеру",
      ],
      // Separate monthly subscriptions. The free trial isn't a permanent zero-price plan.
      offers: plans.map(({ name, price, volume, note }) => ({
        "@type": "Offer",
        name,
        description: formatAmount(volume) + " ответов бота в месяц, " + note,
        seller: organization,
        url: home + "#pricing",
        price,
        priceCurrency: "RUB",
        priceSpecification: {
          "@type": "UnitPriceSpecification",
          price,
          priceCurrency: "RUB",
          billingDuration: "P1M",
          unitCode: "MON",
          unitText: "месяц",
        },
      })),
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
  const { url, title, label, description, image } = pageInfo(page);
  const data = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Organization",
        ...organization,
        name: siteConfig.name,
        legalName: legalDetails.fullName,
        url: home,
        logo: home + "icon.png",
        contactPoint: {
          "@type": "ContactPoint",
          contactType: "customer support",
          availableLanguage: "ru",
          url: supportPage.url,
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
        ...(page === "home" ? { mainEntity: software, hasPart: faq } : {
          about: page === "support" ? software : organization,
          breadcrumb: {
            "@type": "BreadcrumbList",
            itemListElement: [
              { "@type": "ListItem", position: 1, name: siteConfig.name, item: home },
              { "@type": "ListItem", position: 2, name: label, item: url },
            ],
          },
        }),
      },
      ...(page === "home" ? productData() : []),
    ],
  };

  const json = JSON.stringify(data).replace(/</g, "\\u003c");
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: json }} />;
}
