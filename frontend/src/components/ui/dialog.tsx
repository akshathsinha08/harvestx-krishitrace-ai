import React from 'react';
import { cn } from '../common/utils';
import { X } from 'lucide-react';

interface DialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  children?: React.ReactNode;
  className?: string;
}

const Dialog = ({ open, onOpenChange, children, className }: DialogProps) => {
  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto">
      <div className="relative">
        {/* Background overlay */}
        <div
          className="fixed inset-0 bg-black/50 transition-opacity"
          onClick={() => onOpenChange(false)}
          aria-label="Close dialog"
        />

        {/* Dialog container */}
        <div
          className={cn(
            'relative bg-white rounded-xl shadow-xl max-w-lg w-full mx-auto my-8',
            className
          )}
        >
          {children}
        </div>
      </div>
    </div>
  );
};

interface DialogTriggerProps {
  asChild?: boolean;
  children: React.ReactNode;
}

const DialogTrigger: React.FC<DialogTriggerProps> = ({ children }) => {
  return <>{children}</>;
};

interface DialogHeaderProps {
  children: React.ReactNode;
  className?: string;
}

const DialogHeader: React.FC<DialogHeaderProps> = ({ children, className }) => {
  return (
    <div className={cn('flex justify-between items-center p-6 border-b border-slate-200', className)}>
      <h2 className="text-xl font-semibold text-slate-900">{children}</h2>
    </div>
  );
};

interface DialogFooterProps {
  children: React.ReactNode;
  className?: string;
}

const DialogFooter: React.FC<DialogFooterProps> = ({ children, className }) => {
  return (
    <div className={cn('flex justify-end gap-3 p-6 border-t border-slate-200', className)}>
      {children}
    </div>
  );
};

interface DialogContentProps {
  children: React.ReactNode;
  className?: string;
}

const DialogContent: React.FC<DialogContentProps> = ({ children, className }) => {
  return <div className={cn('p-6', className)}>{children}</div>;
};

interface DialogCloseProps {
  children?: React.ReactNode;
  className?: string;
  onClick?: () => void;
}

const DialogClose: React.FC<DialogCloseProps> = ({ children, className, onClick }) => {
  return (
    <button
      onClick={onClick}
      className={cn('absolute top-4 right-4 p-2 hover:bg-slate-100 rounded-full transition-colors', className)}
      aria-label="Close"
    >
      {children ?? <X size={20} />}
    </button>
  );
};

export {
  Dialog,
  DialogTrigger,
  DialogHeader,
  DialogFooter,
  DialogContent,
  DialogClose,
};
