import type { Metadata } from "next";
import { hreflangAlternates } from "../data/translationPairs";
import { Stethoscope } from "lucide-react";
import { getAudiencePage } from "../data/audiences";
import AudienceLandingPage from "../components/AudienceLandingPage";
import { metaFor } from "../lib/seoText";

const siteUrl = "https://drkushalkharel.com.np";
const page = getAudiencePage("psychiatrist-kalanki-nagarjun-kathmandu")!;
const meta = metaFor("/psychiatrist-kalanki-nagarjun-kathmandu/", { title: page.title, description: page.shortDescription });


export const metadata: Metadata = {
  title: meta.title,
  description: meta.description,
  alternates: {
    canonical: "/psychiatrist-kalanki-nagarjun-kathmandu/", languages: hreflangAlternates("/psychiatrist-kalanki-nagarjun-kathmandu/"),
  },
  keywords: page.searchTerms,
  openGraph: {
    title: meta.title,
    description: meta.description,
    url: `${siteUrl}/psychiatrist-kalanki-nagarjun-kathmandu`,
    siteName: "Dr. Kushal Kharel",
    images: [{ url: "/images/doctor.png", width: 1200, height: 630 }],
    type: "article",
  },
};

export default function PsychiatristKalankiNagarjunPage() {
  return (
    <>
      <AudienceLandingPage page={page} icon={Stethoscope} />
    </>
  );
}
