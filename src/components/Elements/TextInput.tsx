import type { ChangeEvent } from 'react';

interface FloatingLabelInputProps {
  label: string;
  value: string;
  placeholder?: string;
  required?: boolean;
  onChange: (event: ChangeEvent<HTMLInputElement>) => void;
  name: string;
  type?: string;
  className?: string;
}

const TextInput: React.FC<FloatingLabelInputProps> = ({
  label,
  value,
  placeholder = ' ',
  required = false,
  onChange,
  name,
  type = 'text',
  className = ''
}) => {
  return (
    <div className={`relative ${className}`}>
      <input
        type={type}
        name={name}
        id={name}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className="w-full px-4 py-2 h-13 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent"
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

export default TextInput;
