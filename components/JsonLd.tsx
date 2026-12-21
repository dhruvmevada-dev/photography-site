import { siteConfig } from "@/lib/site";
import { photos } from "@/data/photos";
import { getMediaUrl } from "@/lib/media";

export function PortfolioJsonLd() {
  const structuredData = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        name: siteConfig.photographer,
        jobTitle: "Photographer & Visual Storyteller",
        url: siteConfig.url,
        email: siteConfig.email,
        sameAs: siteConfig.socials.map((s) => s.href),
      },
      {
        "@type": "ImageGallery",
        name: siteConfig.studioTitle,
        description: siteConfig.description,
        url: `${siteConfig.url}/gallery`,
        image: photos.slice(0, 6).map((photo) => ({
          "@type": "ImageObject",
          name: photo.title,
          description: photo.caption,
          contentUrl: getMediaUrl(photo),
          contentLocation: photo.location,
        })),
      },
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
    />
  );
}
