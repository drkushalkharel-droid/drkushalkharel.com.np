import type { Metadata } from "next";
import { hreflangAlternates } from "../data/translationPairs";
import { Focus } from "lucide-react";
import { getAudiencePage } from "../data/audiences";
import AudienceLandingPage from "../components/AudienceLandingPage";
import { metaFor } from "../lib/seoText";

const siteUrl = "https://drkushalkharel.com.np";
const page = getAudiencePage("adhd-treatment-kathmandu")!;
const meta = metaFor("/adhd-treatment-kathmandu/", { title: page.title, description: page.shortDescription });


export const metadata: Metadata = {
  title: meta.title,
  description: meta.description,
  alternates: {
    canonical: "/adhd-treatment-kathmandu/", languages: hreflangAlternates("/adhd-treatment-kathmandu/"),
  },
  keywords: page.searchTerms,
  openGraph: {
    title: meta.title,
    description: meta.description,
    url: `${siteUrl}/adhd-treatment-kathmandu`,
    siteName: "Dr. Kushal Kharel Psychiatrist Clinic",
    images: [{ url: "/images/doctor.png", width: 1200, height: 630 }],
    type: "article",
  },
};

export default function AdhdTreatmentKathmanduPage() {
  return <AudienceLandingPage page={page} icon={Focus} />;
}
