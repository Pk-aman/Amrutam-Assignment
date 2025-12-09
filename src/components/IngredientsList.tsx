// components/IngredientsList.tsx
import React, { useState } from 'react';
import { Search, Plus, Download, ArrowUpDown, ChevronLeft, ChevronRight } from 'lucide-react';
import type { Ingredient } from '../types/ingredient';
import IngredientRow from './IngredientRow';

interface IngredientsListProps {
  onNavigateToAdd?: () => void;
}

const IngredientsList: React.FC<IngredientsListProps> = ({ onNavigateToAdd }) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedItems, setSelectedItems] = useState<string[]>([]);
  const [currentPage, setCurrentPage] = useState(1);
  const itemsPerPage = 5;

  // Sample data
  const ingredients: Ingredient[] = [
    {
      id: '1',
      name: 'Khus Khus',
      icon: '🌰',
      description: 'A versatile herb that enhances fertility and aids in treating insomnia. It has a calming...',
      status: 'Active',
    },
    {
      id: '2',
      name: 'Rakta Chandan',
      icon: '🌺',
      description: 'Also known as Red Sandalwood, this herb is prized for its skin-enhancing properties. It...',
      status: 'Active',
    },
    {
      id: '3',
      name: 'Swarn Bhashm',
      icon: '🔶',
      description: 'A metallic preparation in Ayurveda, believed to enhance stamina, strength, and overa...',
      status: 'Active',
    },
    {
      id: '4',
      name: 'Giloy',
      icon: '🌿',
      description: 'A powerful immunomodulator that boosts overall immunity. It also aids in digestion a...',
      status: 'Active',
    },
    {
      id: '5',
      name: 'Bhringraj',
      icon: '🌰',
      description: 'Known as the \'King of Hair\', this herb is renowned for preventing hair loss and treating...',
      status: 'Active',
    },
  ];

  // Filter ingredients based on search
  const filteredIngredients = ingredients.filter(ingredient =>
    ingredient.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    ingredient.description.toLowerCase().includes(searchQuery.toLowerCase())
  );

  // Pagination logic
  const totalPages = Math.ceil(filteredIngredients.length / itemsPerPage);
  const startIndex = (currentPage - 1) * itemsPerPage;
  const paginatedIngredients = filteredIngredients.slice(startIndex, startIndex + itemsPerPage);

  // Handle select/deselect
  const handleSelect = (id: string) => {
    setSelectedItems(prev =>
      prev.includes(id) ? prev.filter(item => item !== id) : [...prev, id]
    );
  };

  const handleSelectAll = () => {
    if (selectedItems.length === paginatedIngredients.length) {
      setSelectedItems([]);
    } else {
      setSelectedItems(paginatedIngredients.map(ing => ing.id));
    }
  };

  const handleAddClick = () => {
    console.log('Add button clicked, onNavigateToAdd:', onNavigateToAdd);
    if (onNavigateToAdd) {
      onNavigateToAdd();
    } else {
      console.error('onNavigateToAdd is not defined');
    }
  };

  return (
    <div className="min-h-screen px-4 w-full">
      <div className="max-w-7xl mx-auto">
        {/* Page Title */}
        <h1 className="text-2xl font-semibold text-gray-500 mb-6">Ingredients</h1>

        {/* Card Container */}
        <div className="bg-white rounded-lg shadow-sm">
          {/* Header Section */}
          <div className="p-6 border-b border-gray-200">
            <div className="flex items-center justify-between gap-4">
              
              <div className='flex gap-5 items-center justify-between'>
                {/* Title */}
                <h2 className="text-xl font-semibold text-gray-900">Ingredients List</h2>
                {/* Search */}
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                  <input
                    type="text"
                    placeholder="Search here"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    className="pl-10 pr-4 py-2 w-64 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
                  />
                </div>

                {/* Add Button */}
                <button 
                  onClick={handleAddClick}
                  className="p-2 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors"
                  type="button"
                >
                  <Plus className="w-5 h-5 text-gray-700" />
                </button>
              </div>

              <div className="flex items-center gap-3">
                {/* Download Button */}
                <button className="p-2 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors">
                  <Download className="w-5 h-5 text-gray-700" />
                </button>

                {/* Sort Button */}
                <button className="p-2 bg-gray-100 hover:bg-gray-200 rounded-lg transition-colors">
                  <ArrowUpDown className="w-5 h-5 text-gray-700" />
                </button>
              </div>
            </div>
          </div>

          {/* Table Header */}
          <div className="flex items-center gap-4 py-3 px-6 bg-gray-50 border-b border-gray-200">
            <div className="flex-shrink-0">
              <button
                onClick={handleSelectAll}
                className={`w-5 h-5 rounded-full border-2 flex items-center justify-center cursor-pointer transition-all ${
                  selectedItems.length === paginatedIngredients.length && paginatedIngredients.length > 0
                    ? 'bg-green-600 border-green-600'
                    : 'bg-white border-gray-300 hover:border-gray-400'
                }`}
              >
                {selectedItems.length === paginatedIngredients.length && paginatedIngredients.length > 0 && (
                  <svg className="w-3 h-3 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                  </svg>
                )}
              </button>
            </div>
            <div className="flex-shrink-0 w-10"></div>
            <div className="w-48 flex-shrink-0">
              <p className="text-sm font-semibold text-gray-900">Ingredients</p>
            </div>
            <div className="flex-1">
              <p className="text-sm font-semibold text-gray-900">Description</p>
            </div>
            <div className="w-24 flex-shrink-0 text-right">
              <p className="text-sm font-semibold text-gray-900">Status</p>
            </div>
          </div>

          {/* Table Body */}
          <div>
            {paginatedIngredients.map((ingredient) => (
              <IngredientRow
                key={ingredient.id}
                ingredient={ingredient}
                isSelected={selectedItems.includes(ingredient.id)}
                onSelect={handleSelect}
              />
            ))}
          </div>

          {/* Pagination */}
          <div className="flex items-center justify-end gap-2 p-4 border-t border-gray-200">
            <button
              onClick={() => setCurrentPage(prev => Math.max(1, prev - 1))}
              disabled={currentPage === 1}
              className="p-2 hover:bg-gray-100 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <ChevronLeft className="w-5 h-5 text-gray-600" />
            </button>

            {[...Array(totalPages)].map((_, index) => (
              <button
                key={index + 1}
                onClick={() => setCurrentPage(index + 1)}
                className={`min-w-[40px] h-10 px-3 rounded-lg font-medium transition-colors ${
                  currentPage === index + 1
                    ? 'bg-gray-900 text-white'
                    : 'bg-white text-gray-700 hover:bg-gray-100 border border-gray-300'
                }`}
              >
                {index + 1}
              </button>
            ))}

            <button
              onClick={() => setCurrentPage(prev => Math.min(totalPages, prev + 1))}
              disabled={currentPage === totalPages}
              className="p-2 hover:bg-gray-100 rounded-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
            >
              <ChevronRight className="w-5 h-5 text-gray-600" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default IngredientsList;
