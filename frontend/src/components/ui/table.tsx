import React from 'react';
import { cn } from '../common/utils';

interface TableProps {
  children: React.ReactNode;
  className?: string;
}

const Table = ({ children, className }: TableProps) => {
  return (
    <div className="overflow-x-auto">
      <table className={cn('w-full text-left table-auto border-collapse', className)}>
        {children}
      </table>
    </div>
  );
};

interface TableHeaderProps {
  children: React.ReactNode;
  className?: string;
}

const TableHeader = ({ children, className }: TableHeaderProps) => {
  return (
    <thead className={cn('bg-slate-100', className)}>
      <tr>{children}</tr>
    </thead>
  );
};

interface TableBodyProps {
  children: React.ReactNode;
  className?: string;
}

const TableBody = ({ children, className }: TableBodyProps) => {
  return <tbody className={cn('divide-y divide-slate-200', className)}>{children}</tbody>;
};

interface TableRowProps {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
}

const TableRow = ({ children, className, onClick }: TableRowProps) => {
  return (
    <tr
      className={cn('hover:bg-slate-50 transition-colors', onClick && 'cursor-pointer', className)}
      onClick={onClick}
    >
      {children}
    </tr>
  );
};

interface TableHeadProps {
  children: React.ReactNode;
  className?: string;
}

const TableHead = ({ children, className }: TableHeadProps) => {
  return (
    <th
      className={cn(
        'px-4 py-3 text-xs font-medium text-slate-600 uppercase tracking-wider',
        className
      )}
    >
      {children}
    </th>
  );
};

interface TableCellProps {
  children: React.ReactNode;
  className?: string;
}

const TableCell = ({ children, className }: TableCellProps) => {
  return (
    <td className={cn('px-4 py-3 text-sm text-slate-900', className)}>
      {children}
    </td>
  );
};

export {
  Table,
  TableHeader,
  TableBody,
  TableRow,
  TableHead,
  TableCell,
};