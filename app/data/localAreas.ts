// Places around Kalanki, west Kathmandu, that people search from. Directions are deliberately
// general (a bearing from Kalanki, no travel times or bus numbers) because traffic and routes
// change; the pages send people to Google Maps and the clinic phone for live directions.
// TODO(Dr. Kharel): confirm the bearings, add the landmarks and transport you actually recommend.

export type LocalArea = {
  slug: string;
  name: string;
  bearing: string; // where it sits relative to Kalanki
  about: string; // one plain, checkable fact about the place
};

export const clinicAddress = "Kalanki-14, Near Malpot Road, near Kalanki Bhatbhateni Supermarket, Kathmandu 44600, Nepal";
export const clinicHours = "Sunday–Friday 8:00 AM–10:00 PM, Saturday 10:00 AM–4:00 PM";
export const mapsUrl = "https://maps.app.goo.gl/2t5B2EqgDKYMRLE48";

export const localAreas: LocalArea[] = [
  { slug: "kirtipur", name: "Kirtipur", bearing: "south-west of Kalanki", about: "Kirtipur is home to Tribhuvan University's central campus, so many students and staff live in the area." },
  { slug: "balkhu", name: "Balkhu", bearing: "south-east of Kalanki, on the Ring Road side of the city", about: "Balkhu is a busy junction used by students and renters travelling between Kirtipur and the rest of Kathmandu." },
  { slug: "sitapaila", name: "Sitapaila", bearing: "north of Kalanki, along the western Ring Road", about: "Sitapaila is a residential and commuter area on the western Ring Road." },
  { slug: "swoyambhu", name: "Swoyambhu (Swayambhu)", bearing: "north-east of Kalanki", about: "Swoyambhu is the area around the Swayambhunath stupa in west Kathmandu." },
  { slug: "kuleshwor", name: "Kuleshwor", bearing: "east of Kalanki, towards the city centre", about: "Kuleshwor is a dense residential and commercial area in south-west Kathmandu." },
  { slug: "kalimati", name: "Kalimati", bearing: "east of Kalanki, closer to the city centre", about: "Kalimati is known for its large fruit and vegetable market." },
  { slug: "balaju", name: "Balaju", bearing: "north of Kalanki", about: "Balaju is a residential area known for its industrial estate and water garden." },
  { slug: "dallu", name: "Dallu", bearing: "north-east of Kalanki, near Swoyambhu", about: "Dallu is a residential area close to Swoyambhu." },
  { slug: "naikap", name: "Naikap", bearing: "west of Kalanki, on the highway out of the valley", about: "Naikap lies on the western road leaving Kathmandu." },
  { slug: "thankot", name: "Thankot", bearing: "west of Kalanki, at the western edge of the valley", about: "Thankot is a gateway town on the highway leaving Kathmandu to the west." },
  { slug: "chandragiri", name: "Chandragiri", bearing: "west and south-west of Kalanki", about: "Chandragiri is a municipality on the western side of the valley." },
  { slug: "nagarjun", name: "Nagarjun", bearing: "north-west of Kalanki", about: "Nagarjun is the municipality on the north-western edge of Kathmandu." },
];

export function getLocalArea(slug: string): LocalArea | undefined {
  return localAreas.find((a) => a.slug === slug);
}

export function areaFaqs(a: LocalArea): { question: string; answer: string }[] {
  return [
    {
      question: `Is there a psychiatrist near ${a.name}?`,
      answer: `Dr. Kushal Kharel's clinic is in Kalanki-14, ${a.bearing}. He is a Nepal Medical Council-registered Consultant Psychiatrist (MD Psychiatry, #27199) and sees patients in person and by video.`,
    },
    {
      question: `How do I get from ${a.name} to the clinic?`,
      answer: `Search "Dr. Kushal Kharel Psychiatrist Clinic Kalanki" on Google Maps for the live route from ${a.name}. The clinic is near Malpot Road, close to Kalanki Bhatbhateni Supermarket, and roadside parking is available nearby. If you are unsure, call +977 9861800547 and the clinic will guide you.`,
    },
    {
      question: `Can I have a consultation from ${a.name} without travelling?`,
      answer: `Yes. Online consultation by Google Meet or WhatsApp video is available in Nepali or English, so you can see Dr. Kharel from home. Many people start online and visit the clinic later, or the other way round.`,
    },
  ];
}
