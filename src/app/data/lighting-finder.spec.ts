import { CATEGORIES, HERO_SLIDES, PRODUCTS } from './catalogue';
import { BACKUP_HOURS, pack, quoteMessage, recommend, SPACES } from './lighting-finder';

describe('lighting finder', () => {
  it('matches the battery and panel printed on the 50W street light', () => {
    const r = recommend({ space: 'street', amount: 10, option: 'main', hours: 10 });
    expect([r.wattage, r.quantity, r.battery, r.panel, r.bulk]).toEqual([
      50, 10, { count: 1, size: 45 }, { count: 1, size: 150 }, true,
    ]);
  });

  it('matches the battery and panel supplied with the 60W high mast', () => {
    const r = recommend({ space: 'ground', amount: 5000, option: 'parking', hours: 10 });
    expect([r.quantity, r.battery, r.panel]).toEqual([2, { count: 1, size: 60 }, { count: 1, size: 200 }]);
  });

  it('packs large needs into the fewest units', () => {
    expect(pack(62, [30, 45, 60])).toEqual({ count: 2, size: 45 });
    expect(pack(60, [30, 45, 60])).toEqual({ count: 1, size: 60 });
  });

  it('always covers the need, for every space, option, limit and backup time', () => {
    for (const s of SPACES) {
      for (const { id } of s.option.choices) {
        for (const amount of [s.measure.min, s.measure.initial, s.measure.max]) {
          for (const { hours } of BACKUP_HOURS) {
            const input = { space: s.id, amount, option: id, hours };
            const r = recommend(input);
            const load = r.perLight ? r.wattage : r.totalWatts;
            expect(r.quantity).toBeGreaterThan(0);
            expect(r.battery.count * r.battery.size * 12.8 * 0.9).toBeGreaterThanOrEqual(load * hours - 0.001);
            expect(quoteMessage(input, r)).not.toMatch(/undefined|NaN/);
          }
        }
      }
    }
  });
});

describe('catalogue', () => {
  it('has unique slugs and products in every category', () => {
    expect(new Set(PRODUCTS.map((p) => p.slug)).size).toBe(PRODUCTS.length);
    for (const c of CATEGORIES) expect(PRODUCTS.some((p) => p.category === c.id)).toBeTrue();
  });

  it('links every hero slide to a product', () => {
    for (const s of HERO_SLIDES) expect(s.product).toBeDefined();
  });
});
