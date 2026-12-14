import { serializeJsonLd } from "../lib/schema";

const siteUrl = "https://drkushalkharel.com.np";

// BreadcrumbList for pages that do not build their own. Home is added first.
export default function BreadcrumbJsonLd({ trail }: { trail: [name: string, path: string][] }) {
  const data = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [["Home", ""], ...trail].map(([name, path], index) => ({
      "@type": "ListItem",
      position: index + 1,
      name,
      item: `${siteUrl}${path}`,
    })),
  };
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: serializeJsonLd(data) }} />;
}
