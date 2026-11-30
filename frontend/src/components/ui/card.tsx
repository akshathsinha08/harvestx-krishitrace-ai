import React from 'react';
import { cn } from '../common/utils';

interface CardProps {
  children: React.ReactNode;
  className?: string;
}

export const Card: React.FC<CardProps> = ({ children, className }) => {
  return (
    <div className={cn('bg-white border border-slate-200 rounded-xl shadow-sm p-6', className)}>
      {children}
    </div>
  );
};