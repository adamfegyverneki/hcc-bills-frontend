import { InvoiceStatus } from '../types';

interface BadgeProps {
  status: InvoiceStatus;
  className?: string;
}

export function Badge({ status, className = "" }: BadgeProps) {
  const styles: Record<InvoiceStatus, string> = {
    'Pending': 'bg-amber-100 text-amber-700 border-amber-200',
    'Approved': 'bg-emerald-100 text-emerald-700 border-emerald-200',
    'Extraction Failed': 'bg-rose-100 text-rose-700 border-rose-200',
    'Error': 'bg-red-100 text-red-700 border-red-200',
  };

  const labels: Record<InvoiceStatus, string> = {
    'Pending': 'Függőben',
    'Approved': 'Jóváhagyva',
    'Extraction Failed': 'Sikertelen kinyerés',
    'Error': 'Hiba',
  };

  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium border ${styles[status]} ${className}`}>
      {labels[status]}
    </span>
  );
}
