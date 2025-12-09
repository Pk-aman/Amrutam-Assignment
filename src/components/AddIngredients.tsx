// components/AddIngredients.tsx
import React, { useState } from 'react';
import Stepper from './Stepper';
import GeneralInformationForm from './Forms/GeneralInformationForm';
import BenefitsForm from './Forms/BenefitsForm';
import PropertiesForm from './Forms/PropertiesForm';
import OtherForm from './Forms/OtherForm';
import OverviewForm from './Forms/OverviewForm';
import type {
  FormData,
  GeneralInformationData,
  BenefitsData,
  PropertiesData,
  OtherData,
  Step,
} from '../types/addIngredient';

const AddIngredients: React.FC = () => {
  const [currentStep, setCurrentStep] = useState(1);
  const [formData, setFormData] = useState<FormData>({});

  const steps: Step[] = [
    { id: 1, label: 'General Information' },
    { id: 2, label: 'Benefits' },
    { id: 3, label: 'Properties' },
    { id: 4, label: 'Other' },
    { id: 5, label: 'Overview' },
  ];

  const handleNextFromGeneral = (data: GeneralInformationData) => {
    setFormData({ ...formData, generalInformation: data });
    if (currentStep < 5) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handleNextFromBenefits = (data: BenefitsData) => {
    setFormData({ ...formData, benefits: data });
    if (currentStep < 5) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handleNextFromProperties = (data: PropertiesData) => {
    setFormData({ ...formData, properties: data });
    if (currentStep < 5) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handleNextFromOther = (data: OtherData) => {
    setFormData({ ...formData, other: data });
    if (currentStep < 5) {
      setCurrentStep(currentStep + 1);
    }
  };

  const handleBack = () => {
    if (currentStep > 1) {
      setCurrentStep(currentStep - 1);
    }
  };

  const handleFinalSubmit = () => {
    console.log('Final form data:', formData);
    alert('Ingredient added successfully!');
    // Here you would typically send the data to your backend
  };

  const renderForm = () => {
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
            formData={formData}
            onBack={handleBack}
            onSubmit={handleFinalSubmit}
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
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-5xl mx-auto">
        <Stepper steps={steps} currentStep={currentStep} />
        <div className="bg-white rounded-lg shadow-sm p-8">
          <h2 className="text-xl font-semibold text-gray-900 mb-6">
            {steps[currentStep - 1].label}
          </h2>
          {renderForm()}
        </div>
      </div>
    </div>
  );
};

export default AddIngredients;
