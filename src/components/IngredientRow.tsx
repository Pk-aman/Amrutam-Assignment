import React from "react";
import type { IngredientRowProps } from "../types/interfaces";

const IngredientRow: React.FC<IngredientRowProps> = ({
  ingredient,
  isSelected,
  onSelect,
}) => {
  return (
    <div className="flex items-center gap-4 py-4 px-6 border-b border-gray-200 hover:bg-gray-50 transition-colors">
      {/* Checkbox */}
      <div className="flex-shrink-0">
        <input
          type="checkbox"
          checked={isSelected}
          onChange={() => onSelect(ingredient.id)}
          className="w-5 h-5 rounded border-gray-300 text-green-600 focus:ring-green-500 cursor-pointer"
        />
      </div>

      {/* Icon */}
      <div className="flex-shrink-0">
        <div className="w-10 h-10 flex items-center justify-center text-2xl">
          {ingredient.icon}
        </div>
      </div>

      {/* Name */}
      <div className="w-48 flex-shrink-0">
        <p className="text-gray-900 font-medium">{ingredient.name}</p>
      </div>

      {/* Description */}
      <div className="flex-1 min-w-0 shrink-1">
        <p className="text-gray-700 text-sm truncate">
          {ingredient.description}
        </p>
      </div>

      {/* Status */}
      <div className="w-24 flex-shrink-0 text-right">
        <span className="text-green-600 font-semibold">
          {ingredient.status}
        </span>
      </div>
    </div>
  );
};

export default IngredientRow;
