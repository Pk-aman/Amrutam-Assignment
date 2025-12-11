import { createContext, useContext } from "react";
import type { Ingredient } from "../types/ingredient";
import type { FormData } from "../types/addIngredient";

interface IngredientsContextType {
  // Ingredients list management
  ingredients: Ingredient[];
  addIngredient: (ingredient: Ingredient) => void;
  updateIngredient: (id: string, ingredient: Ingredient) => void;
  deleteIngredient: (id: string) => void;
  getIngredientById: (id: string) => Ingredient | undefined;
  refreshIngredients: () => void;

  // Form data management
  formData: FormData;
  setFormData: (data: FormData) => void;
  updateGeneralInformation: (data: FormData["generalInformation"]) => void;
  updateBenefits: (data: FormData["benefits"]) => void;
  updateProperties: (data: FormData["properties"]) => void;
  updateOther: (data: FormData["other"]) => void;
  resetFormData: () => void;
}

export const IngredientsContext = createContext<
  IngredientsContextType | undefined
>(undefined);

export const useIngredients = () => {
  const context = useContext(IngredientsContext);
  if (!context) {
    throw new Error("useIngredients must be used within IngredientsProvider");
  }
  return context;
};
