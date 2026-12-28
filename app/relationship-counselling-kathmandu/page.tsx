import type { Metadata } from "next";
import { hreflangAlternates } from "../data/translationPairs";
import { HeartHandshake } from "lucide-react";
import { getAudiencePage } from "../data/audiences";
import AudienceLandingPage from "../components/AudienceLandingPage";
import { metaFor } from "../lib/seoText";

const siteUrl = "https://drkushalkharel.com.np";
const page = getAudiencePage("relationship-counselling-kathmandu")!;
const meta = metaFor("/relationship-counselling-kathmandu/", { title: page.title, description: page.shortDescription });


export const metadata: Metadata = {
  title: meta.title,
  description: meta.description,
  alternates: {
    canonical: "/relationship-counselling-kathmandu/", languages: hreflangAlternates("/relationship-counselling-kathmandu/"),
  },
  keywords: page.searchTerms,
  openGraph: {
    title: meta.title,
    description: meta.description,
    url: `${siteUrl}/relationship-counselling-kathmandu`,
    siteName: "Dr. Kushal Kharel Psychiatrist Clinic",
    images: [{ url: "/images/doctor.png", width: 1200, height: 630 }],
    type: "article",
  },
};

export default function RelationshipCounsellingKathmanduPage() {
  return <AudienceLandingPage page={page} icon={HeartHandshake} />;
}
