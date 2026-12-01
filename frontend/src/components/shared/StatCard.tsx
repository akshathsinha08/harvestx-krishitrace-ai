/**
 * Stat Card Component for Dashboards
 * Displays key metrics with icons and trend indicators
 */
import React from 'react';
import { cn } from '../common/utils';
import { ArrowDown, ArrowUp } from 'lucide-react';

interface StatCardProps {
  title: string;
  value: string | number;
  icon: React.ReactNode;
  change?: number; // percentage change
  changeType?: 'increase' | 'decrease' | 'neutral';
  className?: string;
  bgColor?: 'success' | 'warning' | 'danger' | 'default';
  href?: string;
}

const StatCard: React.FC<StatCardProps> = ({
  title,
  value,
  icon,
  change,
  changeType = 'neutral',
  className,
  bgColor = 'default',
  href,
}) => {
  const getChangeColor = () => {
    switch (changeType) {
      case 'increase':
        return 'text-green-600';
      case 'decrease':
        return 'text-red-600';
      default:
        return 'text-slate-500';
    }
  };

  const getBgColors = () => {
    switch (bgColor) {
      case 'success':
        return 'bg-green-50 border-green-200';
      case 'warning':
        return 'bg-amber-50 border-amber-200';
      case 'danger':
        return 'bg-red-50 border-red-200';
      default:
        return 'bg-white border-slate-200';
    }
  };

  const getIconColor = () => {
    switch (bgColor) {
      case 'success':
        return 'text-green-600';
      case 'warning':
        return 'text-amber-600';
      case 'danger':
        return 'text-red-600';
      default:
        return 'text-secondary';
    }
  };

  const content = (
    <div className={cn(`rounded-xl shadow-sm p-4 border`, getBgColors(), className)}>
      <div className="flex items-center gap-3">
        <div className={cn('p-2 bg-white rounded-full', getIconColor())}>
          {icon}
        </div>
        <div>
          <p className="text-xs text-slate-500">{title}</p>
          <p className="text-xl font-bold text-slate-900">{value}</p>
        </div>
      </div>
      {change !== undefined && (
        <div className="mt-4 flex items-center gap-1 text-xs">
          {change > 0 ? <ArrowUp size={12} /> : <ArrowDown className="rotate-180" size={12} />}
          <span className={getChangeColor()}>
            {Math.abs(change) > 0 ? `+${change}%` : `${change}%`} from last month
          </span>
        </div>
      )}
    </div>
  );

  return href ? <a href={href} className="block hover:shadow-md transition-shadow">{content}</a> : content;
};

export default StatCard;
export { StatCard };