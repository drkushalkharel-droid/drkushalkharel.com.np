// Places around Kalanki, west Kathmandu, that people search from.
// roadKm and freeFlowMinutes come from OpenStreetMap routing (Nominatim place centre -> OSRM driving
// route to the clinic's map pin, Dec 2026). They are approximations from the centre of each area and
// ignore traffic; the pages say so and send people to Google Maps for live directions.
// TODO(Dr. Kharel): confirm the bearings, add the landmarks and transport you actually recommend.

export type LocalArea = {
  slug: string;
  name: string;
  bearing: string; // where it sits relative to Kalanki
  about: string; // one plain, checkable fact about the place
  roadKm: number; // approximate driving distance from the area centre to the clinic
  freeFlowMinutes: number; // driving time with no traffic
};

export const clinicAddress = "Kalanki-14, Near Malpot Road, near Kalanki Bhatbhateni Supermarket, Kathmandu 44600, Nepal";
export const clinicHours = "Sunday–Friday 8:00 AM–10:00 PM, Saturday 10:00 AM–4:00 PM";
export const mapsUrl = "https://maps.app.goo.gl/2t5B2EqgDKYMRLE48";

export const localAreas: LocalArea[] = [
  { slug: "kirtipur", name: "Kirtipur", bearing: "south-west of Kalanki", about: "Kirtipur is home to Tribhuvan University's central campus, so many students and staff live in the area.", roadKm: 2.7, freeFlowMinutes: 9 },
  { slug: "balkhu", name: "Balkhu", bearing: "south-east of Kalanki, on the Ring Road side of the city", about: "Balkhu is a busy junction used by students and renters travelling between Kirtipur and the rest of Kathmandu.", roadKm: 2.2, freeFlowMinutes: 3 },
  { slug: "sitapaila", name: "Sitapaila", bearing: "north of Kalanki, along the western Ring Road", about: "Sitapaila is a residential and commuter area on the western Ring Road.", roadKm: 2.8, freeFlowMinutes: 3 },
  { slug: "swoyambhu", name: "Swoyambhu (Swayambhu)", bearing: "north-east of Kalanki", about: "Swoyambhu is the area around the Swayambhunath stupa in west Kathmandu.", roadKm: 4.6, freeFlowMinutes: 5 },
  { slug: "kuleshwor", name: "Kuleshwor", bearing: "east of Kalanki, towards the city centre", about: "Kuleshwor is a dense residential and commercial area in south-west Kathmandu.", roadKm: 2.8, freeFlowMinutes: 4 },
  { slug: "kalimati", name: "Kalimati", bearing: "east of Kalanki, closer to the city centre", about: "Kalimati is known for its large fruit and vegetable market.", roadKm: 2.7, freeFlowMinutes: 5 },
  { slug: "balaju", name: "Balaju", bearing: "north of Kalanki", about: "Balaju is a residential area known for its industrial estate and water garden.", roadKm: 5.6, freeFlowMinutes: 6 },
  { slug: "dallu", name: "Dallu", bearing: "north-east of Kalanki, near Swoyambhu", about: "Dallu is a residential area close to Swoyambhu.", roadKm: 4.6, freeFlowMinutes: 5 },
  { slug: "naikap", name: "Naikap", bearing: "west of Kalanki, on the highway out of the valley", about: "Naikap lies on the western road leaving Kathmandu.", roadKm: 1.9, freeFlowMinutes: 5 },
  { slug: "thankot", name: "Thankot", bearing: "west of Kalanki, at the western edge of the valley", about: "Thankot is a gateway town on the highway leaving Kathmandu to the west.", roadKm: 7.2, freeFlowMinutes: 11 },
  { slug: "chandragiri", name: "Chandragiri", bearing: "west and south-west of Kalanki", about: "Chandragiri is a municipality on the western side of the valley.", roadKm: 4.8, freeFlowMinutes: 8 },
  { slug: "nagarjun", name: "Nagarjun", bearing: "north-west of Kalanki", about: "Nagarjun is the municipality on the north-western edge of Kathmandu.", roadKm: 3.9, freeFlowMinutes: 5 },
];

export function getLocalArea(slug: string): LocalArea | undefined {
  return localAreas.find((a) => a.slug === slug);
}

export function travelSummary(a: LocalArea): string {
  const peak = Math.max(10, a.freeFlowMinutes * 3);
  return `About ${a.roadKm} km by road from the centre of ${a.name.replace(/\s*\(.*?\)/, "")}. By car or motorbike that is roughly ${Math.max(5, a.freeFlowMinutes)} minutes when roads are clear and up to ${peak} minutes in morning or evening traffic.`;
}

export function areaFaqs(a: LocalArea): { question: string; answer: string }[] {
  return [
    {
      question: `Is there a psychiatrist near ${a.name}?`,
      answer: `Dr. Kushal Kharel's clinic is in Kalanki-14, ${a.bearing}. He is a Nepal Medical Council-registered Consultant Psychiatrist (MD Psychiatry, #27199) and sees patients in person and by video.`,
    },
    {
      question: `How do I get from ${a.name} to the clinic?`,
      answer: `${travelSummary(a)} Search "Dr. Kushal Kharel Psychiatrist Clinic Kalanki" on Google Maps for the live route from ${a.name}. The clinic is near Malpot Road, close to Kalanki Bhatbhateni Supermarket, and roadside parking is available nearby. If you are unsure, call +977 9861800547 and the clinic will guide you.`,
    },
    {
      question: `Can I have a consultation from ${a.name} without travelling?`,
      answer: `Yes. Online consultation by Google Meet or WhatsApp video is available in Nepali or English, so you can see Dr. Kharel from home. Many people start online and visit the clinic later, or the other way round.`,
    },
  ];
}
