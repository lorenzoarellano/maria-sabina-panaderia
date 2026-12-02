/** Product lines sold by María Sabina Panadería; combinable within a single order. */
export type ProductLine = 'daily_savory' | 'sweet_special';

export interface BakeryProduct {
  id: string;
  sku: string;
  name: string;
  line: ProductLine;
  baseUnitPriceCents: number;
  minBatchUnits: number;
  active: boolean;
}
