/** Customer segment governing pricing strategy and batch rules. */
export type ClientKind = 'restaurant_b2b' | 'special_distributor';

export interface BakeryClient {
  id: string;
  businessName: string;
  kind: ClientKind;
  contactPhone: string;
  contractPricesCents?: Record<string, number>;
}
