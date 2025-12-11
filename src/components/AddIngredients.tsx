import React, { useState, type JSX } from "react";
import Stepper from "./Stepper";
import GeneralInformationForm from "./Forms/GeneralInformationForm";
import BenefitsForm from "./Forms/BenefitsForm";
import PropertiesForm from "./Forms/PropertiesForm";
import OtherForm from "./Forms/OtherForm";
import OverviewForm from "./Forms/OverviewForm";
import { useIngredients } from "../context/IngredientsContext";
import type {
  Step,
  GeneralInformationData,
  BenefitsData,
  PropertiesData,
  OtherData,
} from "../types/addIngredient";
import type { Ingredient } from "../types/ingredient";
import { ChevronRight } from "lucide-react";

interface AddIngredientsProps {
  onSuccess?: () => void;
}

const AddIngredients: React.FC<AddIngredientsProps> = ({ onSuccess }) => {
  const {
    addIngredient,
    formData,
    updateGeneralInformation,
    updateBenefits,
    updateProperties,
    updateOther,
    resetFormData,
  } = useIngredients();

  const [currentStep, setCurrentStep] = useState<number>(1);

  const steps: Step[] = [
    { id: 1, label: "General Information" },
    { id: 2, label: "Benefits" },
    { id: 3, label: "Properties" },
    { id: 4, label: "Other" },
    { id: 5, label: "Overview" },
  ];

  const handleNextFromGeneral = (data: GeneralInformationData): void => {
    updateGeneralInformation(data);
    if (currentStep < 5) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handleNextFromBenefits = (data: BenefitsData): void => {
    updateBenefits(data);
    if (currentStep < 5) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handleNextFromProperties = (data: PropertiesData): void => {
    updateProperties(data);
    if (currentStep < 5) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handleNextFromOther = (data: OtherData): void => {
    updateOther(data);
    if (currentStep < 5) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handleBack = (): void => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleEdit = (step: number): void => {
    setCurrentStep(step);
  };

  const handleFinalSubmit = (): void => {
    const gi = formData.generalInformation;

    const newIngredient: Ingredient = {
      id: Date.now().toString(),
      name: gi?.ingredientName || "",
      scientificName: gi?.scientificName || "",
      sanskritName: gi?.sanskritName || "",
      icon: "🌿",
      description: gi?.description || "",
      image: null,
      status: "Active",
      whyToUse: formData.benefits?.whyToUse || [],
      vata: formData.benefits?.vata || "",
      kapha: formData.benefits?.kapha || "",
      pitta: formData.benefits?.pitta || "",
      vataReason: formData.benefits?.vataReason || "",
      kaphaReason: formData.benefits?.kaphaReason || "",
      pittaReason: formData.benefits?.pittaReason || "",
      benefits: formData.benefits?.benefits || [],
      rasa: formData.properties?.rasa || "",
      veerya: formData.properties?.veerya || "",
      guna: formData.properties?.guna || "",
      vipaka: formData.properties?.vipaka || "",
      importantFormulations:
        formData.properties?.importantFormulations?.map((f) => ({
          name: f.name,
          icon: null,
        })) || [],
      therapeuticUses: formData.properties?.therapeuticUses || [],
      plantParts: formData.other?.plantParts || [],
      bestCombinedWith: formData.other?.bestCombinedWith || "",
      geographicalLocations: formData.other?.geographicalLocations || "",
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };

    addIngredient(newIngredient);

    console.log("Final form data:", formData);
    alert("Ingredient added successfully!");

    resetFormData();

    if (onSuccess) {
      onSuccess();
    }
  };

  const renderForm = (): JSX.Element => {
    switch (currentStep) {
      case 1:
        return (
          <GeneralInformationForm
            onNext={handleNextFromGeneral}
            initialData={formData.generalInformation}
          />
        );
      case 2:
        return (
          <BenefitsForm
            onNext={handleNextFromBenefits}
            onBack={handleBack}
            initialData={formData.benefits}
          />
        );
      case 3:
        return (
          <PropertiesForm
            onNext={handleNextFromProperties}
            onBack={handleBack}
            initialData={formData.properties}
          />
        );
      case 4:
        return (
          <OtherForm
            onNext={handleNextFromOther}
            onBack={handleBack}
            initialData={formData.other}
          />
        );
      case 5:
        return (
          <OverviewForm
            onBack={handleBack}
            onSubmit={handleFinalSubmit}
            onEdit={handleEdit}
          />
        );
      default:
        return (
          <GeneralInformationForm
            onNext={handleNextFromGeneral}
            initialData={formData.generalInformation}
          />
        );
    }
  };

  return (
    <div className="min-h-screen p-6">
      <h1 className="text-lg text-green-700 mb-6">
        Ingredients
        <span>
          <ChevronRight className="inline" />
        </span>{" "}
        Add Ingredient
      </h1>
      <div className="mx-auto">
        <Stepper steps={steps} currentStep={currentStep} />
        <div className="bg-white rounded-lg shadow-sm p-8">
          {currentStep !== 5 && (
            <h2 className="text-xl font-semibold text-gray-900 mb-6">
              {steps[currentStep - 1].label}
            </h2>
          )}
          {renderForm()}
        </div>
      </div>
    </div>
  );
};

export default AddIngredients;
