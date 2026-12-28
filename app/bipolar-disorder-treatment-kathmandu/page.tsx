import type { Metadata } from "next";
import { hreflangAlternates } from "../data/translationPairs";
import { Activity } from "lucide-react";
import { getAudiencePage } from "../data/audiences";
import AudienceLandingPage from "../components/AudienceLandingPage";
import { metaFor } from "../lib/seoText";

const siteUrl = "https://drkushalkharel.com.np";
const page = getAudiencePage("bipolar-disorder-treatment-kathmandu")!;
const meta = metaFor("/bipolar-disorder-treatment-kathmandu/", { title: page.title, description: page.shortDescription });


export const metadata: Metadata = {
  title: meta.title,
  description: meta.description,
  alternates: {
    canonical: "/bipolar-disorder-treatment-kathmandu/", languages: hreflangAlternates("/bipolar-disorder-treatment-kathmandu/"),
  },
  keywords: page.searchTerms,
  openGraph: {
    title: meta.title,
    description: meta.description,
    url: `${siteUrl}/bipolar-disorder-treatment-kathmandu`,
    siteName: "Dr. Kushal Kharel Psychiatrist Clinic",
    images: [{ url: "/images/doctor.png", width: 1200, height: 630 }],
    type: "article",
  },
};

export default function BipolarDisorderTreatmentKathmanduPage() {
  return <AudienceLandingPage page={page} icon={Activity} />;
}
