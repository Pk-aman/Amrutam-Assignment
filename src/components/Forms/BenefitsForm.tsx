// components/Forms/BenefitsForm.tsx
import React, { useState } from 'react';
import { X, Heart, Smile } from 'lucide-react';
import type { BenefitsData } from '../../types/addIngredient';

interface BenefitsFormProps {
  onNext: (data: BenefitsData) => void;
  onBack: () => void;
  initialData?: BenefitsData;
}

const BenefitsForm: React.FC<BenefitsFormProps> = ({ 
  onNext, 
  onBack, 
  initialData 
}) => {
  const [whyToUse, setWhyToUse] = useState<string[]>(initialData?.whyToUse || [
    'Lorem Ipsum Is Simply Dummy Text Of The Printing And Typesetting Industry. Lorem Ipsum Has Been.',
    'Lorem Ipsum Is Simply Dummy Text Of The Printing And Typesetting Industry. Lorem Ipsum Has Been.',
  ]);
  const [newWhyToUse, setNewWhyToUse] = useState('');

  const [benefits, setBenefits] = useState<string[]>(initialData?.benefits || [
    'Lorem Ipsum Is Simply Dummy Text Of The Printing And Typesetting Industry. Lorem Ipsum Has Been.',
    'Lorem Ipsum Is Simply Dummy Text Of The Printing And Typesetting Industry. Lorem Ipsum Has Been.',
    'Lorem Ipsum Is Simply Dummy Text Of The Printing And Typesetting Industry. Lorem Ipsum Has Been.',
  ]);
  const [newBenefit, setNewBenefit] = useState('');

  const [formData, setFormData] = useState({
    vata: initialData?.vata || '',
    kapha: initialData?.kapha || '',
    pitta: initialData?.pitta || '',
    vataReason: initialData?.vataReason || '',
    kaphaReason: initialData?.kaphaReason || '',
    pittaReason: initialData?.pittaReason || '',
  });

  const addWhyToUse = () => {
    if (newWhyToUse.trim()) {
      setWhyToUse([...whyToUse, newWhyToUse]);
      setNewWhyToUse('');
    }
  };

  const removeWhyToUse = (index: number) => {
    setWhyToUse(whyToUse.filter((_, i) => i !== index));
  };

  const addBenefit = () => {
    if (newBenefit.trim()) {
      setBenefits([...benefits, newBenefit]);
      setNewBenefit('');
    }
  };

  const removeBenefit = (index: number) => {
    setBenefits(benefits.filter((_, i) => i !== index));
  };

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const benefitsData: BenefitsData = {
      ...formData,
      whyToUse,
      benefits,
    };
    onNext(benefitsData);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-8">
      {/* Why To Use Section */}
      <div>
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Why To Use?</h3>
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
                className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
              />
              <button
                type="button"
                onClick={() => removeWhyToUse(index)}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <X className="w-5 h-5 text-gray-600" />
              </button>
            </div>
          ))}
          <div className="flex items-center gap-3">
            <input
              type="text"
              value={newWhyToUse}
              onChange={(e) => setNewWhyToUse(e.target.value)}
              placeholder="Enter Here"
              className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
            />
            <button
              type="button"
              onClick={addWhyToUse}
              className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
            >
              <X className="w-5 h-5 text-gray-600" />
            </button>
          </div>
        </div>
        <button
          type="button"
          onClick={addWhyToUse}
          className="mt-3 text-sm text-green-700 font-medium hover:text-green-800"
        >
          Add Another Items
        </button>
      </div>

      {/* Prakriti Impact Section */}
      <div>
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Prakriti Impact</h3>
        <div className="grid grid-cols-3 gap-4 mb-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Vata<span className="text-red-500">*</span>
            </label>
            <select
              name="vata"
              value={formData.vata}
              onChange={handleChange}
              required
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
            >
              <option value="">Select</option>
              <option value="Balanced">Balanced</option>
              <option value="Mildly increasing">Mildly increasing</option>
              <option value="Unbalanced">Unbalanced</option>
              <option value="Aggravate">Aggravate</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Kapha<span className="text-red-500">*</span>
            </label>
            <select
              name="kapha"
              value={formData.kapha}
              onChange={handleChange}
              required
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
            >
              <option value="">Select</option>
              <option value="increase">Increase</option>
              <option value="decrease">Decrease</option>
              <option value="balance">Balance</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Pitta<span className="text-red-500">*</span>
            </label>
            <select
              name="pitta"
              value={formData.pitta}
              onChange={handleChange}
              required
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
            >
              <option value="">Select</option>
              <option value="increase">Increase</option>
              <option value="decrease">Decrease</option>
              <option value="balance">Balance</option>
            </select>
          </div>
        </div>

        <div className="grid grid-cols-3 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Vata Reason</label>
            <input
              type="text"
              name="vataReason"
              value={formData.vataReason}
              onChange={handleChange}
              placeholder="Type here..."
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Kapha Reason</label>
            <input
              type="text"
              name="kaphaReason"
              value={formData.kaphaReason}
              onChange={handleChange}
              placeholder="Type here..."
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Pitta Reason</label>
            <input
              type="text"
              name="pittaReason"
              value={formData.pittaReason}
              onChange={handleChange}
              placeholder="Type here..."
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
            />
          </div>
        </div>
      </div>

      {/* Benefits Section */}
      <div>
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Benefits</h3>
        <div className="space-y-3">
          {benefits.map((item, index) => (
            <div key={index} className="flex items-center gap-3">
              {index === 0 && (
                <div className="w-20 h-16 border-2 border-dashed border-gray-300 rounded-lg bg-green-50 flex items-center justify-center flex-shrink-0">
                  <Heart className="w-6 h-6 text-red-500" fill="currentColor" />
                </div>
              )}
              {index > 0 && (
                <button
                  type="button"
                  className="w-20 h-16 border border-gray-300 rounded-lg bg-white flex flex-col items-center justify-center flex-shrink-0 hover:bg-gray-50"
                >
                  <Smile className="w-5 h-5 text-gray-400" />
                  <span className="text-[10px] text-gray-600 mt-1">Add Emoji</span>
                </button>
              )}
              <input
                type="text"
                value={item}
                onChange={(e) => {
                  const updated = [...benefits];
                  updated[index] = e.target.value;
                  setBenefits(updated);
                }}
                className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
              />
              <button
                type="button"
                onClick={() => removeBenefit(index)}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <X className="w-5 h-5 text-gray-600" />
              </button>
            </div>
          ))}
        </div>
        <button
          type="button"
          onClick={addBenefit}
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

export default BenefitsForm;
