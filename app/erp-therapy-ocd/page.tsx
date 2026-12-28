import type { Metadata } from "next";
import { hreflangAlternates } from "../data/translationPairs";
import { Repeat } from "lucide-react";
import { getAudiencePage } from "../data/audiences";
import AudienceLandingPage from "../components/AudienceLandingPage";
import { metaFor } from "../lib/seoText";

const siteUrl = "https://drkushalkharel.com.np";
const page = getAudiencePage("erp-therapy-ocd")!;
const meta = metaFor("/erp-therapy-ocd/", { title: page.title, description: page.shortDescription });


export const metadata: Metadata = {
  title: meta.title,
  description: meta.description,
  alternates: {
    canonical: "/erp-therapy-ocd/", languages: hreflangAlternates("/erp-therapy-ocd/"),
  },
  keywords: page.searchTerms,
  openGraph: {
    title: meta.title,
    description: meta.description,
    url: `${siteUrl}/erp-therapy-ocd`,
    siteName: "Dr. Kushal Kharel Psychiatrist Clinic",
    images: [{ url: "/images/doctor.png", width: 1200, height: 630 }],
    type: "article",
  },
};

export default function ErpTherapyOcdPage() {
  return <AudienceLandingPage page={page} icon={Repeat} />;
}
