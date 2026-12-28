import { MetadataRoute } from "next";
import { regions } from "./data/abroadRegions";
import { conditions } from "./data/conditions";
import { docArticles } from "./data/docArticles";
import { knowledgeTopicPages } from "./data/knowledgeTopicPages";
import { abroadGuides } from "./data/abroad";
import { countryExtras } from "./data/countryPages";
import { knowledgeDates } from "./data/knowledgeDates";
import { screeningTools } from "./data/screening";
import { resources } from "./data/resources";
import { nepaliResources } from "./data/nepaliResources";
import { nepaliConditions } from "./data/nepaliConditions";
import { nepaliServices } from "./data/nepaliServices";
import { localAreas } from "./data/localAreas";
import { screeningTools as screeningToolList } from "./data/screening";
import { supportingArticles } from "./data/supportingArticles";
import { articleDates } from "./data/articleDates";
import { medications } from "./data/medications";
import { blogCanonicalOverrides } from "./data/canonicalOverrides";
import { hreflangAlternatesAbsolute } from "./data/translationPairs";
import { getPageDates } from "./data/pageDates";

export const dynamic = "force-static";

const siteUrl = "https://drkushalkharel.com.np";
// <lastmod> for every URL comes from app/data/pageDates.ts: the real date the page's
// content last changed, from git history (regenerate with `npm run dates`). The
// per-route dates written below are placeholders that the final map overrides. A
// lastmod that is just the build date on every URL teaches crawlers to ignore it.
const lastModified = new Date("2026-09-26");

// The site is configured with trailingSlash: true (next.config.ts), so every
// real route resolves with a trailing slash. Sitemap entries must match that
// exactly — a bare URL here makes Google follow a 301 redirect for every
// single page instead of indexing the canonical URL directly.
function withSlash(url: string): string {
  return url.endsWith("/") ? url : `${url}/`;
}

