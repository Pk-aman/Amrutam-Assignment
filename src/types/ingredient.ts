export interface Ingredient {
  id: string;
  name: string;
  scientificName: string;
  sanskritName: string;
  icon: string;
  description: string;
  image?: string | null;
  status: "Active" | "Inactive";

  // Why to use
  whyToUse: string[];

  // Prakriti Impact
  vata: string;
  kapha: string;
  pitta: string;
  vataReason: string;
  kaphaReason: string;
  pittaReason: string;

  // Benefits
  benefits: BenefitItem[];

  // Ayurvedic Properties
  rasa: string;
  veerya: string;
  guna: string;
  vipaka: string;

  // Important Formulations
  importantFormulations: FormulationItem[];

  // Therapeutic Uses
  therapeuticUses: string[];

  // Plant Parts
  plantParts: PlantPartItem[];

  // Other Info
  bestCombinedWith: string;
  geographicalLocations: string;

  // Metadata
  createdAt: string;
  updatedAt: string;
}

export interface BenefitItem {
  text: string;
  emoji: string;
}

export interface FormulationItem {
  name: string;
  icon?: string | null;
}

export interface PlantPartItem {
  type: string;
  description: string;
}
