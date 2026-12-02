export type RemissionPaymentStatus = 'pending' | 'partial' | 'paid';

export interface RemissionNote {
  folio: string; // Format: REM-YYYYMMDD-NNN
  orderId: string;
  clientName: string;
  deliveryDate: string;
  totalCents: number;
  paidCents: number;
  paymentStatus: RemissionPaymentStatus;
}
