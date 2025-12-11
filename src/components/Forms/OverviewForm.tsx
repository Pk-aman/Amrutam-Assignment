import React from "react";
import { useIngredients } from "../../context/IngredientsContext";
import Back from "../../assets/icons/back.png";

interface OverviewFormProps {
  onBack: () => void;
  onSubmit: () => void;
  onEdit: (step: number) => void;
}

const OverviewForm: React.FC<OverviewFormProps> = ({
  onBack,
  onSubmit,
  onEdit,
}) => {
  const { formData } = useIngredients();
  const { generalInformation, benefits, properties, other } = formData;

  const getImageUrl = (image: File | null): string => {
    if (!image) return "";
    return URL.createObjectURL(image);
  };

  return (
    <div className="space-y-8 max-w-4xl mx-auto">
      {/* General Information Section */}
      <div className="relative">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-2xl font-semibold text-gray-900">
            General Information
          </h3>
          <button
            type="button"
            onClick={() => onEdit(1)}
            className="text-gray-400 hover:text-gray-600 transition-colors"
          >
            <img src={Back} alt="Edit" />
          </button>
        </div>

        {generalInformation && (
          <div className="space-y-6">
            {generalInformation.image && (
              <div className="flex justify-center">
                <img
                  src={getImageUrl(generalInformation.image)}
                  alt={generalInformation.ingredientName}
                  className="w-100 h-100 object-cover rounded-lg"
                />
              </div>
            )}

            <div className="">
              <h4 className="text-2xl font-bold text-gray-900 mb-2">
                {generalInformation.ingredientName} -{" "}
                {generalInformation.scientificName} (Sanskrit -{" "}
                {generalInformation.sanskritName})
              </h4>
            </div>

            <div>
              <div className="flex items-center justify-between mb-4">
                <h5 className="font-semibold text-gray-900 mb-2 text-2xl">
                  Description
                </h5>
                <button
                  type="button"
                  onClick={() => onEdit(1)}
                  className="text-gray-400 hover:text-gray-600 transition-colors"
                >
                  <img src={Back} alt="Edit" />
                </button>
              </div>
              <p className="text-xl text-gray-600 leading-relaxed ">
                {generalInformation.description}
              </p>
            </div>
          </div>
        )}
        <div className="mt-6 border-b border-gray-200"></div>
      </div>

      {/* Why Section */}
      {benefits?.whyToUse && benefits.whyToUse.length > 0 && (
        <div className="relative">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-2xl font-semibold text-gray-900">
              Why {generalInformation?.ingredientName || "This Ingredient"}?
            </h3>
            <button
              type="button"
              onClick={() => onEdit(2)}
              className="text-gray-400 hover:text-gray-600 transition-colors"
            >
              <img src={Back} alt="Edit" />
            </button>
          </div>
          <ul className="space-y-2">
            {benefits.whyToUse.map((reason, index) => (
              <li key={index} className="flex items-start gap-2">
                <span className="text-gray-400 mt-1">•</span>
                <span className="text-xl text-gray-700">{reason}</span>
              </li>
            ))}
          </ul>
          <div className="mt-6 border-b border-gray-200"></div>
        </div>
      )}

      {/* Prakriti Impact Section */}
      {benefits && (benefits.vata || benefits.kapha || benefits.pitta) && (
        <div className="relative">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-2xl font-semibold text-gray-900">
              Prakriti Impact
            </h3>
            <button
              type="button"
              onClick={() => onEdit(2)}
              className="text-gray-400 hover:text-gray-600 transition-colors"
            >
              <img src={Back} alt="Edit" />
            </button>
          </div>
          <div className="space-y-4">
            {benefits.vata && (
              <div>
                <p className="text-xl">
                  <span className="font-semibold text-gray-900">Vata - </span>
                  <span className="text-gray-700">{benefits.vata}</span>
                </p>
                {benefits.vataReason && (
                  <p className="text-xl text-gray-600 mt-1 ml-4">
                    {benefits.vataReason}
                  </p>
                )}
              </div>
            )}
            {benefits.kapha && (
              <div>
                <p className="text-xl">
                  <span className="font-semibold text-gray-900">Kapha - </span>
                  <span className="text-gray-700">{benefits.kapha}</span>
                </p>
                {benefits.kaphaReason && (
                  <p className="text-xl text-gray-600 mt-1 ml-4">
                    {benefits.kaphaReason}
                  </p>
                )}
              </div>
            )}
            {benefits.pitta && (
              <div>
                <p className="text-xl">
                  <span className="font-semibold text-gray-900">Pitta - </span>
                  <span className="text-gray-700">{benefits.pitta}</span>
                </p>
                {benefits.pittaReason && (
                  <p className="text-xl text-gray-600 mt-1 ml-4">
                    {benefits.pittaReason}
                  </p>
                )}
              </div>
            )}
          </div>
          <div className="mt-6 border-b border-gray-200"></div>
        </div>
      )}

      {/* Benefits Section - Note: Benefits don't have icons in BenefitsForm, only emoji text */}
      {benefits?.benefits && benefits.benefits.length > 0 && (
        <div className="relative">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-2xl font-semibold text-gray-900">Benefits</h3>
            <button
              type="button"
              onClick={() => onEdit(2)}
              className="text-gray-400 hover:text-gray-600 transition-colors"
            >
              <img src={Back} alt="Edit" />
            </button>
          </div>
          <ul className="space-y-3">
            {benefits.benefits.map((benefit, index) => (
              <li key={index} className="flex items-start gap-3">
                <span className="text-2xl mt-0.5 flex-shrink-0">
                  {benefit.emoji || "✓"}
                </span>
                <span className="text-xl text-gray-700">{benefit.text}</span>
              </li>
            ))}
          </ul>
          <div className="mt-6 border-b border-gray-200"></div>
        </div>
      )}

      {/* Ayurvedic Properties Section */}
      {properties &&
        (properties.rasa ||
          properties.veerya ||
          properties.guna ||
          properties.vipaka) && (
          <div className="relative">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-2xl font-semibold text-gray-900">
                Ayurvedic Properties
              </h3>
              <button
                type="button"
                onClick={() => onEdit(3)}
                className="text-gray-400 hover:text-gray-600 transition-colors"
              >
                <img src={Back} alt="Edit" />
              </button>
            </div>
            <ul className="space-y-2">
              {properties.rasa && (
                <li className="text-xl">
                  <span className="font-semibold text-gray-900">Rasa - </span>
                  <span className="text-gray-700">{properties.rasa}</span>
                </li>
              )}
              {properties.veerya && (
                <li className="text-xl">
                  <span className="font-semibold text-gray-900">Veerya - </span>
                  <span className="text-gray-700">{properties.veerya}</span>
                </li>
              )}
              {properties.guna && (
                <li className="text-xl">
                  <span className="font-semibold text-gray-900">Guna - </span>
                  <span className="text-gray-700">{properties.guna}</span>
                </li>
              )}
              {properties.vipaka && (
                <li className="text-xl">
                  <span className="font-semibold text-gray-900">Vipaka - </span>
                  <span className="text-gray-700">{properties.vipaka}</span>
                </li>
              )}
            </ul>
            <div className="mt-6 border-b border-gray-200"></div>
          </div>
        )}

      {/* Important Formulations Section - WITH ICONS */}
      {properties?.importantFormulations &&
        properties.importantFormulations.length > 0 && (
          <div className="relative">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-2xl font-semibold text-gray-900">
                Important formulations
              </h3>
              <button
                type="button"
                onClick={() => onEdit(3)}
                className="text-gray-400 hover:text-gray-600 transition-colors"
              >
                <img src={Back} alt="Edit" />
              </button>
            </div>
            <ul className="space-y-3">
              {properties.importantFormulations.map((formulation, index) => (
                <li key={index} className="flex items-start gap-3">
                  {formulation.icon ? (
                    <img
                      src={getImageUrl(formulation.icon)}
                      alt={formulation.name}
                      className="w-6 h-6 object-cover rounded mt-1 flex-shrink-0"
                    />
                  ) : (
                    <span className="text-gray-400 mt-1 flex-shrink-0">•</span>
                  )}
                  <span className="text-xl text-gray-700">
                    {formulation.name}
                  </span>
                </li>
              ))}
            </ul>
            <div className="mt-6 border-b border-gray-200"></div>
          </div>
        )}

      {/* Therapeutic Uses Section */}
      {properties?.therapeuticUses && properties.therapeuticUses.length > 0 && (
        <div className="relative">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-2xl font-semibold text-gray-900">
              Therapeutic uses
            </h3>
            <button
              type="button"
              onClick={() => onEdit(3)}
              className="text-gray-400 hover:text-gray-600 transition-colors"
            >
              <img src={Back} alt="Edit" />
            </button>
          </div>
          <ul className="space-y-2">
            {properties.therapeuticUses.map((use, index) => (
              <li key={index} className="flex items-start gap-2">
                <span className="text-gray-400 mt-1">•</span>
                <span className="text-xl text-gray-700">{use}</span>
              </li>
            ))}
          </ul>
          <div className="mt-6 border-b border-gray-200"></div>
        </div>
      )}

      {/* Plant Parts Section */}
      {other?.plantParts && other.plantParts.length > 0 && (
        <div className="relative">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-2xl font-semibold text-gray-900">
              Plant parts and its purpose
            </h3>
            <button
              type="button"
              onClick={() => onEdit(4)}
              className="text-gray-400 hover:text-gray-600 transition-colors"
            >
              <img src={Back} alt="Edit" />
            </button>
          </div>
          <ul className="space-y-3">
            {other.plantParts.map((part, index) => (
              <li key={index} className="text-xl text-gray-700">
                <span className="font-semibold text-gray-900">{part.type}</span>
                {" - "}
                {part.description}
              </li>
            ))}
          </ul>
          <div className="mt-6 border-b border-gray-200"></div>
        </div>
      )}

      {/* Best Combined With Section */}
      {other?.bestCombinedWith && (
        <div className="relative">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-2xl font-semibold text-gray-900">
              Best combined with
            </h3>
            <button
              type="button"
              onClick={() => onEdit(4)}
              className="text-gray-400 hover:text-gray-600 transition-colors"
            >
              <img src={Back} alt="Edit" />
            </button>
          </div>
          <p className="text-xl text-gray-700">{other.bestCombinedWith}</p>
          <div className="mt-6 border-b border-gray-200"></div>
        </div>
      )}

      {/* Geographical Locations Section */}
      {other?.geographicalLocations && (
        <div className="relative">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-2xl font-semibold text-gray-900">
              Geographical locations
            </h3>
            <button
              type="button"
              onClick={() => onEdit(4)}
              className="text-gray-400 hover:text-gray-600 transition-colors"
            >
              <img src={Back} alt="Edit" />
            </button>
          </div>
          <p className="text-xl text-gray-700">{other.geographicalLocations}</p>
          <div className="mt-6 border-b border-gray-200"></div>
        </div>
      )}

      {/* Action Buttons */}
      <div className="flex gap-4 justify-center pt-8 pb-8">
        <button
          type="button"
          onClick={onBack}
          className="px-12 py-2.5 bg-white border border-gray-300 text-gray-700 rounded-lg font-medium hover:bg-gray-50 transition-colors"
        >
          Back
        </button>
        <button
          type="button"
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
