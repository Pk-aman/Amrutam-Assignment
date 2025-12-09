// components/Forms/PropertiesForm.tsx
import React, { useState } from 'react';
import { X, Image } from 'lucide-react';
import type { PropertiesData, Formulation } from '../../types/addIngredient';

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
    rasa: initialData?.rasa || '',
    veerya: initialData?.veerya || '',
    guna: initialData?.guna || '',
    vipaka: initialData?.vipaka || '',
  });

  const [formulations, setFormulations] = useState<Formulation[]>(
    initialData?.importantFormulations || [
      { icon: null, name: 'Lorem Ipsum' },
      { icon: null, name: 'Lorem Ipsum' },
      { icon: null, name: 'Lorem Ipsum' },
      { icon: null, name: 'Lorem Ipsum' },
    ]
  );

  const [therapeuticUses, setTherapeuticUses] = useState<string[]>(
    initialData?.therapeuticUses || [
      'Lorem Ipsum Is Simply Dummy Text Of The Printing And Typesetting Industry. Lorem Ipsum Has Been.',
      'Lorem Ipsum Is Simply Dummy Text Of The Printing And Typesetting Industry. Lorem Ipsum Has Been.',
    ]
  );
  const [newTherapeuticUse, setNewTherapeuticUse] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleFormulationChange = (index: number, value: string) => {
    const updated = [...formulations];
    updated[index].name = value;
    setFormulations(updated);
  };

  const handleFormulationIconUpload = (index: number, file: File) => {
    const updated = [...formulations];
    updated[index].icon = file;
    setFormulations(updated);
  };

  const removeFormulation = (index: number) => {
    setFormulations(formulations.filter((_, i) => i !== index));
  };

  const addTherapeuticUse = () => {
    if (newTherapeuticUse.trim()) {
      setTherapeuticUses([...therapeuticUses, newTherapeuticUse]);
      setNewTherapeuticUse('');
    }
  };

  const removeTherapeuticUse = (index: number) => {
    setTherapeuticUses(therapeuticUses.filter((_, i) => i !== index));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const propertiesData: PropertiesData = {
      ...formData,
      importantFormulations: formulations,
      therapeuticUses,
    };
    onNext(propertiesData);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      {/* Ayurvedic Properties */}
      <div>
        <h3 className="text-xl font-semibold text-gray-900 mb-4">Ayurvedic Properties</h3>
        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Rasa<span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              name="rasa"
              value={formData.rasa}
              onChange={handleChange}
              placeholder="Type here..."
              required
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Veerya<span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              name="veerya"
              value={formData.veerya}
              onChange={handleChange}
              placeholder="Type here..."
              required
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Guna<span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              name="guna"
              value={formData.guna}
              onChange={handleChange}
              placeholder="Type here..."
              required
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Vipaka<span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              name="vipaka"
              value={formData.vipaka}
              onChange={handleChange}
              placeholder="Type here..."
              required
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
            />
          </div>
        </div>
      </div>

      {/* Important Formulations */}
      <div>
        <h3 className="text-xl font-semibold text-gray-900 mb-4">Important Formulations</h3>
        <div className="space-y-3">
          {formulations.map((formulation, index) => (
            <div key={index} className="flex items-center gap-3">
              <div className="w-32 h-12 border-2 border-dashed border-gray-300 rounded-lg bg-green-50 flex items-center justify-center cursor-pointer hover:bg-green-100 transition-colors flex-shrink-0">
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
                  className="flex items-center gap-2 cursor-pointer px-3"
                >
                  <Image className="w-4 h-4 text-gray-500" />
                  <span className="text-xs text-gray-600">Upload Icon</span>
                </label>
              </div>

              <input
                type="text"
                value={formulation.name}
                onChange={(e) => handleFormulationChange(index, e.target.value)}
                placeholder="Lorem Ipsum"
                className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
              />

              <button
                type="button"
                onClick={() => removeFormulation(index)}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <X className="w-5 h-5 text-gray-600" />
              </button>
            </div>
          ))}
        </div>
        <button
          type="button"
          onClick={() =>
            setFormulations([...formulations, { icon: null, name: '' }])
          }
          className="mt-3 text-sm text-green-700 font-medium hover:text-green-800"
        >
          Add Another Items
        </button>
      </div>

      {/* Therapeutic Uses */}
      <div>
        <h3 className="text-xl font-semibold text-gray-900 mb-4">Therapeutic Uses</h3>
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
                className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
              />
              <button
                type="button"
                onClick={() => removeTherapeuticUse(index)}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <X className="w-5 h-5 text-gray-600" />
              </button>
            </div>
          ))}
          <div className="flex items-center gap-3">
            <input
              type="text"
              value={newTherapeuticUse}
              onChange={(e) => setNewTherapeuticUse(e.target.value)}
              placeholder="Enter Here"
              className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
            />
            <button
              type="button"
              onClick={addTherapeuticUse}
              className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <X className="w-5 h-5 text-gray-600" />
            </button>
          </div>
        </div>
        <button
          type="button"
          onClick={addTherapeuticUse}
          className="mt-3 text-sm text-green-700 font-medium hover:text-green-800"
        >
          Add Another Items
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

export default PropertiesForm;
