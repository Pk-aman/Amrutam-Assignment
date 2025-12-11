import React, { useState } from "react";
import { X, Image } from "lucide-react";
import type { PropertiesData, Formulation } from "../../types/addIngredient";
import TextInput from "../Elements/TextInput";

interface PropertiesFormProps {
  onNext: (data: PropertiesData) => void;
  onBack: () => void;
  initialData?: PropertiesData;
}

const PropertiesForm: React.FC<PropertiesFormProps> = ({
  onNext,
  onBack,
  initialData,
}) => {
  const [formData, setFormData] = useState({
    rasa: initialData?.rasa || "",
    veerya: initialData?.veerya || "",
    guna: initialData?.guna || "",
    vipaka: initialData?.vipaka || "",
  });

  const [formulations, setFormulations] = useState<Formulation[]>(
    initialData?.importantFormulations || [{ icon: null, name: "" }]
  );

  const [therapeuticUses, setTherapeuticUses] = useState<string[]>(
    initialData?.therapeuticUses || [""]
  );

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>): void => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleFormulationChange = (index: number, value: string): void => {
    const updated = [...formulations];
    updated[index].name = value;
    setFormulations(updated);
  };

  const handleFormulationIconUpload = (index: number, file: File): void => {
    const updated = [...formulations];
    updated[index].icon = file;
    setFormulations(updated);
  };

  const removeFormulationIcon = (index: number): void => {
    const updated = [...formulations];
    updated[index].icon = null;
    setFormulations(updated);
  };

  const removeFormulation = (index: number): void => {
    if (formulations.length > 1) {
      setFormulations(formulations.filter((_, i) => i !== index));
    }
  };

  const removeTherapeuticUse = (index: number): void => {
    if (therapeuticUses.length > 1) {
      setTherapeuticUses(therapeuticUses.filter((_, i) => i !== index));
    }
  };

  const getIconPreview = (icon: File | null): string | null => {
    if (!icon) return null;
    return URL.createObjectURL(icon);
  };

  const handleSubmit = (e: React.FormEvent): void => {
    e.preventDefault();
    const propertiesData: PropertiesData = {
      ...formData,
      importantFormulations: formulations.filter((f) => f.name.trim() !== ""),
      therapeuticUses: therapeuticUses.filter((use) => use.trim() !== ""),
    };
    onNext(propertiesData);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      {/* Ayurvedic Properties */}
      <div>
        <h3 className="text-xl font-semibold text-gray-900 mb-4">
          Ayurvedic Properties
        </h3>
        <div className="grid grid-cols-2 gap-4">
          <div className="mt-3">
            <TextInput
              label="Rasa"
              name="rasa"
              value={formData.rasa}
              onChange={handleChange}
              placeholder="Type here..."
              required
            />
          </div>

          <div className="mt-3">
            <TextInput
              label="Veerya"
              name="veerya"
              value={formData.veerya}
              onChange={handleChange}
              placeholder="Type here..."
              required
            />
          </div>

          <div className="mt-3">
            <TextInput
              label="Guna"
              name="guna"
              value={formData.guna}
              onChange={handleChange}
              placeholder="Type here..."
              required
            />
          </div>

          <div className="mt-3">
            <TextInput
              label="Vipaka"
              name="vipaka"
              value={formData.vipaka}
              onChange={handleChange}
              placeholder="Type here..."
              required
            />
          </div>
        </div>
      </div>

      {/* Important Formulations */}
      <div>
        <h3 className="text-xl font-semibold text-gray-900 mb-4">
          Important Formulations
        </h3>
        <div className="space-y-3">
          {formulations.map((formulation, index) => (
            <div key={index} className="flex items-center gap-3">
              <div className="relative w-32 h-12 border-2 border-dashed border-gray-300 rounded-lg bg-green-50 flex items-center justify-center flex-shrink-0 overflow-hidden">
                {formulation.icon ? (
                  <>
                    <img
                      src={getIconPreview(formulation.icon) || ""}
                      alt="Icon preview"
                      className="w-full h-full object-cover"
                    />
                    <button
                      type="button"
                      onClick={() => removeFormulationIcon(index)}
                      className="absolute top-1 right-1 p-0.5 bg-white rounded-full shadow-md hover:bg-gray-100 transition-colors"
                    >
                      <X className="w-3 h-3 text-gray-700" />
                    </button>
                  </>
                ) : (
                  <>
                    <input
                      type="file"
                      accept="image/*"
                      onChange={(e) => {
                        if (e.target.files && e.target.files[0]) {
                          handleFormulationIconUpload(index, e.target.files[0]);
                        }
                      }}
                      className="hidden"
                      id={`formulation-icon-${index}`}
                    />
                    <label
                      htmlFor={`formulation-icon-${index}`}
                      className="flex items-center gap-2 cursor-pointer px-3 hover:bg-green-100 transition-colors w-full h-full justify-center"
                    >
                      <Image className="w-4 h-4 text-gray-500" />
                      <span className="text-xs text-gray-600">Upload Icon</span>
                    </label>
                  </>
                )}
              </div>

              <input
                type="text"
                value={formulation.name}
                onChange={(e) => handleFormulationChange(index, e.target.value)}
                placeholder="Enter formulation name"
                className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
              />

              {formulations.length > 1 && (
                <button
                  type="button"
                  onClick={() => removeFormulation(index)}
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
          onClick={() =>
            setFormulations([...formulations, { icon: null, name: "" }])
          }
          className="mt-3 text-sm text-green-700 font-medium hover:text-green-800 cursor-pointer"
        >
          + Add Another Item
        </button>
      </div>

      {/* Therapeutic Uses */}
      <div>
        <h3 className="text-xl font-semibold text-gray-900 mb-4">
          Therapeutic Uses
        </h3>
        <div className="space-y-3">
          {therapeuticUses.map((use, index) => (
            <div key={index} className="flex items-center gap-3">
              <input
                type="text"
                value={use}
                onChange={(e) => {
                  const updated = [...therapeuticUses];
                  updated[index] = e.target.value;
                  setTherapeuticUses(updated);
                }}
                placeholder="Enter therapeutic use"
                className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
              />
              {therapeuticUses.length > 1 && (
                <button
                  type="button"
                  onClick={() => removeTherapeuticUse(index)}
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
          onClick={() => setTherapeuticUses([...therapeuticUses, ""])}
          className="mt-3 text-sm text-green-700 font-medium hover:text-green-800 cursor-pointer"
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

export default PropertiesForm;
