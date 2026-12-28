import type { Metadata } from "next";
import { hreflangAlternates } from "../data/translationPairs";
import { AlertCircle } from "lucide-react";
import { getAudiencePage } from "../data/audiences";
import AudienceLandingPage from "../components/AudienceLandingPage";
import { metaFor } from "../lib/seoText";

const siteUrl = "https://drkushalkharel.com.np";
const page = getAudiencePage("psychosis-treatment-kathmandu")!;
const meta = metaFor("/psychosis-treatment-kathmandu/", { title: page.title, description: page.shortDescription });


export const metadata: Metadata = {
  title: meta.title,
  description: meta.description,
  alternates: {
    canonical: "/psychosis-treatment-kathmandu/", languages: hreflangAlternates("/psychosis-treatment-kathmandu/"),
  },
  keywords: page.searchTerms,
  openGraph: {
    title: meta.title,
    description: meta.description,
    url: `${siteUrl}/psychosis-treatment-kathmandu`,
    siteName: "Dr. Kushal Kharel Psychiatrist Clinic",
    images: [{ url: "/images/doctor.png", width: 1200, height: 630 }],
    type: "article",
  },
};

export default function PsychosisTreatmentKathmanduPage() {
  return <AudienceLandingPage page={page} icon={AlertCircle} />;
}
