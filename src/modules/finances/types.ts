export type ExpenseCategory =
  | 'ingredients'
  | 'gas_energy'
  | 'packaging'
  | 'delivery'
  | 'labor'
  | 'other';

export interface BakeryExpense {
  id: string;
  recordedAt: string;
  category: ExpenseCategory;
  description: string;
  amountCents: number;
}

export interface PeriodFinancialSummary {
  periodLabel: string;
  grossRevenueCents: number;
  totalExpensesCents: number;
  netProfitCents: number;
}
