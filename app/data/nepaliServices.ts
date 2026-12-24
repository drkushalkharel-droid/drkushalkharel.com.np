import { nepaliServicesA } from "./nepaliServicesA";
import { nepaliServicesB } from "./nepaliServicesB";
import { nepaliServicesC } from "./nepaliServicesC";

// Short Nepali versions of the clinic and service pages.
export type NepaliService = {
  enPath: string; // e.g. "/psychiatrist-fee-nepal/"
  slug: string;
  title: string;
  quick: string;
  points: string[];
  faqs: [string, string][];
};

export const nepaliServices: NepaliService[] = [...nepaliServicesA, ...nepaliServicesB, ...nepaliServicesC];

export function getNepaliService(slug: string): NepaliService | undefined {
  return nepaliServices.find((s) => s.slug === slug);
}

const DOCTOR_LINE = " डा. कुशल खरेलबाट।";

export function nepaliServiceMetaTitle(s: NepaliService): string {
  let t = s.title;
  if ([...t].length > 47) t = t.replace(/\s*\(.*?\)\s*/g, " ").trim();
  if ([...t].length > 47) t = [...t].slice(0, 47).join("").trim();
  return t;
}

export function nepaliServiceMetaDescription(s: NepaliService): string {
  let d = s.quick;
  if ([...d].length < 120) d = `${d}${DOCTOR_LINE}`;
  if ([...d].length < 120) d = `${d} फोन: +977 9861800547।`;
  if ([...d].length > 155) {
    const cut = [...d].slice(0, 154).join("");
    const sp = cut.lastIndexOf(" ");
    d = `${cut.slice(0, sp > 100 ? sp : cut.length).replace(/[,।\s]+$/, "")}…`;
  }
  return d;
}
