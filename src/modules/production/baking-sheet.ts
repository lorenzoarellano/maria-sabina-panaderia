import type { ProductLine } from '../catalog/types.ts';
import type { OrderStatus } from '../orders/state.ts';

export interface BakingOrderItem {
  productId: string;
  sku: string;
  name: string;
  line: ProductLine;
  quantity: number;
}

export interface BakingOrderInput {
  id: string;
  status: OrderStatus;
  targetBakeDate: string; // YYYY-MM-DD
  items: BakingOrderItem[];
}

export interface BakingSheetRow {
  productId: string;
  sku: string;
  name: string;
  line: ProductLine;
  totalUnits: number;
  orderCount: number;
}

const DEFAULT_CUTOFF_HOUR = 18;

/**
 * Assigns the bakery's target baking date (`YYYY-MM-DD`) using local kitchen clock.
 * Orders confirmed after 18:00 miss the 04:00 AM oven cycle and shift one extra day.
 */
export function resolveTargetBakeDate(
  confirmedAt: Date,
  cutoffHour: number = DEFAULT_CUTOFF_HOUR,
): string {
  const bakeDate = new Date(confirmedAt);
  const daysToAdd = confirmedAt.getHours() >= cutoffHour ? 2 : 1;
  bakeDate.setDate(bakeDate.getDate() + daysToAdd);

  const year = bakeDate.getFullYear();
  const month = String(bakeDate.getMonth() + 1).padStart(2, '0');
  const day = String(bakeDate.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

/**
 * Consolidates all confirmed/baking orders for a single morning into kitchen batch totals.
 */
export function buildDailyBakingSheet(
  targetBakeDate: string,
  orders: readonly BakingOrderInput[],
): BakingSheetRow[] {
  const byProduct = new Map<string, BakingSheetRow>();

  for (const order of orders) {
    if (order.targetBakeDate !== targetBakeDate) continue;
    if (order.status !== 'confirmed' && order.status !== 'baking') continue;

    for (const item of order.items) {
      const existing = byProduct.get(item.productId);
      if (existing) {
        existing.totalUnits += item.quantity;
        existing.orderCount += 1;
      } else {
        byProduct.set(item.productId, {
          productId: item.productId,
          sku: item.sku,
          name: item.name,
          line: item.line,
          totalUnits: item.quantity,
          orderCount: 1,
        });
      }
    }
  }

  return Array.from(byProduct.values()).sort((a, b) => a.sku.localeCompare(b.sku));
}
