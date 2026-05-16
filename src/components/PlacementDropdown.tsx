import { Trophy } from 'lucide-react';

interface PlacementDropdownProps {
  value: number;
  onChange: (val: number) => void;
  usedPlacements: number[];
  className?: string;
}

export default function PlacementDropdown({ value, onChange, usedPlacements, className = '' }: PlacementDropdownProps) {
  const placements = Array.from({ length: 12 }, (_, i) => i + 1);

  return (
    <div className={`relative ${className}`}>
      <select
        value={value}
        onChange={(e) => onChange(parseInt(e.target.value, 10))}
        className="appearance-none bg-midnight border border-glass-border rounded-md pl-10 pr-4 py-2 font-mono text-sm focus:outline-none focus:border-neon-gold transition-colors w-full cursor-pointer hover:bg-white/5"
      >
        <option value={0}>Select Rank</option>
        {placements.map((p) => {
          const isUsed = usedPlacements.includes(p) && p !== value;
          return (
            <option key={p} value={p} disabled={isUsed}>
              {p}{p === 1 ? 'st' : p === 2 ? 'nd' : p === 3 ? 'rd' : 'th'} Place {isUsed ? '(Taken)' : ''}
            </option>
          );
        })}
      </select>
      <Trophy 
        className={`absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 ${value === 1 ? 'text-neon-gold' : 'text-gray-500'}`} 
      />
    </div>
  );
}
