import { serializeJsonLd } from "../lib/schema";
import { clinicRef, siteUrl, websiteRef } from "../lib/siteSchema";

type Props = {
  type: "WebPage" | "ContactPage" | "CollectionPage";
  path: string;
  name: string;
  description: string;
  // The pages a CollectionPage lists.
  items?: { name: string; path: string }[];
};

export default function PageJsonLd({ type, path, name, description, items }: Props) {
  const url = `${siteUrl}${path}`;
  const page = {
    "@type": type,
    "@id": `${url}#webpage`,
    url,
    name,
    description,
    inLanguage: "en",
    isPartOf: websiteRef,
    about: clinicRef,
    publisher: clinicRef,
    ...(items
      ? {
          mainEntity: {
            "@type": "ItemList",
            numberOfItems: items.length,
            itemListElement: items.map((item, index) => ({
              "@type": "ListItem",
              position: index + 1,
              name: item.name,
              url: item.path.startsWith("http") ? item.path : `${siteUrl}${item.path}`,
            })),
          },
        }
      : {}),
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: serializeJsonLd({ "@context": "https://schema.org", ...page }) }}
    />
  );
}
