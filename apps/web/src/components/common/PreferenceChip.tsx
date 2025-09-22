'use client';

import { useState } from 'react';

export default function PreferenceChip({ label, onSelect, selected }) {
  const [internalSelected, setInternalSelected] = useState(false);
  const isSelected = selected !== undefined ? selected : internalSelected;

  const handleClick = () => {
    if (selected === undefined) {
      setInternalSelected(!internalSelected);
    }
    onSelect();
  };

  return (
    <button
      type="button"
      onClick={handleClick}
      className={`px-4 py-2 rounded-full ${isSelected ? 'bg-blue-500 text-white' : 'bg-gray-200'}`}>
      {label}
    </button>
  );
}
