import { Metadata } from "next";
import {
  SITE_URL,
  generateWorkerSchema,
  generateBreadcrumbSchema,
} from "@/lib/seo";

interface WorkerLayoutProps {
  children: React.ReactNode;
  params: Promise<{ id: string }>;
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ id: string }>;
}): Promise<Metadata> {
  const { id } = await params;

  try {
    const res = await fetch("https://skilledboys.onrender.com/api/workers", {
      next: { revalidate: 300 },
    });
    if (res.ok) {
      const workers = await res.json();
      if (Array.isArray(workers)) {
        const worker = workers.find((w) => w._id === id || w.id === id);
        if (worker && worker.isActive !== false) {
          const verificationLabel = worker.isVerified ? "Verified " : "";
          const title = `${worker.name} – ${verificationLabel}${worker.category} in ${worker.location}`;
          const experienceText = typeof worker.experience === "number" && worker.experience > 0
            ? `${worker.experience} years of experience. `
            : "";
          const ratingText = typeof worker.rating === "number" && worker.rating >= 1 && worker.rating <= 5
            ? `Rated ${worker.rating.toFixed(1)} out of 5. `
            : "";
          const description = `View ${worker.name}'s ${worker.category} profile in ${worker.location}. ${experienceText}${ratingText}Contact the professional directly through SkilledBoys to confirm service details and availability.`;
          const url = `${SITE_URL}/workers/${id}`;

          return {
            title,
            description,
            keywords: [
              worker.name,
              `${worker.category} in ${worker.location}`,
              `hire ${worker.name}`,
              `${worker.category} near me`,
              `skilledboys ${worker.location}`,
            ],
            alternates: {
              canonical: url,
            },
            openGraph: {
              title,
              description,
              url,
              type: "profile",
              images: [
                {
                  url: worker.photo && worker.photo.startsWith("http")
                    ? worker.photo
                    : `${SITE_URL}/images/skilledboyslogo1.png`,
                  width: 800,
                  height: 600,
                  alt: `${worker.name} - ${worker.category} in ${worker.location}`,
                },
              ],
            },
          };
        }
      }
    }
  } catch (err) {
    console.error("Worker generateMetadata error:", err);
  }

  return {
    title: "Worker Profile | SkilledBoys",
    description: "View local professional profiles on SkilledBoys.",
    robots: { index: false, follow: true },
    alternates: {
      canonical: `${SITE_URL}/workers/${id}`,
    },
  };
}

export default async function WorkerProfileLayout({
  children,
  params,
}: WorkerLayoutProps) {
  const { id } = await params;
  let workerSchema = null;
  let breadcrumbSchema = generateBreadcrumbSchema([
    { name: "Home", url: "/" },
    { name: "Workers", url: "/find-workers" },
    { name: "Profile", url: `/workers/${id}` },
  ]);

  try {
    const res = await fetch("https://skilledboys.onrender.com/api/workers", {
      next: { revalidate: 300 },
    });
    if (res.ok) {
      const workers = await res.json();
      if (Array.isArray(workers)) {
        const worker = workers.find((w) => w._id === id || w.id === id);
        if (worker) {
          workerSchema = generateWorkerSchema({
            name: worker.name,
            category: worker.category,
            location: worker.location,
            rating: worker.rating,
            ratingCount: worker.ratingCount,
            experience: worker.experience,
            phone: worker.phone || worker.number,
            id,
          });

          breadcrumbSchema = generateBreadcrumbSchema([
            { name: "Home", url: "/" },
            { name: "Workers", url: "/find-workers" },
            { name: `${worker.category} in ${worker.location}`, url: `/find-workers?category=${encodeURIComponent(worker.category)}&location=${encodeURIComponent(worker.location)}` },
            { name: worker.name, url: `/workers/${id}` },
          ]);
        }
      }
    }
  } catch (e) {
    // Continue gracefully
  }

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      {workerSchema && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(workerSchema) }}
        />
      )}
      {children}
    </>
  );
}
