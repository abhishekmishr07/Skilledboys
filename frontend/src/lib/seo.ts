export const SITE_URL = "https://skilledboys.com";
export const SITE_NAME = "SkilledBoys";
export const DEFAULT_OG_IMAGE = `${SITE_URL}/images/skilledboyslogo1.png`;

export interface BreadcrumbItem {
  name: string;
  url: string;
}

export interface FAQItem {
  question: string;
  answer: string;
}

/**
 * Organization & WebSite JSON-LD Schema (Site-wide)
 */
export function generateOrganizationSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": `${SITE_URL}/#organization`,
    name: SITE_NAME,
    url: SITE_URL,
    logo: {
      "@type": "ImageObject",
      url: `${SITE_URL}/images/skilledboyslogo1.png`,
      width: 512,
      height: 512,
      caption: "SkilledBoys Logo",
    },
    description:
      "India's transparent, commission-free platform connecting households with verified local service professionals including electricians, plumbers, carpenters, cooks, cleaners, and painters.",
    founder: {
      "@type": "Person",
      name: "Abhishek Mishra",
      url: "https://portfolio-abhishek-nu.vercel.app/",
    },
    foundingDate: "2025",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Greater Noida",
      addressRegion: "Uttar Pradesh",
      addressCountry: "IN",
    },
    contactPoint: [
      {
        "@type": "ContactPoint",
        telephone: "+91-8176033198",
        contactType: "customer service",
        email: "skilledboyss@gmail.com",
        areaServed: "IN",
        availableLanguage: ["English", "Hindi"],
      },
    ],
    sameAs: [
      "https://wa.me/8176033198",
      "https://portfolio-abhishek-nu.vercel.app/",
    ],
  };
}

/**
 * WebSite & SearchAction Schema
 */
export function generateWebSiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    "@id": `${SITE_URL}/#website`,
    url: SITE_URL,
    name: SITE_NAME,
    publisher: {
      "@id": `${SITE_URL}/#organization`,
    },

  };
}

/**
 * LocalBusiness / ProfessionalService Schema for Local SEO
 */
export function generateLocalBusinessSchema({
  name = "SkilledBoys Local Service Network",
  category = "Home Services",
  city = "Delhi NCR",
  description = "SkilledBoys helps customers discover local service professionals and contact them directly.",
}: {
  name?: string;
  category?: string;
  city?: string;
  description?: string;
}) {
  return {
    "@context": "https://schema.org",
    "@type": "Service",
    name,
    serviceType: category,
    description,
    url: SITE_URL,
    provider: {
      "@type": "Organization",
      "@id": `${SITE_URL}/#organization`,
      name: SITE_NAME,
      url: SITE_URL,
    },
    areaServed: {
      "@type": "Place",
      name: city,
    },
  };
}

/**
 * BreadcrumbList Schema
 */
export function generateBreadcrumbSchema(items: BreadcrumbItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.name,
      item: item.url.startsWith("http") ? item.url : `${SITE_URL}${item.url}`,
    })),
  };
}

/**
 * FAQPage Schema for Rich Snippets in Google
 */
export function generateFAQSchema(faqs: FAQItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}

/**
 * Worker Profile Person & LocalService Schema
 */
export function generateWorkerSchema(worker: {
  name: string;
  category: string;
  location: string;
  rating?: number;
  ratingCount?: number;
  experience?: number;
  phone?: string;
  id: string;
}) {
  const hasValidRating =
    typeof worker.rating === "number" &&
    Number.isFinite(worker.rating) &&
    worker.rating >= 1 &&
    worker.rating <= 5 &&
    typeof worker.ratingCount === "number" &&
    Number.isInteger(worker.ratingCount) &&
    worker.ratingCount > 0;

  return {
    "@context": "https://schema.org",
    "@type": "Person",
    name: worker.name,
    jobTitle: worker.category,
    ...(worker.phone ? { telephone: worker.phone } : {}),
    url: `${SITE_URL}/workers/${worker.id}`,
    address: {
      "@type": "PostalAddress",
      addressLocality: worker.location,
      addressCountry: "IN",
    },
    ...(hasValidRating
      ? {
          aggregateRating: {
            "@type": "AggregateRating",
            ratingValue: worker.rating,
            bestRating: 5,
            worstRating: 1,
            ratingCount: worker.ratingCount,
          },
        }
      : {}),
  };
}
