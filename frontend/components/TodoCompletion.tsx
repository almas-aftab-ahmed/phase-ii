'use client';

import { useState } from 'react';

interface TodoCompletionProps {
  id: string;
  isCompleted: boolean;
  onToggle: (id: string) => void;
}

export default function TodoCompletion({ id, isCompleted, onToggle }: TodoCompletionProps) {
  const [isChecked, setIsChecked] = useState(isCompleted);

  const handleChange = () => {
    const newCheckedState = !isChecked;
    setIsChecked(newCheckedState);
    onToggle(id);
  };

  return (
    <input
      type="checkbox"
      checked={isChecked}
      onChange={handleChange}
      className="h-4 w-4 text-indigo-600 focus:ring-indigo-500 border-gray-300 rounded"
    />
  );
}