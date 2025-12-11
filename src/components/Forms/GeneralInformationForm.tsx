import React, { useState } from "react";
import { Image, X } from "lucide-react";
import type { GeneralInformationData } from "../../types/addIngredient";
import TextInput from "../Elements/TextInput";
import TextareaInput from "../Elements/TextareaInput";

interface GeneralInformationFormProps {
  onNext: (data: GeneralInformationData) => void;
  initialData?: GeneralInformationData;
}

const GeneralInformationForm: React.FC<GeneralInformationFormProps> = ({
  onNext,
  initialData,
}) => {
  const [formData, setFormData] = useState<GeneralInformationData>({
    ingredientName: initialData?.ingredientName || "",
    scientificName: initialData?.scientificName || "",
    sanskritName: initialData?.sanskritName || "",
    description: initialData?.description || "",
    image: initialData?.image || null,
  });

  // If you later want to support string URLs on initialData.image, you can
  // branch here; for now we assume preview only for newly uploaded File.
  const [imagePreview, setImagePreview] = useState<string | null>(null);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ): void => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleImageUpload = (e: React.ChangeEvent<HTMLInputElement>): void => {
    if (e.target.files && e.target.files[0]) {
      const file = e.target.files[0];
      setFormData((prev) => ({ ...prev, image: file }));

      const reader = new FileReader();
      reader.onloadend = () => {
        setImagePreview(reader.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleRemoveImage = (): void => {
    setFormData((prev) => ({ ...prev, image: null }));
    setImagePreview(null);
  };

  const handleSubmit = (e: React.FormEvent): void => {
    e.preventDefault();
    onNext(formData);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="grid grid-cols-3 gap-4">
        <TextInput
          label="Ingredient Name"
          name="ingredientName"
          value={formData.ingredientName}
          onChange={handleChange}
          placeholder="Label"
          required
        />

        <TextInput
          label="Scientific Name"
          name="scientificName"
          value={formData.scientificName}
          onChange={handleChange}
          placeholder="Label"
          required
        />

        <TextInput
          label="Sanskrit Name"
          name="sanskritName"
          value={formData.sanskritName}
          onChange={handleChange}
          placeholder="Label"
          required
        />
      </div>

      <TextareaInput
        label="Description"
        name="description"
        value={formData.description}
        onChange={handleChange}
        placeholder="description. Lorem Ipsum is simply dummy text of the printing and typesetting industry. Lorem Ipsum has been."
        required
        rows={4}
      />

      <div>
        <label className="block text-sm font-medium text-gray-700 mb-4">
          Upload Image
        </label>
        <div className="relative w-48 h-48 border-2 border-dashed border-gray-300 rounded-lg bg-green-50 overflow-hidden">
          {imagePreview ? (
            <>
              <img
                src={imagePreview}
                alt="Preview"
                className="w-full h-full object-cover"
              />
              <button
                type="button"
                onClick={handleRemoveImage}
                className="absolute top-2 right-2 p-1 bg-white rounded-full shadow-md hover:bg-gray-100 transition-colors"
              >
                <X className="w-5 h-5 text-gray-700" />
              </button>
            </>
          ) : (
            <label
              htmlFor="image-upload"
              className="w-full h-full flex flex-col items-center justify-center cursor-pointer hover:bg-green-100 transition-colors"
            >
              <Image className="w-8 h-8 text-gray-400 mb-2" />
              <span className="text-sm text-gray-600">Upload Image</span>
            </label>
          )}
          <input
            type="file"
            accept="image/*"
            onChange={handleImageUpload}
            className="hidden"
            id="image-upload"
            required
          />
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
