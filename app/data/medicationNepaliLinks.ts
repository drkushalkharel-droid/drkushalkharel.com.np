// English medication guide -> existing Nepali medication guide under /ne/resources/.
// These are cross-links only: each Nepali guide already has its own hreflang pair with an
// English /resources/ leaflet, so the guides are not paired a second time here.
export const nepaliMedicationGuide: Record<string, string> = {
  "ssris-explained": "antidepressant-ausadhi-margadarshan",
  "antipsychotic-medications-explained": "antipsychotic-ausadhi-margadarshan",
  "mood-stabilizers-lithium-explained": "mood-stabilizer-ausadhi-margadarshan",
  "benzodiazepines-explained": "benzodiazepine-ausadhi-margadarshan",
};

export const englishMedicationPage: Record<string, string> = Object.fromEntries(
  Object.entries(nepaliMedicationGuide).map(([en, ne]) => [ne, en]),
);
