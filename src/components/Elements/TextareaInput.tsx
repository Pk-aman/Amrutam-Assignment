import type { ChangeEvent } from "react";

interface FloatingLabelTextareaProps {
  label: string;
  value: string;
  placeholder?: string;
  required?: boolean;
  onChange: (event: ChangeEvent<HTMLTextAreaElement>) => void;
  name: string;
  rows?: number;
  className?: string;
}

const TextareaInput: React.FC<FloatingLabelTextareaProps> = ({
  label,
  value,
  placeholder = "",
  required = false,
  onChange,
  name,
  rows = 4,
  className = "",
}) => {
  return (
    <div className={`relative ${className}`}>
      <textarea
        name={name}
        id={name}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        rows={rows}
        className="w-full px-4 py-2 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent resize-none"
      />
      <label
        htmlFor={name}
        className="absolute left-3 -top-2.5 bg-white px-1 text-sm text-gray-600"
      >
        {label}
        {required && <span className="text-red-500 ml-1">*</span>}
      </label>
    </div>
  );
};

export default TextareaInput;
