// Groups the article categories into the topics shown on /knowledge/.
export const knowledgeTopics: { id: string; label: string; categories: string[] }[] = [
  { id: "crisis", label: "Suicide prevention", categories: ["Suicide Prevention"] },
  { id: "anxiety", label: "Anxiety, OCD and trauma", categories: ["Anxiety", "Anxiety Treatment", "Anxiety Disorders", "OCD", "Trauma & PTSD", "Disaster Mental Health"] },
  { id: "mood", label: "Depression, mood and grief", categories: ["Depression", "Depression Treatment", "Mood Disorders", "Grief & Loss"] },
  { id: "addiction", label: "Addiction", categories: ["Addiction", "Addiction Treatment", "Digital Wellbeing"] },
  { id: "family", label: "Children, family and relationships", categories: ["Child & Adolescent", "Parenting", "Relationships & Family", "Caregiving"] },
  { id: "wellbeing", label: "Sleep, stress and wellbeing", categories: ["Sleep", "Sleep Disorders", "Stress", "Stress Management", "Workplace", "Anger & Irritability", "Wellness", "Mental Wellness", "Resilience", "Student & Career", "Personality & Perfectionism"] },
  { id: "treatment", label: "Getting help and treatment", categories: ["Getting Treatment", "Clinic & Services", "Services", "Therapy", "Online Consultation", "Nepalis Abroad", "Nepalese Abroad", "Public Health"] },
  // Anything not listed above also lands here, so a new category is never hidden.
  { id: "other", label: "Other conditions and life stages", categories: [] },
];

// Articles whose category is too broad to place them well.
const slugTopics: Record<string, string> = {
  "obsessive-compulsive-disorder": "anxiety",
  ptsd: "anxiety",
  "bipolar-disorder": "mood",
  "alcohol-dependence-syndrome": "addiction",
  insomnia: "wellbeing",
};

export function topicFor(href: string, category: string) {
  const slug = href.replace(/\/$/, "").split("/").pop() ?? "";
  return slugTopics[slug] ?? knowledgeTopics.find((topic) => topic.categories.includes(category))?.id ?? "other";
}
