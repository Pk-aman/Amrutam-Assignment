// components/Forms/GeneralInformationForm.tsx
import React, { useState } from 'react';
import { Image } from 'lucide-react';
import type { GeneralInformationData } from '../../types/addIngredient';

interface GeneralInformationFormProps {
  onNext: (data: GeneralInformationData) => void;
  initialData?: GeneralInformationData;
}

const GeneralInformationForm: React.FC<GeneralInformationFormProps> = ({ 
  onNext, 
  initialData 
}) => {
  const [formData, setFormData] = useState<GeneralInformationData>({
    ingredientName: initialData?.ingredientName || '',
    scientificName: initialData?.scientificName || '',
    sanskritName: initialData?.sanskritName || '',
    description: initialData?.description || '',
    image: initialData?.image || null,
  });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      setFormData({ ...formData, image: e.target.files[0] });
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onNext(formData);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid grid-cols-3 gap-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Ingredient Name<span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            name="ingredientName"
            value={formData.ingredientName}
            onChange={handleChange}
            placeholder="Label"
            required
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Scientific Name<span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            name="scientificName"
            value={formData.scientificName}
            onChange={handleChange}
            placeholder="Label"
            required
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Sanskrit Name<span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            name="sanskritName"
            value={formData.sanskritName}
            onChange={handleChange}
            placeholder="Label"
            required
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
          />
        </div>
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Description<span className="text-red-500">*</span>
        </label>
        <textarea
          name="description"
          value={formData.description}
          onChange={handleChange}
          placeholder="description. Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been."
          required
          rows={3}
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500 resize-none"
        />
      </div>

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-4">Upload Image</label>
        <div className="w-48 h-48 border-2 border-dashed border-gray-300 rounded-lg bg-green-50 flex flex-col items-center justify-center cursor-pointer hover:bg-green-100 transition-colors">
          <input
            type="file"
            accept="image/*"
            onChange={handleImageUpload}
            className="hidden"
            id="image-upload"
          />
          <label htmlFor="image-upload" className="flex flex-col items-center cursor-pointer">
            <Image className="w-8 h-8 text-gray-400 mb-2" />
            <span className="text-sm text-gray-600">Upload Image</span>
          </label>
        </div>
      </div>

      <div className="flex gap-4 justify-center pt-6">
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

export default GeneralInformationForm;
