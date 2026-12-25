import type { Metadata } from "next";
import RedirectNotice from "../../components/RedirectNotice";

// Merged into the main Nepali overthinking guide. Cloudflare sends the 301 (see redirects/cloudflare-redirects.csv);
// this stub is the noindex fallback where that redirect is not deployed.
const destination = "/knowledge/dherai-sochne-overthinking-upchar-nepal/";

export const metadata: Metadata = {
  title: "धेरै सोच्ने बानी — पृष्ठ सारिएको छ",
  alternates: { canonical: destination },
  robots: { index: false, follow: true },
};

export default function Page() {
  return <RedirectNotice to={destination} label="धेरै सोच्ने बानी (Overthinking): कारण र उपचार" />;
}
