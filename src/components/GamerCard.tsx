import { motion } from 'motion/react';
import { type ReactNode } from 'react';

interface GamerCardProps {
  children: ReactNode;
  className?: string;
  title?: string;
  variant?: 'crimson' | 'gold' | 'default';
}

export default function GamerCard({ children, className = '', title, variant = 'default' }: GamerCardProps) {
  const accentColor = variant === 'crimson' ? 'border-neon-crimson/30' : variant === 'gold' ? 'border-neon-gold/30' : 'border-glass-border';

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className={`frosted-glass rounded-xl overflow-hidden ${accentColor} ${className}`}
    >
      {title && (
        <div className="px-6 py-4 border-b border-glass-border flex items-center justify-between bg-black/20">
          <h3 className="font-sans text-xs font-bold uppercase tracking-widest text-text-bright">
            {title}
          </h3>
          <div className="flex gap-1">
            <div className={`w-1.5 h-1.5 rounded-full ${variant === 'crimson' ? 'bg-neon-crimson shadow-[0_0_8px_var(--color-neon-crimson)]' : variant === 'gold' ? 'bg-neon-gold shadow-[0_0_8px_var(--color-neon-gold)]' : 'bg-gray-600'}`} />
          </div>
        </div>
      )}
      <div className="p-6">
        {children}
      </div>
    </motion.div>
  );
}
