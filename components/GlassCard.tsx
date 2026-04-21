'use client';

import React from 'react';
import { motion } from 'motion/react';
import { cn } from '@/lib/utils';

interface GlassCardProps {
  title: string;
  description: string;
  icon: React.ReactNode;
  href: string;
  className?: string;
  glowColor?: string;
}

export function GlassCard({ title, description, icon, href, className }: GlassCardProps) {
  return (
    <motion.a
      href={href}
      target="_blank"
      rel="noopener noreferrer"
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.98 }}
      className={cn(
        "group relative glass-card-theme p-6 rounded-2xl flex items-center space-x-5",
        className
      )}
    >
      <div className="w-12 h-12 bg-white/5 rounded-full flex items-center justify-center text-cyan-400 group-hover:scale-110 transition-transform duration-300">
        {icon}
      </div>
      <div>
        <h3 className="text-white font-semibold group-hover:text-cyan-400 transition-colors duration-300">
          {title}
        </h3>
        <p className="text-xs text-slate-500 group-hover:text-slate-400 transition-colors duration-300">
          {description}
        </p>
      </div>
    </motion.a>
  );
}
