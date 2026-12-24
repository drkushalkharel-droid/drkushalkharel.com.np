import type { Metadata } from "next";
import RedirectNotice from "../components/RedirectNotice";

// Merged into /nepalese-abroad/. Cloudflare sends the 301 (see redirects/cloudflare-redirects.csv); this stub is
// the noindex fallback where that redirect is not deployed.
const destination = "/nepalese-abroad/";

export const metadata: Metadata = {
  title: "Psychiatrist for Nepalis living abroad — page moved",
  alternates: { canonical: destination },
  robots: { index: false, follow: true },
};

export default function Page() {
  return <RedirectNotice to={destination} label="Online psychiatrist for Nepalis living abroad" />;
}
