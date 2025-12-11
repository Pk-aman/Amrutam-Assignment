export interface GeneralInformationData {
  ingredientName: string;
  scientificName: string;
  sanskritName: string;
  description: string;
  image: File | null;
}

export interface BenefitItem {
  text: string;
  emoji: string;
}

export interface BenefitsData {
  whyToUse: string[];
  vata: string;
  kapha: string;
  pitta: string;
  vataReason: string;
  kaphaReason: string;
  pittaReason: string;
  benefits: BenefitItem[];
}

export interface Formulation {
  icon: File | null;
  name: string;
}

export interface PropertiesData {
  rasa: string;
  veerya: string;
  guna: string;
  vipaka: string;
  importantFormulations: Formulation[];
  therapeuticUses: string[];
}

export interface PlantPart {
  type: string;
  description: string;
}

export interface OtherData {
  plantParts: PlantPart[];
  bestCombinedWith: string;
  geographicalLocations: string;
}

export interface FormData {
  generalInformation?: GeneralInformationData;
  benefits?: BenefitsData;
  properties?: PropertiesData;
  other?: OtherData;
}

export interface Step {
  id: number;
  label: string;
}