export default function sitemap(): MetadataRoute.Sitemap {
  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: siteUrl,
      lastModified,
      changeFrequency: "weekly",
      priority: 1,
    },
    {
      url: `${siteUrl}/appointment`,
      lastModified: new Date("2026-08-03"),
      changeFrequency: "monthly",
      priority: 0.9,
    },

    {
      url: `${siteUrl}/book`,
      lastModified: new Date("2026-10-25"),
      changeFrequency: "monthly",
      priority: 0.9,
    },

    {
      url: `${siteUrl}/nepali-psychiatrist-japan`,
      lastModified: new Date("2026-11-04"),
      changeFrequency: "monthly",
      priority: 0.9,
    },

    { url: `${siteUrl}/faq`, lastModified, changeFrequency: "monthly", priority: 0.8 },

    {
      url: `${siteUrl}/contact`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.85,
    },

    {
      url: `${siteUrl}/knowledge`,
      lastModified,
      changeFrequency: "weekly",
      priority: 0.9,
    },

    ...knowledgeTopicPages.map((page) => ({
      url: `${siteUrl}/knowledge/topics/${page.id}`,
      lastModified,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),

    {
      url: `${siteUrl}/best-psychiatrist-nepal`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.95,
    },

    {
      url: `${siteUrl}/online-psychiatrist-nepal`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.9,
    },
    { url: `${siteUrl}/psychiatric-care-for-family-in-nepal`, lastModified: new Date("2026-08-19"), changeFrequency: "monthly", priority: 0.85 },
    { url: `${siteUrl}/help-relative-abroad-see-psychiatrist`, lastModified: new Date("2026-08-27"), changeFrequency: "monthly", priority: 0.85 },
    { url: `${siteUrl}/psychiatrist-vs-psychologist-nepal`, lastModified: new Date("2026-12-25"), changeFrequency: "monthly", priority: 0.7 },
    { url: `${siteUrl}/media`, lastModified: new Date("2026-12-25"), changeFrequency: "monthly", priority: 0.5 },
    { url: `${siteUrl}/knowledge/mental-health-terms-in-nepali`, lastModified: new Date("2026-12-25"), changeFrequency: "monthly", priority: 0.7 },
    { url: `${siteUrl}/calm-now`, lastModified: new Date("2026-10-31"), changeFrequency: "monthly", priority: 0.8 },
    { url: `${siteUrl}/calm-now/breathing-exercise`, lastModified: new Date("2026-10-31"), changeFrequency: "monthly", priority: 0.7 },
    { url: `${siteUrl}/calm-now/grounding-5-4-3-2-1`, lastModified: new Date("2026-10-31"), changeFrequency: "monthly", priority: 0.7 },
    { url: `${siteUrl}/calm-now/stop-technique`, lastModified: new Date("2026-10-31"), changeFrequency: "monthly", priority: 0.7 },
    { url: `${siteUrl}/calm-now/tipp-technique`, lastModified: new Date("2026-10-31"), changeFrequency: "monthly", priority: 0.7 },
    { url: `${siteUrl}/calm-now/feelings-wheel`, lastModified: new Date("2026-10-31"), changeFrequency: "monthly", priority: 0.7 },
    { url: `${siteUrl}/calm-now/safety-plan`, lastModified: new Date("2026-10-31"), changeFrequency: "monthly", priority: 0.7 },
    { url: `${siteUrl}/calm-now/thought-record`, lastModified: new Date("2026-10-31"), changeFrequency: "monthly", priority: 0.7 },
    { url: `${siteUrl}/calm-now/muscle-relaxation`, lastModified: new Date("2026-10-31"), changeFrequency: "monthly", priority: 0.7 },
    { url: `${siteUrl}/patient-testimonials`, lastModified: new Date("2026-08-19"), changeFrequency: "monthly", priority: 0.8 },

    {
      url: `${siteUrl}/anxiety`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.95,
    },

    {
      url: `${siteUrl}/anxiety/np`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.9,
    },

    {
      url: `${siteUrl}/screening`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.9,
    },

    {
      url: `${siteUrl}/conditions`,
      lastModified,
      changeFrequency: "weekly",
      priority: 0.9,
    },

    {
      url: `${siteUrl}/privacy-policy`,
      lastModified,
      changeFrequency: "yearly",
      priority: 0.3,
    },

    {
      url: `${siteUrl}/medical-disclaimer`,
      lastModified,
      changeFrequency: "yearly",
      priority: 0.3,
    },

    {
      url: `${siteUrl}/nepalese-abroad`,
      lastModified: new Date("2026-09-24"),
      changeFrequency: "monthly",
      priority: 0.85,
    },
    {
      url: `${siteUrl}/ne/bideshma-nepali`,
      lastModified: new Date("2026-10-03"),
      changeFrequency: "monthly",
      priority: 0.85,
    },

    {
      url: `${siteUrl}/expatriates-in-nepal`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.8,
    },

    {
      url: `${siteUrl}/english-speaking-psychiatrist`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.8,
    },

    {
      url: `${siteUrl}/tourists-in-nepal`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.8,
    },

    { url: `${siteUrl}/couple-relationship-counseling`, lastModified: new Date("2026-08-05"), changeFrequency: "monthly", priority: 0.85 },
    { url: `${siteUrl}/child-adolescent-psychiatry`, lastModified: new Date("2026-08-05"), changeFrequency: "monthly", priority: 0.85 },
    { url: `${siteUrl}/iq-psychological-testing`, lastModified: new Date("2026-08-05"), changeFrequency: "monthly", priority: 0.8 },
    { url: `${siteUrl}/medical-fitness-certificate`, lastModified: new Date("2026-08-05"), changeFrequency: "monthly", priority: 0.8 },
    { url: `${siteUrl}/female-counselor-kathmandu`, lastModified: new Date("2026-08-05"), changeFrequency: "monthly", priority: 0.75 },
    { url: `${siteUrl}/psychiatrist-and-therapist-kathmandu`, lastModified: new Date("2026-10-17"), changeFrequency: "monthly", priority: 0.85 },
    { url: `${siteUrl}/cbt-therapist-kathmandu`, lastModified: new Date("2026-09-24"), changeFrequency: "monthly", priority: 0.8 },
    { url: `${siteUrl}/erp-therapy-ocd`, lastModified: new Date("2026-09-24"), changeFrequency: "monthly", priority: 0.8 },
    { url: `${siteUrl}/addiction-treatment-kathmandu`, lastModified: new Date("2026-08-07"), changeFrequency: "monthly", priority: 0.85 },
    { url: `${siteUrl}/psychology-internship-nepal`, lastModified: new Date("2026-08-06"), changeFrequency: "monthly", priority: 0.6 },
    { url: `${siteUrl}/psychiatrist-fee-nepal`, lastModified: new Date("2026-08-07"), changeFrequency: "monthly", priority: 0.85 },
    { url: `${siteUrl}/psychiatric-hospital-vs-clinic-kathmandu`, lastModified: new Date("2026-08-07"), changeFrequency: "monthly", priority: 0.75 },
    { url: `${siteUrl}/relationship-counselling-kathmandu`, lastModified: new Date("2026-08-07"), changeFrequency: "monthly", priority: 0.8 },
    { url: `${siteUrl}/stress-anger-management-kathmandu`, lastModified: new Date("2026-08-07"), changeFrequency: "monthly", priority: 0.8 },
    { url: `${siteUrl}/how-to-control-your-mind-nepal`, lastModified: new Date("2026-08-07"), changeFrequency: "monthly", priority: 0.75 },
    { url: `${siteUrl}/psychiatry-clinic-kathmandu`, lastModified: new Date("2026-08-07"), changeFrequency: "monthly", priority: 0.85 },
    { url: `${siteUrl}/psychiatrist-kalanki-nagarjun-kathmandu`, lastModified: new Date("2026-12-22"), changeFrequency: "monthly", priority: 0.85 },
    { url: `${siteUrl}/medications`, lastModified: new Date("2026-08-07"), changeFrequency: "monthly", priority: 0.75 },
    { url: `${siteUrl}/about`, lastModified: new Date("2026-08-07"), changeFrequency: "monthly", priority: 0.7 },
    { url: `${siteUrl}/medication-review-second-opinion-nepal`, lastModified: new Date("2026-08-14"), changeFrequency: "monthly", priority: 0.8 },
    { url: `${siteUrl}/psychiatric-medication-side-effects`, lastModified: new Date("2026-08-14"), changeFrequency: "monthly", priority: 0.8 },
    { url: `${siteUrl}/returning-to-nepal-after-abroad`, lastModified: new Date("2026-08-14"), changeFrequency: "monthly", priority: 0.8 },
    { url: `${siteUrl}/corporate-mental-health-partner-nepal`, lastModified: new Date("2026-08-14"), changeFrequency: "monthly", priority: 0.7 },
    { url: `${siteUrl}/depression-treatment-kathmandu`, lastModified: new Date("2026-09-24"), changeFrequency: "monthly", priority: 0.9 },
    { url: `${siteUrl}/panic-attack-treatment-kathmandu`, lastModified: new Date("2026-09-24"), changeFrequency: "monthly", priority: 0.85 },
    { url: `${siteUrl}/adhd-treatment-kathmandu`, lastModified: new Date("2026-08-21"), changeFrequency: "monthly", priority: 0.85 },
    { url: `${siteUrl}/bipolar-disorder-treatment-kathmandu`, lastModified: new Date("2026-08-21"), changeFrequency: "monthly", priority: 0.85 },
    { url: `${siteUrl}/schizophrenia-treatment-kathmandu`, lastModified: new Date("2026-08-21"), changeFrequency: "monthly", priority: 0.85 },
    { url: `${siteUrl}/psychosis-treatment-kathmandu`, lastModified: new Date("2026-08-21"), changeFrequency: "monthly", priority: 0.85 },
    { url: `${siteUrl}/sleep-problems-treatment-nepal`, lastModified: new Date("2026-09-24"), changeFrequency: "monthly", priority: 0.85 },

    {
      url: `${siteUrl}/counselling-in-nepal`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.85,
    },

    {
      url: `${siteUrl}/resources`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    { url: `${siteUrl}/community-mental-health-programs`, lastModified: new Date("2026-07-29"), changeFrequency: "monthly", priority: 0.8 },
    { url: `${siteUrl}/home-visit-psychiatrist-nepal`, lastModified: new Date("2026-07-29"), changeFrequency: "monthly", priority: 0.85 },

    {
      url: `${siteUrl}/blog`,
      lastModified,
      changeFrequency: "monthly",
      priority: 0.7,
    },
  ];

  const countryRoutes: MetadataRoute.Sitemap = abroadGuides
    .filter((guide) => guide.slug !== "japan" && countryExtras[guide.slug])
    .map((guide) => ({
      url: `${siteUrl}/nepali-psychiatrist/${guide.slug}`,
      lastModified: new Date("2026-10-29"),
      changeFrequency: "monthly" as const,
      priority: 0.8,
    }));

  const articleRoutes: MetadataRoute.Sitemap = docArticles.map((article) => ({
    url: `${siteUrl}/knowledge/${article.slug}`,
    lastModified: knowledgeDates[article.slug]?.modified ?? lastModified,
    changeFrequency: "monthly",
    priority: 0.75,
  }));

  const regionRoutes: MetadataRoute.Sitemap = regions.map((region) => ({
    url: `${siteUrl}/nepalese-abroad/${region.slug}`,
    lastModified: new Date("2026-09-24"),
    changeFrequency: "monthly",
    priority: 0.85,
  }));

  const nepaliRegionRoutes: MetadataRoute.Sitemap = regions.map((region) => ({
    url: `${siteUrl}/ne/bideshma-nepali/${region.slug}`,
    lastModified: new Date("2026-10-03"),
    changeFrequency: "monthly",
    priority: 0.82,
  }));

  const conditionRoutes: MetadataRoute.Sitemap = conditions.map((condition) => ({
    url: `${siteUrl}/conditions/${condition.slug}`,
    lastModified,
    changeFrequency: "monthly",
    priority: 0.8,
  }));

  const screeningRoutes: MetadataRoute.Sitemap = screeningTools.map((tool) => ({
    url: `${siteUrl}/screening/${tool.id}`,
    lastModified,
    changeFrequency: "monthly",
    priority: 0.85,
  }));

  const resourceRoutes: MetadataRoute.Sitemap = resources.map((resource) => ({
    url: `${siteUrl}/resources/${resource.slug}`,
    lastModified,
    changeFrequency: "monthly",
    priority: 0.75,
  }));

  const nepaliResourceRoutes: MetadataRoute.Sitemap = [
    { url: `${siteUrl}/ne/resources`, lastModified, changeFrequency: "monthly", priority: 0.8 },
    ...nepaliResources.map((resource) => ({
      url: `${siteUrl}/ne/resources/${resource.slug}`,
      lastModified,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
  ];

  const nepaliConditionRoutes: MetadataRoute.Sitemap = [
    { url: `${siteUrl}/ne/conditions`, lastModified, changeFrequency: "monthly", priority: 0.8 },
    ...nepaliConditions.map((c) => ({
      url: `${siteUrl}/ne/conditions/${c.slug}`,
      lastModified,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
  ];

  const nepaliServiceRoutes: MetadataRoute.Sitemap = [
    { url: `${siteUrl}/ne/services`, lastModified, changeFrequency: "monthly", priority: 0.8 },
    ...nepaliServices.map((x) => ({
      url: `${siteUrl}/ne/services/${x.slug}`,
      lastModified,
      changeFrequency: "monthly" as const,
      priority: 0.7,
    })),
  ];

  const localAreaRoutes: MetadataRoute.Sitemap = [
    { url: `${siteUrl}/psychiatrist-near`, lastModified, changeFrequency: "monthly", priority: 0.8 },
    { url: `${siteUrl}/how-to-reach-dr-kharel-clinic`, lastModified, changeFrequency: "monthly", priority: 0.8 },
    ...localAreas.map((a) => ({ url: `${siteUrl}/psychiatrist-near/${a.slug}`, lastModified, changeFrequency: "monthly" as const, priority: 0.7 })),
  ];

  const nepaliScreeningRoutes: MetadataRoute.Sitemap = [
    { url: `${siteUrl}/ne/calm-now`, lastModified, changeFrequency: "monthly", priority: 0.8 },
    ...["breathing-exercise", "grounding-5-4-3-2-1", "stop-technique", "tipp-technique", "feelings-wheel", "muscle-relaxation", "thought-record", "safety-plan"].map((s) => ({ url: `${siteUrl}/ne/calm-now/${s}`, lastModified, changeFrequency: "monthly" as const, priority: 0.7 })),
    { url: `${siteUrl}/ne/screening`, lastModified, changeFrequency: "monthly", priority: 0.8 },
    ...screeningToolList.map((t) => ({ url: `${siteUrl}/ne/screening/${t.id}`, lastModified, changeFrequency: "monthly" as const, priority: 0.7 })),
  ];

  const blogRoutes: MetadataRoute.Sitemap = supportingArticles.filter((article) => !blogCanonicalOverrides[article.slug]).map((article) => ({
    url: `${siteUrl}/blog/${article.slug}`,
    lastModified: articleDates[article.slug]?.modified ?? new Date("2026-08-05"),
    changeFrequency: "monthly",
    priority: 0.75,
  }));

  const medicationRoutes: MetadataRoute.Sitemap = medications.map((med) => ({
    url: `${siteUrl}/medications/${med.slug}`,
    lastModified: new Date("2026-08-07"),
    changeFrequency: "monthly",
    priority: 0.7,
  }));

  const allRoutes: MetadataRoute.Sitemap = [
    ...staticRoutes,
    ...countryRoutes,
    ...articleRoutes,
    ...regionRoutes,
    ...nepaliRegionRoutes,
    ...conditionRoutes,
    ...screeningRoutes,
    ...resourceRoutes,
    ...nepaliResourceRoutes,
    ...nepaliConditionRoutes,
    ...nepaliServiceRoutes,
    ...localAreaRoutes,
    ...nepaliScreeningRoutes,
    ...blogRoutes,
    ...medicationRoutes,
  ];

  // Normalize every entry to the canonical trailing-slash form so crawlers
  // never spend a redirect hop resolving a sitemap URL.
  // hreflang alternates (xhtml:link) for every English/Nepali pair come from
  // app/data/translationPairs.ts, the same registry the page <head> tags use.
  return allRoutes.map((route) => {
    const url = withSlash(route.url);
    const path = url.replace(siteUrl, "");
    const languages = hreflangAlternatesAbsolute(path);
    const dates = getPageDates(path);
    return {
      ...route,
      url,
      // No date is better than a wrong one: fall back to none rather than the build date.
      lastModified: dates ? new Date(dates.modified) : undefined,
      ...(languages ? { alternates: { languages } } : {}),
    };
  });
}
