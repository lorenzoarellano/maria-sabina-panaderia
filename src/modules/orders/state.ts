export type OrderStatus =
  | 'draft'
  | 'confirmed'
  | 'baking'
  | 'in_route'
  | 'delivered'
  | 'cancelled';

const ALLOWED_TRANSITIONS: Record<OrderStatus, readonly OrderStatus[]> = {
  draft: ['confirmed', 'cancelled'],
  confirmed: ['baking', 'cancelled'],
  baking: ['in_route'],
  in_route: ['delivered'],
  delivered: [],
  cancelled: [],
};

/**
 * Deterministic order lifecycle guard.
 * Prevents cancellations once dough and oven capacity are committed (`baking`).
 */
export function transitionOrderStatus(current: OrderStatus, next: OrderStatus): OrderStatus {
  const allowed = ALLOWED_TRANSITIONS[current];
  if (!allowed.includes(next)) {
    throw new Error(`Invalid order status transition: ${current} -> ${next}`);
  }
  return next;
}
