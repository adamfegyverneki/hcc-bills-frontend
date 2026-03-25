export type InvoiceStatus = 'Pending' | 'Approved' | 'Extraction Failed' | 'Error';

export interface Driver {
  name: string;
  email: string;
}

export interface Invoice {
  id: string;
  thumbnail: string;
  documentUrl: string;
  fileName: string;
  driver: Driver;
  // AI Extracted / System fields
  country?: string;
  licensePlate?: string;
  date?: string;
  expenseType?: string;
  netAmount?: number | null;
  vatPercent?: number | null;
  grossAmount?: number;
  currency?: string;
  paymentMethod?: string | null;
  documentType?: string;
  merchant?: string;
  // Manual fields
  groupCode?: string;
  groupDate?: string;
  // Status and metadata
  status: InvoiceStatus;
  processedAt?: string;
  reviewedBy?: string;
  reviewedAt?: string;
}
