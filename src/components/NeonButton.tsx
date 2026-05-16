import { motion } from 'motion/react';
import { type ReactNode } from 'react';

interface NeonButtonProps {
  children: ReactNode;
  onClick?: () => void;
  className?: string;
  variant?: 'crimson' | 'gold' | 'ghost';
  disabled?: boolean;
  type?: 'button' | 'submit';
}

export default function NeonButton({ children, onClick, className = '', variant = 'crimson', disabled, type = 'button' }: NeonButtonProps) {
  const variants = {
    crimson: 'bg-neon-crimson/10 text-white border-neon-crimson/50 hover:bg-neon-crimson hover:shadow-[0_0_12px_var(--color-neon-crimson)]',
    gold: 'bg-neon-gold/10 text-neon-gold border-neon-gold/50 hover:bg-neon-gold hover:text-black hover:shadow-[0_0_12px_var(--color-neon-gold)]',
    ghost: 'bg-white/5 text-text-primary border-white/10 hover:bg-white/10 hover:text-white',
  };

  return (
    <motion.button
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      type={type}
      disabled={disabled}
      onClick={onClick}
      className={`px-4 py-2 border rounded-md font-mono text-sm uppercase tracking-wider transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed ${variants[variant]} ${className}`}
    >
      {children}
    </motion.button>
  );
}
