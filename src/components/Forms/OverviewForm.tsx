// components/Forms/OverviewForm.tsx
import React from 'react';
import type { FormData } from '../../types/addIngredient';

interface OverviewFormProps {
  formData: FormData;
  onBack: () => void;
  onSubmit: () => void;
}

const OverviewForm: React.FC<OverviewFormProps> = ({ formData, onBack, onSubmit }) => {
  return (
    <div className="space-y-6">
      <div className="bg-gray-50 rounded-lg p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">General Information</h3>
        <div className="grid grid-cols-2 gap-4 text-sm">
          <div>
            <span className="text-gray-600">Ingredient Name:</span>
            <span className="ml-2 text-gray-900 font-medium">
              {formData.generalInformation?.ingredientName || 'N/A'}
            </span>
          </div>
          <div>
            <span className="text-gray-600">Scientific Name:</span>
            <span className="ml-2 text-gray-900 font-medium">
              {formData.generalInformation?.scientificName || 'N/A'}
            </span>
          </div>
          <div>
            <span className="text-gray-600">Sanskrit Name:</span>
            <span className="ml-2 text-gray-900 font-medium">
              {formData.generalInformation?.sanskritName || 'N/A'}
            </span>
          </div>
        </div>
        <div className="mt-4">
          <span className="text-gray-600">Description:</span>
          <p className="mt-1 text-gray-900">
            {formData.generalInformation?.description || 'N/A'}
          </p>
        </div>
      </div>

      <div className="bg-gray-50 rounded-lg p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Benefits Summary</h3>
        <p className="text-sm text-gray-700">
          {formData.benefits?.whyToUse?.length || 0} reasons to use, {formData.benefits?.benefits?.length || 0} benefits listed
        </p>
      </div>

      <div className="bg-gray-50 rounded-lg p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Properties Summary</h3>
        <p className="text-sm text-gray-700">
          Ayurvedic properties and {formData.properties?.importantFormulations?.length || 0} formulations added
        </p>
      </div>

      <div className="bg-gray-50 rounded-lg p-6">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Other Information</h3>
        <p className="text-sm text-gray-700">
          {formData.other?.plantParts?.length || 0} plant parts documented
        </p>
      </div>

      <div className="flex gap-4 justify-center pt-6">
        <button
          type="button"
          onClick={onBack}
          className="px-12 py-2.5 bg-white border border-gray-300 text-gray-700 rounded-lg font-medium hover:bg-gray-50 transition-colors"
        >
          Back
        </button>
        <button
          onClick={onSubmit}
          className="px-12 py-2.5 bg-green-700 text-white rounded-lg font-medium hover:bg-green-800 transition-colors"
        >
          Submit
        </button>
      </div>
    </div>
  );
};

export default OverviewForm;
