import { Users } from 'lucide-react';

interface TeamLogoProps {
  url: string | null;
  name: string;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export default function TeamLogo({ url, name, size = 'md', className = '' }: TeamLogoProps) {
  const sizes = {
    sm: 'w-8 h-8',
    md: 'w-12 h-12',
    lg: 'w-20 h-20',
  };

  return (
    <div className={`${sizes[size]} rounded-lg overflow-hidden border border-glass-border bg-midnight flex items-center justify-center shrink-0 ${className}`}>
      {url ? (
        <img src={url} alt={name} className="w-full h-full object-cover" referrerPolicy="no-referrer" />
      ) : (
        <Users className="w-1/2 h-1/2 text-gray-600" />
      )}
    </div>
  );
}
