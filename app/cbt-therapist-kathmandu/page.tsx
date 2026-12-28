import type { Metadata } from "next";
import { hreflangAlternates } from "../data/translationPairs";
import { Brain } from "lucide-react";
import { getAudiencePage } from "../data/audiences";
import AudienceLandingPage from "../components/AudienceLandingPage";
import { metaFor } from "../lib/seoText";

const siteUrl = "https://drkushalkharel.com.np";
const page = getAudiencePage("cbt-therapist-kathmandu")!;
const meta = metaFor("/cbt-therapist-kathmandu/", { title: page.title, description: page.shortDescription });


export const metadata: Metadata = {
  title: meta.title,
  description: meta.description,
  alternates: {
    canonical: "/cbt-therapist-kathmandu/", languages: hreflangAlternates("/cbt-therapist-kathmandu/"),
  },
  keywords: page.searchTerms,
  openGraph: {
    title: meta.title,
    description: meta.description,
    url: `${siteUrl}/cbt-therapist-kathmandu`,
    siteName: "Dr. Kushal Kharel Psychiatrist Clinic",
    images: [{ url: "/images/doctor.png", width: 1200, height: 630 }],
    type: "article",
  },
};

export default function CbtTherapistKathmanduPage() {
  return <AudienceLandingPage page={page} icon={Brain} />;
}
