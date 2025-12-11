import React, { useState, useCallback } from "react";
import type { ReactNode } from "react";
import type { Ingredient } from "../types/ingredient";
import type { FormData } from "../types/addIngredient";
import {
  getIngredients,
  addIngredient as addIngredientToData,
  updateIngredient as updateIngredientInData,
  deleteIngredient as deleteIngredientFromData,
  getIngredientById as getIngredientByIdFromData,
} from "../data/ingredientsData";
import { IngredientsContext } from "./IngredientsContext";

interface IngredientsProviderProps {
  children: ReactNode;
}

const initialFormData: FormData = {
  generalInformation: undefined,
  benefits: undefined,
  properties: undefined,
  other: undefined,
};

const IngredientsProvider: React.FC<IngredientsProviderProps> = ({
  children,
}) => {
  // Ingredients state
  const [ingredients, setIngredients] = useState<Ingredient[]>(
    getIngredients()
  );

  // Form data state
  const [formData, setFormData] = useState<FormData>(initialFormData);

  // Ingredients methods
  const addIngredient = useCallback((ingredient: Ingredient) => {
    addIngredientToData(ingredient);
    setIngredients(getIngredients());
  }, []);

  const updateIngredient = useCallback((id: string, ingredient: Ingredient) => {
    updateIngredientInData(id, ingredient);
    setIngredients(getIngredients());
  }, []);

  const deleteIngredient = useCallback((id: string) => {
    deleteIngredientFromData(id);
    setIngredients(getIngredients());
  }, []);

  const getIngredientById = useCallback((id: string) => {
    return getIngredientByIdFromData(id);
  }, []);

  const refreshIngredients = useCallback(() => {
    setIngredients(getIngredients());
  }, []);

  // Form data methods
  const updateGeneralInformation = useCallback(
    (data: FormData["generalInformation"]) => {
      setFormData((prev) => ({ ...prev, generalInformation: data }));
    },
    []
  );

  const updateBenefits = useCallback((data: FormData["benefits"]) => {
    setFormData((prev) => ({ ...prev, benefits: data }));
  }, []);

  const updateProperties = useCallback((data: FormData["properties"]) => {
    setFormData((prev) => ({ ...prev, properties: data }));
  }, []);

  const updateOther = useCallback((data: FormData["other"]) => {
    setFormData((prev) => ({ ...prev, other: data }));
  }, []);

  const resetFormData = useCallback(() => {
    setFormData(initialFormData);
  }, []);

  return (
    <IngredientsContext.Provider
      value={{
        ingredients,
        addIngredient,
        updateIngredient,
        deleteIngredient,
        getIngredientById,
        refreshIngredients,
        formData,
        setFormData,
        updateGeneralInformation,
        updateBenefits,
        updateProperties,
        updateOther,
        resetFormData,
      }}
    >
      {children}
    </IngredientsContext.Provider>
  );
};

export default IngredientsProvider;
