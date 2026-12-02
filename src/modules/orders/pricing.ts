import type { BakeryProduct } from '../catalog/types.ts';
import type { BakeryClient, ClientKind } from '../clients/types.ts';

export interface OrderLineInput {
  productId: string;
  quantity: number;
}

export interface PricedOrderLine {
  productId: string;
  sku: string;
  name: string;
  line: BakeryProduct['line'];
  quantity: number;
  unitPriceCents: number;
  subtotalCents: number;
}

export interface PricingResult {
  clientKind: ClientKind;
  lines: PricedOrderLine[];
  totalCents: number;
  hasMixedLines: boolean;
}

type PricingRule = (client: BakeryClient, product: BakeryProduct, quantity: number) => number;

/**
 * Strategy mapping per client kind.
 * Restaurants use negotiated contract pricing per SKU when configured;
 * independent distributors enforce batch minimums on sweet/special trays.
 */
const PRICING_STRATEGIES: Record<ClientKind, PricingRule> = {
  restaurant_b2b(client, product, quantity) {
    if (quantity < 1) {
      throw new Error(`Invalid quantity ${quantity} for ${product.sku}`);
    }
    return client.contractPricesCents?.[product.id] ?? product.baseUnitPriceCents;
  },

  special_distributor(_client, product, quantity) {
    if (quantity < product.minBatchUnits) {
      throw new Error(
        `Distributor order for ${product.sku} requires at least ${product.minBatchUnits} units`,
      );
    }
    if (quantity % product.minBatchUnits !== 0) {
      throw new Error(
        `Distributor order for ${product.sku} must be in multiples of ${product.minBatchUnits}`,
      );
    }
    return product.baseUnitPriceCents;
  },
};

/**
 * Computes authoritative order totals strictly on the server from catalog + client contracts.
 */
export function priceOrder(
  client: BakeryClient,
  items: OrderLineInput[],
  catalogById: ReadonlyMap<string, BakeryProduct>,
): PricingResult {
  if (items.length === 0) {
    throw new Error('Order must contain at least one item');
  }

  const strategy = PRICING_STRATEGIES[client.kind];
  const lines: PricedOrderLine[] = [];
  const seenLines = new Set<BakeryProduct['line']>();
  let totalCents = 0;

  for (const item of items) {
    const product = catalogById.get(item.productId);
    if (!product || !product.active) {
      throw new Error(`Product ${item.productId} is unavailable`);
    }

    const unitPriceCents = strategy(client, product, item.quantity);
    const subtotalCents = unitPriceCents * item.quantity;
    seenLines.add(product.line);
    totalCents += subtotalCents;

    lines.push({
      productId: product.id,
      sku: product.sku,
      name: product.name,
      line: product.line,
      quantity: item.quantity,
      unitPriceCents,
      subtotalCents,
    });
  }

  return {
    clientKind: client.kind,
    lines,
    totalCents,
    hasMixedLines: seenLines.has('daily_savory') && seenLines.has('sweet_special'),
  };
}
