import React from 'react';
import type { FormFieldConfig } from '../../types/workflow';

interface FormInputProps {
  field: FormFieldConfig;
  register: any;
}

export const FormInput: React.FC<FormInputProps> = ({
  field,
  register,
}) => {
  const baseClasses =
    'w-full px-3 py-2 border border-gray-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500';

  switch (field.type) {
    case 'text':
      return (
        <input
          type="text"
          placeholder={field.placeholder}
          {...register(field.name)}
          className={baseClasses}
        />
      );

    case 'textarea':
      return (
        <textarea
          placeholder={field.placeholder}
          rows={3}
          {...register(field.name)}
          className={baseClasses}
        />
      );

    case 'date':
      return (
        <input
          type="date"
          {...register(field.name)}
          className={baseClasses}
        />
      );

    case 'number':
      return (
        <input
          type="number"
          placeholder={field.placeholder}
          {...register(field.name)}
          className={baseClasses}
        />
      );

    case 'select':
      return (
        <select
          {...register(field.name)}
          className={baseClasses}
        >
          <option value="">-- Select --</option>
          {field.options?.map((opt) => (
            <option key={opt.value} value={opt.value}>
              {opt.label}
            </option>
          ))}
        </select>
      );

    case 'checkbox':
      return (
        <label className="flex items-center cursor-pointer">
          <input
            type="checkbox"
            {...register(field.name)}
            className="w-4 h-4"
          />
          <span className="ml-2 text-sm text-gray-700">{field.label}</span>
        </label>
      );

    default:
      return null;
  }
};
