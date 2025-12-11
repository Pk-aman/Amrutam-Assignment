import React, { useState } from "react";
import { Plus, X } from "lucide-react";
import type { OtherData, PlantPart } from "../../types/addIngredient";
import SelectInput from "../Elements/SelectInput";
import TextInput from "../Elements/TextInput";

interface OtherFormProps {
  onNext: (data: OtherData) => void;
  onBack: () => void;
  initialData?: OtherData;
}

const OtherForm: React.FC<OtherFormProps> = ({
  onNext,
  onBack,
  initialData,
}) => {
  const [plantParts, setPlantParts] = useState<PlantPart[]>(
    initialData?.plantParts || [
      {
        type: "Leave",
        description:
          "Lorem Ipsum Is Simply Dummy Text Of The Printing And Typesetting Industry. Lorem...",
      },
      {
        type: "Bark",
        description:
          "Lorem Ipsum Is Simply Dummy Text Of The Printing And Typesetting Industry. Lorem...",
      },
      {
        type: "Root",
        description:
          "Lorem Ipsum Is Simply Dummy Text Of The Printing And Typesetting Industry. Lorem...",
      },
    ]
  );

  const [newPlantPart, setNewPlantPart] = useState({
    type: "",
    description: "",
  });

  const [formData, setFormData] = useState({
    bestCombinedWith: initialData?.bestCombinedWith || "",
    geographicalLocations: initialData?.geographicalLocations || "",
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const addPlantPart = () => {
    if (newPlantPart.type.trim() && newPlantPart.description.trim()) {
      setPlantParts([...plantParts, newPlantPart]);
      setNewPlantPart({ type: "", description: "" });
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const otherData: OtherData = {
      ...formData,
      plantParts,
    };
    onNext(otherData);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      {/* Plant Parts And Its Purpose */}
      <div>
        <h3 className="text-xl font-semibold text-gray-900 mb-4">
          Plant Parts And Its Purpose
        </h3>

        {/* Add New Plant Part */}
        <div className="grid grid-cols-[300px_1fr_auto] gap-3 mb-4">
          <div className="mt-3">
            <SelectInput
              name="plantPart"
              label="Plant Part"
              value={newPlantPart.type}
              options={[
                { value: "Leaf", label: "Leaf" },
                { value: "Root", label: "Root" },
                { value: "Root bark", label: "Root bark" },
                { value: "Bark", label: "Bark" },
                { value: "Fruits", label: "Fruits" },
                { value: "Juice/Extract", label: "Juice/Extract" },
                { value: "Pulp", label: "Pulp" },
              ]}
              onChange={(e) =>
                setNewPlantPart({ ...newPlantPart, type: e.target.value })
              }
              required
            />
            {/* <label className="block text-sm font-medium text-gray-700 mb-2">
              Plant Part<span className="text-red-500">*</span>
            </label>
            <select
              value={newPlantPart.type}
              onChange={(e) => setNewPlantPart({ ...newPlantPart, type: e.target.value })}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
            >
              <option value="">Select</option>
              <option value="Leaf">Leaf</option>
              <option value="Root">Root</option>
              <option value="Root bark">Root bark</option>
              <option value="Bark">Bark</option>
              <option value="Fruits">Fruits</option>
              <option value="Juice/Extract">Juice/Extract</option>
              <option value="pulp">pulp</option>
            </select> */}
          </div>

          <div className="mt-3">
            <TextInput
              label="Description"
              type="text"
              value={newPlantPart.description}
              onChange={(e) =>
                setNewPlantPart({
                  ...newPlantPart,
                  description: e.target.value,
                })
              }
              placeholder="Type here..."
              name="description"
            />
          </div>

          <div className="flex items-end gap-2">
            <button
              type="button"
              onClick={addPlantPart}
              className="px-6 py-2 bg-green-700 text-white rounded-lg font-medium hover:bg-green-800 transition-colors flex items-center gap-2"
            >
              <Plus className="w-4 h-4" />
              Add
            </button>
            <button
              type="button"
              className="p-2 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors"
            >
              <X className="w-5 h-5 text-gray-600" />
            </button>
          </div>
        </div>

        {/* Plant Parts Table */}
        {plantParts.length > 0 && (
          <div className="border border-gray-200 rounded-lg overflow-hidden">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">
                    Type
                  </th>
                  <th className="px-6 py-3 text-left text-sm font-semibold text-gray-900">
                    Description
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {plantParts.map((part, index) => (
                  <tr key={index} className="hover:bg-gray-50">
                    <td className="px-6 py-4 text-sm text-gray-900">
                      {part.type}
                    </td>
                    <td className="px-6 py-4 text-sm text-gray-700">
                      {part.description}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      {/* Best Combined With */}
      <div>
        <TextInput
          label="Best Combined With"
          type="text"
          name="bestCombinedWith"
          value={formData.bestCombinedWith}
          onChange={handleChange}
          placeholder="Type here..."
          required
        />
      </div>

      {/* Geographical Locations */}
      <div>
        <TextInput
          label="Geographical Locations"
          type="text"
          name="geographicalLocations"
          value={formData.geographicalLocations}
          onChange={handleChange}
          placeholder="Type here..."
          required
        />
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
          Save
        </button>
        <button
          type="submit"
          className="px-12 py-2.5 bg-white border border-gray-300 text-gray-700 rounded-lg font-medium hover:bg-gray-50 transition-colors"
        >
          Next
        </button>
      </div>
    </form>
  );
};

export default OtherForm;
