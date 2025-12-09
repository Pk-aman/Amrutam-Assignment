// types/addIngredient.ts
export interface GeneralInformationData {
    ingredientName: string;
    scientificName: string;
    sanskritName: string;
    description: string;
    image: File | null;
  }
  
  export interface BenefitsData {
    whyToUse: string[];
    vata: string;
    kapha: string;
    pitta: string;
    vataReason: string;
    kaphaReason: string;
    pittaReason: string;
    benefits: string[];
  }
  
  export interface PropertiesData {
    rasa: string;
    veerya: string;
    guna: string;
    vipaka: string;
    importantFormulations: Array<{ icon: File | null; name: string }>;
    therapeuticUses: string[];
  }
  
  export interface OtherData {
    plantParts: Array<{ type: string; description: string }>;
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
  
  export interface PlantPart {
    type: string;
    description: string;
  }
  
  export interface Formulation {
    icon: File | null;
    name: string;
  }
  