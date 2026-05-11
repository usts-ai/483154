import { motion } from 'framer-motion';
import { ReactNode } from 'react';

type GlassCardProps = {
  children: ReactNode;
  className?: string;
  delay?: number;
};

export default function GlassCard({ children, className = '', delay = 0 }: GlassCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 28, scale: 0.96 }}
      whileInView={{ opacity: 1, y: 0, scale: 1 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.7, delay, ease: [0.22, 1, 0.36, 1] }}
      whileHover={{ y: -8, scale: 1.02 }}
      className={`rounded-[2rem] border border-white/15 bg-white/10 shadow-2xl shadow-black/25 backdrop-blur-2xl ${className}`}
    >
      {children}
    </motion.div>
  );
}
