import { Metadata } from "next";
import { SITE_URL, generateBreadcrumbSchema } from "@/lib/seo";

export const metadata: Metadata = {
  title: "Find Local Professionals | SkilledBoys",
  description: "Search the SkilledBoys directory for local service professionals.",
  keywords: [
    "find workers near me",
    "hire skilled workers",
    "electrician near me",
    "plumber near me",
    "cook in noida",
    "maid in noida",
    "skilledboys directory",
  ],
  alternates: {
    canonical: `${SITE_URL}/find-workers`,
  },
  robots: { index: false, follow: true },
  openGraph: {
    title: "Find Local Professionals | SkilledBoys",
    description: "Search local service professional profiles and contact them directly.",
    url: `${SITE_URL}/find-workers`,
    type: "website",
    images: [
      {
        url: `${SITE_URL}/images/skilledboyslogo1.png`,
        width: 800,
        height: 600,
        alt: "Find Workers on SkilledBoys",
      },
    ],
  },
};

export default function FindWorkersLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const breadcrumbs = generateBreadcrumbSchema([
    { name: "Home", url: "/" },
    { name: "Find Workers", url: "/find-workers" },
  ]);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbs) }}
      />
      {children}
    </>
  );
}
