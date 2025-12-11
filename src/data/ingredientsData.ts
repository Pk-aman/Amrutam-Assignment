import type { Ingredient } from "../types/ingredient";

let ingredientsData: Ingredient[] = [
  {
    id: "1",
    name: "Khus Khus",
    scientificName: "Papaver somniferum",
    sanskritName: "Khasa",
    icon: "🌰",
    description:
      "A versatile herb that enhances fertility and aids in treating insomnia. It has a calming effect on the nervous system and is widely used in Ayurvedic medicine for its numerous health benefits.",
    image: null,
    status: "Active",
    whyToUse: [
      "Helps in improving sleep quality and treating insomnia",
      "Enhances fertility and reproductive health",
      "Rich in essential nutrients and minerals",
    ],
    vata: "Balanced",
    kapha: "Mildly increasing",
    pitta: "Balanced",
    vataReason: "Its oily nature helps balance Vata dosha",
    kaphaReason: "May slightly increase Kapha due to heavy properties",
    pittaReason: "Cooling properties help maintain Pitta balance",
    benefits: [
      { text: "Improves sleep quality and treats insomnia", emoji: "😴" },
      { text: "Boosts fertility and reproductive health", emoji: "❤️" },
      { text: "Rich source of essential minerals", emoji: "💪" },
    ],
    rasa: "Madhura (Sweet)",
    veerya: "Sheeta (Cold)",
    guna: "Guru (Heavy), Snigdha (Unctuous)",
    vipaka: "Madhura (Sweet)",
    importantFormulations: [
      { name: "Khus Khus Churna", icon: null },
      { name: "Fertility Tonic", icon: null },
    ],
    therapeuticUses: [
      "Insomnia and sleep disorders",
      "Fertility enhancement",
      "Nervous system disorders",
    ],
    plantParts: [
      {
        type: "Seeds",
        description: "Used for culinary and medicinal purposes",
      },
    ],
    bestCombinedWith: "Ashwagandha, Shatavari",
    geographicalLocations:
      "Native to Mediterranean region, cultivated in India",
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: "2",
    name: "Rakta Chandan",
    scientificName: "Pterocarpus santalinus",
    sanskritName: "Raktachandana",
    icon: "🌺",
    description:
      "Also known as Red Sandalwood, this herb is prized for its skin-enhancing properties. It has cooling effects and is extensively used in cosmetic and therapeutic applications.",
    image: null,
    status: "Active",
    whyToUse: [
      "Excellent for skin health and complexion",
      "Has cooling and anti-inflammatory properties",
      "Used in various cosmetic formulations",
    ],
    vata: "Balanced",
    kapha: "Balanced",
    pitta: "Mildly increasing",
    vataReason: "Its cooling properties help balance Vata",
    kaphaReason: "Neutral effect on Kapha dosha",
    pittaReason: "Significantly reduces Pitta due to cooling nature",
    benefits: [
      { text: "Enhances skin complexion and glow", emoji: "✨" },
      { text: "Reduces inflammation and skin irritation", emoji: "🌿" },
      { text: "Treats acne and blemishes", emoji: "😊" },
    ],
    rasa: "Tikta (Bitter), Madhura (Sweet)",
    veerya: "Sheeta (Cold)",
    guna: "Laghu (Light), Ruksha (Dry)",
    vipaka: "Katu (Pungent)",
    importantFormulations: [
      { name: "Rakta Chandan Lepa", icon: null },
      { name: "Skin Care Cream", icon: null },
    ],
    therapeuticUses: [
      "Skin diseases and disorders",
      "Inflammation and burning sensation",
      "Blood purification",
    ],
    plantParts: [
      {
        type: "Wood",
        description: "Heartwood is used for medicinal and cosmetic purposes",
      },
    ],
    bestCombinedWith: "Rose water, Turmeric, Multani mitti",
    geographicalLocations:
      "Found in southern parts of India, particularly in Andhra Pradesh and Karnataka",
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: "3",
    name: "Swarn Bhashm",
    scientificName: "Aurum metallicum",
    sanskritName: "Swarna Bhasma",
    icon: "🔶",
    description:
      "A metallic preparation in Ayurveda, believed to enhance stamina, strength, and overall vitality. It is a highly processed form of gold used for rejuvenation.",
    image: null,
    status: "Active",
    whyToUse: [
      "Enhances strength and stamina",
      "Improves immunity and vitality",
      "Acts as a powerful rejuvenator",
    ],
    vata: "Balanced",
    kapha: "Balanced",
    pitta: "Balanced",
    vataReason: "Balances all three doshas equally",
    kaphaReason: "Helps maintain Kapha balance",
    pittaReason: "Supports Pitta equilibrium",
    benefits: [
      { text: "Boosts immunity and disease resistance", emoji: "🛡️" },
      { text: "Enhances memory and cognitive function", emoji: "🧠" },
      { text: "Increases vitality and longevity", emoji: "💫" },
    ],
    rasa: "Madhura (Sweet)",
    veerya: "Sheeta (Cold)",
    guna: "Laghu (Light)",
    vipaka: "Madhura (Sweet)",
    importantFormulations: [
      { name: "Swarna Malini Vasant", icon: null },
      { name: "Basant Malti Ras", icon: null },
    ],
    therapeuticUses: ["Cardiac disorders", "Tuberculosis", "General debility"],
    plantParts: [
      {
        type: "Processed Gold",
        description: "Purified and processed gold used in preparation",
      },
    ],
    bestCombinedWith: "Ashwagandha, Brahmi, Honey",
    geographicalLocations:
      "Prepared in specialized Ayurvedic facilities across India",
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: "4",
    name: "Giloy",
    scientificName: "Tinospora cordifolia",
    sanskritName: "Guduchi",
    icon: "🌿",
    description:
      'A powerful immunomodulator that boosts overall immunity. It also aids in digestion and is known as "Amrita" meaning the root of immortality.',
    image: null,
    status: "Active",
    whyToUse: [
      "Powerful immune system booster",
      "Helps in chronic fever and infections",
      "Improves digestion and metabolism",
    ],
    vata: "Balanced",
    kapha: "Mildly increasing",
    pitta: "Balanced",
    vataReason: "Balances Vata with its nourishing properties",
    kaphaReason: "May slightly increase Kapha",
    pittaReason: "Excellent for reducing Pitta",
    benefits: [
      { text: "Boosts immune system significantly", emoji: "🛡️" },
      { text: "Reduces chronic and recurrent fevers", emoji: "🌡️" },
      { text: "Purifies blood and removes toxins", emoji: "💧" },
      { text: "Improves digestion and liver function", emoji: "🍃" },
    ],
    rasa: "Tikta (Bitter), Kashaya (Astringent)",
    veerya: "Ushna (Hot)",
    guna: "Laghu (Light), Snigdha (Unctuous)",
    vipaka: "Madhura (Sweet)",
    importantFormulations: [
      { name: "Guduchi Satva", icon: null },
      { name: "Amritarishta", icon: null },
      { name: "Giloy Ghanvati", icon: null },
    ],
    therapeuticUses: [
      "Chronic fever",
      "Immunity disorders",
      "Diabetes",
      "Arthritis",
    ],
    plantParts: [
      {
        type: "Stem",
        description: "The stem is the primary part used for medicinal purposes",
      },
      { type: "Root", description: "Roots are also used in some preparations" },
    ],
    bestCombinedWith: "Neem, Tulsi, Ashwagandha",
    geographicalLocations:
      "Found throughout tropical India, especially in deciduous forests",
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
  {
    id: "5",
    name: "Bhringraj",
    scientificName: "Eclipta alba",
    sanskritName: "Bhringaraja",
    icon: "🌰",
    description:
      'Known as the "King of Hair", this herb is renowned for preventing hair loss and treating premature graying. It is also beneficial for liver health.',
    image: null,
    status: "Active",
    whyToUse: [
      "Promotes hair growth and prevents hair fall",
      "Prevents premature graying of hair",
      "Supports liver health and function",
    ],
    vata: "Balanced",
    kapha: "Mildly increasing",
    pitta: "Balanced",
    vataReason: "Its oily nature helps pacify Vata",
    kaphaReason: "May increase Kapha slightly",
    pittaReason: "Cooling properties balance Pitta",
    benefits: [
      { text: "Promotes hair growth and thickness", emoji: "💇" },
      { text: "Prevents premature graying", emoji: "✨" },
      { text: "Improves scalp health", emoji: "🌿" },
      { text: "Supports liver detoxification", emoji: "💚" },
    ],
    rasa: "Katu (Pungent), Tikta (Bitter)",
    veerya: "Ushna (Hot)",
    guna: "Ruksha (Dry), Tikshna (Sharp)",
    vipaka: "Katu (Pungent)",
    importantFormulations: [
      { name: "Bhringraj Oil", icon: null },
      { name: "Bhringraj Churna", icon: null },
      { name: "Bhringarajasava", icon: null },
    ],
    therapeuticUses: [
      "Hair fall and baldness",
      "Premature graying",
      "Liver disorders",
      "Skin diseases",
    ],
    plantParts: [
      {
        type: "Whole plant",
        description: "The entire plant including leaves is used",
      },
      {
        type: "Leaves",
        description: "Leaves are primarily used for hair oil preparation",
      },
    ],
    bestCombinedWith: "Amla, Coconut oil, Brahmi",
    geographicalLocations: "Found throughout India in moist places",
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  },
];

// Get all ingredients
export const getIngredients = (): Ingredient[] => {
  return [...ingredientsData];
};

// Add new ingredient
export const addIngredient = (ingredient: Ingredient): void => {
  ingredientsData.push(ingredient);
};

// Update ingredient
export const updateIngredient = (
  id: string,
  updatedIngredient: Ingredient
): void => {
  const index = ingredientsData.findIndex((ing) => ing.id === id);
  if (index !== -1) {
    ingredientsData[index] = updatedIngredient;
  }
};

// Delete ingredient
export const deleteIngredient = (id: string): void => {
  ingredientsData = ingredientsData.filter((ing) => ing.id !== id);
};

// Get ingredient by ID
export const getIngredientById = (id: string): Ingredient | undefined => {
  return ingredientsData.find((ing) => ing.id === id);
};
