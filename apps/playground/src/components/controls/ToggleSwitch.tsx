import React from 'react';

interface ToggleSwitchProps {
  label: string;
  checked: boolean;
  onChange: (checked: boolean) => void;
}

export const ToggleSwitch: React.FC<ToggleSwitchProps> = ({ label, checked, onChange }) => {
  const switchId = label.replace(/\s+/g, '-').toLowerCase();

  return (
    <label htmlFor={switchId} className="flex items-center cursor-pointer justify-between w-full">
      <span className="text-sm font-medium text-gray-700 dark:text-gray-300">{label}</span>
      <div className="relative">
        <input
          id={switchId}
          type="checkbox"
          className="peer sr-only"
          checked={checked}
          onChange={(e) => onChange(e.target.checked)}
          aria-label={label}
        />
        <div className={`block w-10 h-6 rounded-full transition-colors peer-focus:ring-2 peer-focus:ring-offset-2 peer-focus:ring-blue-500 dark:peer-focus:ring-offset-gray-900 ${checked ? 'bg-blue-500' : 'bg-gray-300 dark:bg-gray-600'}`}></div>
        <div className={`absolute left-1 top-1 bg-white w-4 h-4 rounded-full transition-transform ${checked ? 'translate-x-4' : ''}`}></div>
      </div>
    </label>
  );
};
