import React from 'react';

interface NumericInputProps {
  value: number;
  onChange: (val: number) => void;
  min?: number;
  max?: number;
  className?: string;
}

export default function NumericInput({ value, onChange, min = 0, max = 50, className = '' }: NumericInputProps) {
  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const rawValue = e.target.value;
    
    // Block special characters like '-', '.', '+', 'e'
    if (/[e\+\-\.]/.test(rawValue)) {
      return;
    }

    const num = parseInt(rawValue, 10);
    
    if (isNaN(num)) {
      onChange(0);
      return;
    }

    // Clamping
    const clamped = Math.min(Math.max(num, min), max);
    onChange(clamped);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    // Block keys explicitly
    if (['e', 'E', '+', '-', '.'].includes(e.key)) {
      e.preventDefault();
    }
  };

  return (
    <input
      type="number"
      value={value === 0 && !value ? '' : value}
      onChange={handleChange}
      onKeyDown={handleKeyDown}
      min={min}
      max={max}
      className={`bg-midnight border border-glass-border rounded-md px-3 py-2 text-center font-mono text-lg focus:outline-none focus:border-neon-crimson transition-colors w-20 ${className}`}
    />
  );
}
