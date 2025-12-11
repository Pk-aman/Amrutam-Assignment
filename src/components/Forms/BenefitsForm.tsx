import React, { useState } from "react";
import { X } from "lucide-react";
import type { BenefitsData, BenefitItem } from "../../types/addIngredient";
import EmojiPicker from "../EmojiPicker";
import SelectInput from "../Elements/SelectInput";
import TextInput from "../Elements/TextInput";

interface BenefitsFormProps {
  onNext: (data: BenefitsData) => void;
  onBack: () => void;
  initialData?: BenefitsData;
}

const BenefitsForm: React.FC<BenefitsFormProps> = ({
  onNext,
  onBack,
  initialData,
}) => {
  const [whyToUse, setWhyToUse] = useState<string[]>(
    initialData?.whyToUse || [""]
  );

  const [benefits, setBenefits] = useState<BenefitItem[]>(
    initialData?.benefits && initialData.benefits.length > 0
      ? initialData.benefits
      : [{ text: "", emoji: "❤️" }]
  );

  const [formData, setFormData] = useState({
    vata: initialData?.vata || "",
    kapha: initialData?.kapha || "",
    pitta: initialData?.pitta || "",
    vataReason: initialData?.vataReason || "",
    kaphaReason: initialData?.kaphaReason || "",
    pittaReason: initialData?.pittaReason || "",
  });

  const addWhyToUseItem = (): void => {
    setWhyToUse([...whyToUse, ""]);
  };

  const removeWhyToUse = (index: number): void => {
    if (whyToUse.length > 1) {
      setWhyToUse(whyToUse.filter((_, i) => i !== index));
    }
  };

  const addBenefitItem = (): void => {
    setBenefits([...benefits, { text: "", emoji: "❤️" }]);
  };

  const removeBenefit = (index: number): void => {
    if (benefits.length > 1) {
      setBenefits(benefits.filter((_, i) => i !== index));
    }
  };

  const handleEmojiSelect = (index: number, emoji: string): void => {
    const updated = [...benefits];
    updated[index].emoji = emoji;
    setBenefits(updated);
  };

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ): void => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent): void => {
    e.preventDefault();
    const benefitsData: BenefitsData = {
      ...formData,
      whyToUse: whyToUse.filter((item) => item.trim() !== ""),
      benefits: benefits.filter((b) => b.text.trim() !== ""), // Now saves full objects with emoji
    };
    onNext(benefitsData);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      {/* Why To Use Section */}
      <div>
        <h3 className="text-lg font-semibold text-gray-900 mb-4">
          Why To Use?
        </h3>
        <div className="space-y-3">
          {whyToUse.map((item, index) => (
            <div key={index} className="flex items-center gap-3">
              <input
                type="text"
                value={item}
                onChange={(e) => {
                  const updated = [...whyToUse];
                  updated[index] = e.target.value;
                  setWhyToUse(updated);
                }}
                placeholder="Enter Here"
                className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
              />
              {whyToUse.length > 1 && (
                <button
                  type="button"
                  onClick={() => removeWhyToUse(index)}
                  className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
                >
                  <X className="w-5 h-5 text-gray-600" />
                </button>
              )}
            </div>
          ))}
        </div>
        <button
          type="button"
          onClick={addWhyToUseItem}
          className="mt-3 text-sm text-green-700 font-medium hover:text-green-800"
        >
          + Add Another Item
        </button>
      </div>

      {/* Prakriti Impact Section */}
      <div>
        <h3 className="text-lg font-semibold text-gray-900 mb-4">
          Prakriti Impact
        </h3>
        <div className="grid grid-cols-3 gap-4 mb-4">
          <SelectInput
            name="vata"
            label="Vata"
            value={formData.vata}
            options={[
              { value: "Balanced", label: "Balanced" },
              { value: "Mildly increasing", label: "Mildly increasing" },
              { value: "Unbalanced", label: "Unbalanced" },
              { value: "Aggravate", label: "Aggravate" },
            ]}
            onChange={handleChange}
            required
          />

          <SelectInput
            name="kapha"
            label="Kapha"
            value={formData.kapha}
            options={[
              { value: "Balanced", label: "Balanced" },
              { value: "Mildly increasing", label: "Mildly increasing" },
              { value: "Unbalanced", label: "Unbalanced" },
              { value: "Aggravate", label: "Aggravate" },
            ]}
            onChange={handleChange}
            required
          />

          <SelectInput
            name="pitta"
            label="Pitta"
            value={formData.pitta}
            options={[
              { value: "Balanced", label: "Balanced" },
              { value: "Mildly increasing", label: "Mildly increasing" },
              { value: "Unbalanced", label: "Unbalanced" },
              { value: "Aggravate", label: "Aggravate" },
            ]}
            onChange={handleChange}
            required
          />
        </div>

        <div className="grid grid-cols-3 gap-4 mt-7">
          <TextInput
            label="Vata Reason"
            name="vataReason"
            value={formData.vataReason}
            onChange={handleChange}
            placeholder="Type here..."
          />

          <TextInput
            label="Kapha Reason"
            name="kaphaReason"
            value={formData.kaphaReason}
            onChange={handleChange}
            placeholder="Type here..."
          />

          <TextInput
            label="Pitta Reason"
            name="pittaReason"
            value={formData.pittaReason}
            onChange={handleChange}
            placeholder="Type here..."
          />
        </div>
      </div>

      {/* Benefits Section */}
      <div>
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Benefits</h3>
        <div className="space-y-3">
          {benefits.map((item, index) => (
            <div key={index} className="flex items-center gap-3">
              <div className="flex-shrink-0">
                <EmojiPicker
                  currentEmoji={item.emoji}
                  onEmojiSelect={(emoji) => handleEmojiSelect(index, emoji)}
                />
              </div>

              <input
                type="text"
                value={item.text}
                onChange={(e) => {
                  const updated = [...benefits];
                  updated[index].text = e.target.value;
                  setBenefits(updated);
                }}
                placeholder="Enter benefit description"
                className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
              />
              {benefits.length > 1 && (
                <button
                  type="button"
                  onClick={() => removeBenefit(index)}
                  className="p-2 hover:bg-gray-100 rounded-lg transition-colors flex-shrink-0"
                >
                  <X className="w-5 h-5 text-gray-600" />
                </button>
              )}
            </div>
          ))}
        </div>
        <button
          type="button"
          onClick={addBenefitItem}
          className="mt-3 text-sm text-green-700 font-medium hover:text-green-800"
        >
          + Add Another Item
        </button>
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
          type="submit"
          className="px-12 py-2.5 bg-green-700 text-white rounded-lg font-medium hover:bg-green-800 transition-colors"
        >
          Save & Next
        </button>
      </div>
    </form>
  );
};

export default BenefitsForm;
