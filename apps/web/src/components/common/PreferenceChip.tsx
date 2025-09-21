'use client';

import { useState } from 'react';

export default function PreferenceChip({ label, onSelect }) {
  const [isSelected, setIsSelected] = useState(false);

  const handleClick = () => {
    setIsSelected(!isSelected);
    onSelect(label, !isSelected);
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
