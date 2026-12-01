/**
 * Status Badge Component
 * Visual status indicators for compliance, verification, and batch states
 */
import React from 'react';
import { cn } from '../common/utils';
import { CheckCircle, Clock, AlertCircle, XCircle, Shield } from 'lucide-react';

type StatusVariant = 'success' | 'warning' | 'danger' | 'info' | 'default';
type StatusType = 'compliance' | 'verification' | 'batch' | 'harvest';

interface StatusBadgeProps {
  status: string;
  type?: StatusType;
  className?: string;
  showIcon?: boolean;
}

const statusConfigs: Record<StatusType, Record<string, { variant: StatusVariant; label: string; Icon: React.ElementType }>> = {
  compliance: {
    compliant: { variant: 'success', label: 'Compliant', Icon: CheckCircle },
    'non-compliant': { variant: 'danger', label: 'Non-Compliance', Icon: AlertCircle },
    pending: { variant: 'warning', label: 'Pending', Icon: Clock },
  },
  verification: {
    verified: { variant: 'success', label: 'Verified', Icon: Shield },
    pending: { variant: 'warning', label: 'Pending', Icon: Clock },
    expired: { variant: 'danger', label: 'Expired', Icon: XCircle },
  },
  batch: {
    created: { variant: 'info', label: 'Created', Icon: Clock },
    verified: { variant: 'success', label: 'Verified', Icon: CheckCircle },
    expired: { variant: 'danger', label: 'Expired', Icon: XCircle },
    sold: { variant: 'success', label: 'Sold', Icon: CheckCircle },
  },
  harvest: {
    eligible: { variant: 'success', label: 'Eligible', Icon: CheckCircle },
    ineligible: { variant: 'danger', label: 'Ineligible', Icon: XCircle },
    pending_verification: { variant: 'warning', label: 'Pending', Icon: Clock },
  },
};

const variantClasses: Record<StatusVariant, string> = {
  success: 'bg-green-100 text-green-800 border-green-200',
  warning: 'bg-amber-100 text-amber-800 border-amber-200',
  danger: 'bg-red-100 text-red-800 border-red-200',
  info: 'bg-blue-100 text-blue-800 border-blue-200',
  default: 'bg-slate-100 text-slate-800 border-slate-200',
};

export const StatusBadge: React.FC<StatusBadgeProps> = ({
  status,
  type = 'verification',
  className,
  showIcon = true,
}) => {
  const config = statusConfigs[type][status] || {
    variant: 'default',
    label: status,
    Icon: Clock,
  };

  const BadgeIcon = config.Icon;

  return (
    <span
      className={cn(
        'inline-flex items-center gap-1.5 px-2.5 py-0.5 rounded-full text-xs font-medium',
        variantClasses[config.variant],
        className,
      )}
    >
      {showIcon && <BadgeIcon size={12} />}
      {config.label}
    </span>
  );
};