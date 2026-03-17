import React from 'react';

interface FormFieldProps {
  label: string;
  error?: string;
  required?: boolean;
  hint?: string;
  children: React.ReactNode;
}

const FormField: React.FC<FormFieldProps> = ({
  label,
  error,
  required = false,
  hint,
  children,
}) => (
  <div className="space-y-2">
    <label className="font-mono text-sm text-white flex items-center gap-1">
      {label}
      {required && <span className="text-mc-redstone">*</span>}
    </label>
    
    {children}
    
    {hint && !error && (
      <p className="font-mono text-xs text-gray-400">{hint}</p>
    )}
    
    {error && (
      <p className="font-mono text-xs text-mc-redstone flex items-center gap-1">
        <span>⚠️</span>
        {error}
      </p>
    )}
  </div>
);

export default FormField;
