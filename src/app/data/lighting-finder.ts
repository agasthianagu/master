import { getProduct, Product } from './catalogue';

export type SpaceId = 'home' | 'street' | 'ground' | 'farm';

export interface Space {
  id: SpaceId;
  label: string;
  hint: string;
  icon: string;
  measure: { label: string; unit: string; min: number; max: number; step: number; initial: number };
  option: { label: string; choices: { id: string; label: string }[] };
}

export const SPACES: Space[] = [
  {
    id: 'home', label: 'Home or yard', hint: 'Rooms, gardens, compounds', icon: 'home',
    measure: { label: 'Area to light', unit: 'sq ft', min: 100, max: 5000, step: 100, initial: 800 },
    option: { label: 'Which part?', choices: [{ id: 'yard', label: 'Yard or garden' }, { id: 'indoor', label: 'Indoor rooms' }] },
  },
  {
    id: 'street', label: 'Street or road', hint: 'Lanes, colonies, main roads', icon: 'road',
    measure: { label: 'Number of poles', unit: 'poles', min: 1, max: 100, step: 1, initial: 10 },
    option: { label: 'What kind of road?', choices: [{ id: 'main', label: 'Main road' }, { id: 'lane', label: 'Lane or pathway' }] },
  },
  {
    id: 'ground', label: 'Commercial ground', hint: 'High mast for open spaces', icon: 'mast',
    measure: { label: 'Ground area', unit: 'sq ft', min: 1000, max: 50000, step: 500, initial: 5000 },
    option: { label: 'Used for?', choices: [{ id: 'parking', label: 'Parking or yard' }, { id: 'play', label: 'Playground or events' }] },
  },
  {
    id: 'farm', label: 'Farm or off-grid', hint: 'Sheds, paths, pump houses', icon: 'leaf',
    measure: { label: 'Light points needed', unit: 'points', min: 1, max: 50, step: 1, initial: 6 },
    option: { label: 'Where are they?', choices: [{ id: 'shed', label: 'Inside sheds' }, { id: 'open', label: 'Open land' }] },
  },
];

export const BACKUP_HOURS = [
  { hours: 6, label: 'Evening, 6 h' },
  { hours: 10, label: 'All night, 10 h' },
  { hours: 12, label: 'Dusk to dawn, 12 h' },
];

export interface FinderInput {
  space: SpaceId;
  amount: number;
  option: string;
  hours: number;
}

export interface Pack {
  count: number;
  size: number;
}

export interface Recommendation {
  product: Product;
  wattage: number;
  quantity: number;
  totalWatts: number;
  battery: Pack;
  panel: Pack;
  /** true: each light has its own battery and panel. false: one shared bank. */
  perLight: boolean;
  bulk: boolean;
}

const SQFT_TO_SQM = 0.0929;
const BATTERY_VOLTS = 12.8;
const USABLE_CHARGE = 0.9;
const SUN_HOURS = 4.5;
const SYSTEM_EFFICIENCY = 0.75;
const BATTERY_SIZES = [6, 12, 15, 30, 45, 60];
const PANEL_SIZES = [40, 50, 75, 100, 150, 200];
const BULK_QUANTITY = 10;

export const FINDER_ASSUMPTIONS =
  `Assumes ${SUN_HOURS} hours of full sun a day, ${USABLE_CHARGE * 100}% usable battery charge and full brightness all night. ` +
  'We confirm the final design, pole height and spacing before quoting.';

/** Fewest units that cover the need, using the smallest size that works. */
export function pack(need: number, sizes: number[]): Pack {
  const count = Math.max(1, Math.ceil(need / sizes[sizes.length - 1]));
  return { count, size: sizes.find((s) => s * count >= need)! };
}

function wattsForArea(sqft: number, lux: number, lumensPerWatt: number): number {
  const lightReachingSurface = 0.55;
  return (sqft * SQFT_TO_SQM * lux) / lightReachingSurface / lumensPerWatt;
}

function chooseLights({ space, amount, option }: FinderInput): { slug: string; wattage: number; quantity: number } {
  switch (space) {
    case 'street':
      return option === 'main'
        ? { slug: 'solar-street-light-50w', wattage: 50, quantity: amount }
        : { slug: 'solar-street-light-30w', wattage: 30, quantity: amount };
    case 'ground': {
      const watts = wattsForArea(amount, option === 'play' ? 30 : 10, 110);
      return { slug: 'solar-high-mast-60w', wattage: 60, quantity: Math.ceil(watts / 60) };
    }
    case 'farm':
      return option === 'shed'
        ? { slug: 'dc-led-bulb', wattage: 18, quantity: amount }
        : { slug: 'dc-flood-light-12v', wattage: 30, quantity: amount };
    case 'home': {
      if (option === 'indoor') {
        const watts = wattsForArea(amount, 100, 130);
        const wattage = watts / 9 > 12 ? 18 : 9;
        return { slug: 'dc-led-bulb', wattage, quantity: Math.ceil(watts / wattage) };
      }
      const flood = pack(wattsForArea(amount, 15, 110), [30, 60, 90]);
      return { slug: 'dc-flood-light-12v', wattage: flood.size, quantity: flood.count };
    }
  }
}

export function recommend(input: FinderInput): Recommendation {
  const { slug, wattage, quantity } = chooseLights(input);
  const perLight = input.space === 'street' || input.space === 'ground';
  const nightlyWh = wattage * input.hours * (perLight ? 1 : quantity);
  return {
    product: getProduct(slug)!,
    wattage,
    quantity,
    totalWatts: wattage * quantity,
    battery: pack(nightlyWh / USABLE_CHARGE / BATTERY_VOLTS, BATTERY_SIZES),
    panel: pack(nightlyWh / (SUN_HOURS * SYSTEM_EFFICIENCY), PANEL_SIZES),
    perLight,
    bulk: quantity >= BULK_QUANTITY,
  };
}

export function describePack({ count, size }: Pack, unit: string): string {
  return count > 1 ? `${count} × ${size}${unit}` : `${size}${unit}`;
}

export function quoteMessage(input: FinderInput, r: Recommendation): string {
  const space = SPACES.find((s) => s.id === input.space)!;
  const option = space.option.choices.find((c) => c.id === input.option)!;
  const scope = r.perLight ? 'per light' : 'shared';
  return [
    `I would like a ${r.bulk ? 'bulk' : 'retail'} quote.`,
    `Space: ${space.label} (${option.label}), ${input.amount.toLocaleString('en-IN')} ${space.measure.unit}`,
    `Lights: ${r.quantity} × ${r.wattage}W, ${r.product.name}`,
    `Battery (${scope}): ${describePack(r.battery, 'Ah')} LiFePO4 12.8V`,
    `Solar panel (${scope}): ${describePack(r.panel, 'W')}`,
    `Backup: ${input.hours} hours`,
  ].join('\n');
}
