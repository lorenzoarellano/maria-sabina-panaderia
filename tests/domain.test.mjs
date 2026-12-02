import { describe, it } from 'node:test';
import assert from 'node:assert/strict';

import { priceOrder } from '../src/modules/orders/pricing.ts';
import { transitionOrderStatus } from '../src/modules/orders/state.ts';
import {
  buildDailyBakingSheet,
  resolveTargetBakeDate,
} from '../src/modules/production/baking-sheet.ts';

const CATALOG = new Map([
  [
    'p-brioche',
    {
      id: 'p-brioche',
      sku: 'PAN-BRIOCHE-01',
      name: 'Bollo Brioche Artesanal',
      line: 'daily_savory',
      baseUnitPriceCents: 1800,
      minBatchUnits: 20,
      active: true,
    },
  ],
  [
    'p-baguette',
    {
      id: 'p-baguette',
      sku: 'PAN-BAGUETTE-02',
      name: 'Baguette Masa Madre',
      line: 'daily_savory',
      baseUnitPriceCents: 3200,
      minBatchUnits: 10,
      active: true,
    },
  ],
  [
    'p-roll',
    {
      id: 'p-roll',
      sku: 'DULCE-ROL-01',
      name: 'Rol de Canela Glaseado',
      line: 'sweet_special',
      baseUnitPriceCents: 3500,
      minBatchUnits: 12,
      active: true,
    },
  ],
]);

describe('María Sabina Panadería domain rules', () => {
  it('combines daily savory and sweet lines in a restaurant order using contract pricing', () => {
    const restaurant = {
      id: 'cli-rest-1',
      businessName: 'Restaurante Norte',
      kind: 'restaurant_b2b',
      contactPhone: '6180000000',
      contractPricesCents: { 'p-brioche': 1550 },
    };

    const result = priceOrder(
      restaurant,
      [
        { productId: 'p-brioche', quantity: 60 },
        { productId: 'p-roll', quantity: 10 },
      ],
      CATALOG,
    );

    assert.equal(result.hasMixedLines, true);
    assert.equal(result.totalCents, 60 * 1550 + 10 * 3500);
  });

  it('enforces minimum batch multiples for independent sweet distributors', () => {
    const distributor = {
      id: 'cli-dist-1',
      businessName: 'Distribuidor Centro',
      kind: 'special_distributor',
      contactPhone: '6181111111',
    };

    assert.throws(
      () => priceOrder(distributor, [{ productId: 'p-roll', quantity: 10 }], CATALOG),
      /requires at least 12/,
    );

    const ok = priceOrder(distributor, [{ productId: 'p-roll', quantity: 24 }], CATALOG);
    assert.equal(ok.totalCents, 24 * 3500);
  });

  it('shifts baking date by 2 days when confirmed after the 18:00 kitchen cutoff', () => {
    const beforeCutoff = resolveTargetBakeDate(new Date(2026, 11, 2, 17, 45, 0));
    const afterCutoff = resolveTargetBakeDate(new Date(2026, 11, 2, 18, 15, 0));

    assert.equal(beforeCutoff, '2026-12-03');
    assert.equal(afterCutoff, '2026-12-04');
  });

  it('consolidates dawn baking sheet across confirmed orders and blocks cancelling while baking', () => {
    assert.equal(transitionOrderStatus('confirmed', 'baking'), 'baking');
    assert.throws(() => transitionOrderStatus('baking', 'cancelled'), /Invalid order status/);

    const sheet = buildDailyBakingSheet('2026-12-03', [
      {
        id: 'ord-1',
        status: 'confirmed',
        targetBakeDate: '2026-12-03',
        items: [
          {
            productId: 'p-brioche',
            sku: 'PAN-BRIOCHE-01',
            name: 'Bollo Brioche Artesanal',
            line: 'daily_savory',
            quantity: 80,
          },
          {
            productId: 'p-roll',
            sku: 'DULCE-ROL-01',
            name: 'Rol de Canela Glaseado',
            line: 'sweet_special',
            quantity: 12,
          },
        ],
      },
      {
        id: 'ord-2',
        status: 'baking',
        targetBakeDate: '2026-12-03',
        items: [
          {
            productId: 'p-brioche',
            sku: 'PAN-BRIOCHE-01',
            name: 'Bollo Brioche Artesanal',
            line: 'daily_savory',
            quantity: 40,
          },
        ],
      },
      {
        id: 'ord-3',
        status: 'cancelled',
        targetBakeDate: '2026-12-03',
        items: [
          {
            productId: 'p-brioche',
            sku: 'PAN-BRIOCHE-01',
            name: 'Bollo Brioche Artesanal',
            line: 'daily_savory',
            quantity: 999,
          },
        ],
      },
    ]);

    assert.deepEqual(
      sheet.map((row) => ({ sku: row.sku, totalUnits: row.totalUnits, orderCount: row.orderCount })),
      [
        { sku: 'DULCE-ROL-01', totalUnits: 12, orderCount: 1 },
        { sku: 'PAN-BRIOCHE-01', totalUnits: 120, orderCount: 2 },
      ],
    );
  });
});
