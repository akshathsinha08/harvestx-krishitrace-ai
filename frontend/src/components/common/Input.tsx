import React from 'react';

type InputProps = {
  label?: string;
  type?: string;
  value?: string;
  onChange?: (e: React.ChangeEvent<HTMLInputElement>) => void;
  placeholder?: string;
  required?: boolean;
  disabled?: boolean;
  className?: string;
  helpText?: string;
};

const Input = ({
  label,
  type = 'text',
  value,
  onChange,
  placeholder,
  required,
  disabled,
  className = '',
  helpText,
}: InputProps) => {
  return (
    <div className="w-full space-y-1.5">
      {label && (
        <label className="block text-sm font-medium text-slate-700">
          {label}
        </label>
      )}
      <input
        type={type}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        required={required}
        disabled={disabled}
        className={`w-full px-3 py-2 border rounded-lg bg-white text-slate-900 border-slate-300 focus:ring-2 focus:ring-secondary focus:border-transparent outline-none transition-all disabled:bg-slate-50 disabled:text-slate-400 ${className}`}
      />
      {helpText && <p className="text-xs text-slate-500">{helpText}</p>}
    </div>
  );
};

export default Input;
