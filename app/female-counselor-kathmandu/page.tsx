import type { Metadata } from "next";
import { hreflangAlternates } from "../data/translationPairs";
import { UserCheck } from "lucide-react";
import { getAudiencePage } from "../data/audiences";
import AudienceLandingPage from "../components/AudienceLandingPage";
import { metaFor } from "../lib/seoText";

const siteUrl = "https://drkushalkharel.com.np";
const page = getAudiencePage("female-counselor-kathmandu")!;
const meta = metaFor("/female-counselor-kathmandu/", { title: page.title, description: page.shortDescription });


export const metadata: Metadata = {
  title: meta.title,
  description: meta.description,
  alternates: {
    canonical: "/female-counselor-kathmandu/", languages: hreflangAlternates("/female-counselor-kathmandu/"),
  },
  keywords: page.searchTerms,
  openGraph: {
    title: meta.title,
    description: meta.description,
    url: `${siteUrl}/female-counselor-kathmandu`,
    siteName: "Dr. Kushal Kharel Psychiatrist Clinic",
    images: [{ url: "/images/doctor.png", width: 1200, height: 630 }],
    type: "article",
  },
};

export default function FemaleCounselorKathmanduPage() {
  return <AudienceLandingPage page={page} icon={UserCheck} />;
}
