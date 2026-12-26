export type CategoryId = 'street' | 'focus' | 'high-mast' | 'dc-battery';
export type Tone = 'solar' | 'emerald' | 'daylight';
export type SalesMode = 'Manufacturing' | 'Wholesale' | 'Retail';

export interface Category {
  id: CategoryId;
  label: string;
  blurb: string;
}

export const CATEGORIES: Category[] = [
  {
    id: 'street',
    label: 'Street lights',
    blurb: 'High-efficiency, durable, weather-resistant LED street lights for urban and rural areas.',
  },
  {
    id: 'focus',
    label: 'Focus lights',
    blurb: 'Directed light for yards, shopfronts, signs and off-grid spaces.',
  },
  {
    id: 'high-mast',
    label: 'High mast',
    blurb: 'Powerful solar flood lighting for playgrounds, parking areas and yards.',
  },
  {
    id: 'dc-battery',
    label: 'DC and batteries',
    blurb: 'Lithium batteries, DC bulbs and tube lights for solar and battery systems.',
  },
];

/** Order here is the row order in the spec table and the comparison view. */
export const SPEC_FIELDS = [
  { key: 'power', label: 'Wattage' },
  { key: 'battery', label: 'Battery' },
  { key: 'panel', label: 'Solar panel' },
  { key: 'backup', label: 'Backup' },
  { key: 'voltage', label: 'Voltage' },
  { key: 'output', label: 'Light output' },
  { key: 'led', label: 'LED' },
  { key: 'housing', label: 'Housing' },
  { key: 'rating', label: 'Weather rating' },
  { key: 'protection', label: 'Protection' },
  { key: 'charging', label: 'Charging limits' },
  { key: 'cycles', label: 'Cycle life' },
  { key: 'warranty', label: 'Warranty' },
] as const;

export type SpecKey = (typeof SPEC_FIELDS)[number]['key'];
export type Specs = Partial<Record<SpecKey, string>>;

export interface Product {
  slug: string;
  name: string;
  /** The figure that sets this model apart, shown large: "50W", "45Ah". */
  figure: string;
  category: CategoryId;
  tone: Tone;
  /** File keys under assets/optimised. The first is the main image. */
  images: string[];
  description: string;
  details: string;
  badge?: string;
  specs: Specs;
  applications: string[];
  installation: string[];
  modes: SalesMode[];
}

const ALL_MODES: SalesMode[] = ['Manufacturing', 'Wholesale', 'Retail'];

const POLE_INSTALL = [
  'Pick a pole position with clear sun from mid-morning to mid-afternoon, away from trees and buildings.',
  'Mount the panel facing true south, tilted about 10 to 15 degrees for Kerala.',
  'Fix the light to the pole arm and tighten the clamp before you connect any cable.',
  'Connect the battery to the charge controller first, then the panel, then the light. Disconnect in reverse.',
  'Check polarity at each connection, then cover the panel to confirm the light switches on.',
];
const DC_INSTALL = [
  'Match the light to your system voltage before you connect it. Never connect a DC light to 230V mains.',
  'Connect red to positive and black to negative.',
  'Fit a fuse on the positive cable, close to the battery.',
  'Keep 12V cable runs short, or use thicker cable, to avoid dim lights at the far end.',
];
const BATTERY_INSTALL = [
  'Use a charger or solar charge controller set for this battery chemistry and voltage.',
  'Connect the battery to the controller before you connect the solar panel.',
  'Fit a fuse on the positive cable, close to the battery terminal.',
  'Keep the battery dry, ventilated and away from heat. Do not short-circuit, crush or open it.',
];

const LFP_USES = ['Solar street lights', 'Home lighting backup', 'DC lighting kits', 'Off-grid sheds and farms'];
const LARGE_PACK_CHARGING = '14.5V max, 15A max charge, 10A max discharge';

/**
 * Names, descriptions and details are the existing GES catalogue copy.
 * Specs come from that copy or from the labels in the product photos.
 * Leave a spec out if it has not been confirmed: the site then says "ask us".
 */
export const PRODUCTS: Product[] = [
  {
    slug: 'solar-street-light-50w',
    name: 'Solar Semi Integrated Street Light 50W',
    figure: '50W',
    category: 'street',
    tone: 'solar',
    images: ['street-50w', 'street-50w-angle', 'street-pole'],
    description: 'High efficiency solar street light suitable for outdoor lighting applications.',
    badge: 'Best Seller',
    details:
      '50W all-in-one solar street light with high lumen output, weather-resistant body and long backup.',
    specs: {
      power: '50W',
      battery: 'LiFePO4 12.8V 45Ah',
      panel: '12V 150W',
      backup: 'About 10 hours at full brightness (calculated)',
      led: 'Osram Power LED 5050',
      housing: 'Aluminium',
      rating: 'IP65',
      protection: 'Reverse polarity, low voltage cutoff, overcharge',
    },
    applications: ['Main roads and junctions', 'Panchayat and municipal streets', 'Housing colonies', 'Campus and factory roads'],
    installation: POLE_INSTALL,
    modes: ALL_MODES,
  },
  {
    slug: 'solar-street-light-30w',
    name: 'Solar Semi Integrated Street Light 30W',
    figure: '30W',
    category: 'street',
    tone: 'solar',
    images: ['street-pole'],
    description: 'Compact solar street light for small outdoor areas.',
    details: '30W solar street light ideal for pathways and streets.',
    specs: { power: '30W' },
    applications: ['Pathways and lanes', 'Residential streets', 'Gates and driveways', 'Small outdoor areas'],
    installation: POLE_INSTALL,
    modes: ALL_MODES,
  },
  {
    slug: 'solar-high-mast-60w',
    name: 'Solar Semi Integrated High Mast Flood Light 60W',
    figure: '60W',
    category: 'high-mast',
    tone: 'daylight',
    images: ['high-mast-60w', 'high-mast-60w-spec'],
    description: 'Powerful solar flood light ideal for large open spaces.',
    details: 'High mast solar flood light for playgrounds, parking areas and yards.',
    specs: {
      power: '60W',
      battery: 'LiFePO4 12.8V 60Ah',
      panel: '12V 200W',
      backup: 'About 11 hours at full brightness (calculated)',
      led: 'Osram',
      warranty: '5 years',
    },
    applications: ['Playgrounds', 'Parking areas', 'Industrial yards', 'Temple and festival grounds'],
    installation: POLE_INSTALL,
    modes: ALL_MODES,
  },
  {
    slug: 'solar-led-focus-light',
    name: 'Solar LED Focus Light',
    figure: 'Solar',
    category: 'focus',
    tone: 'solar',
    images: ['focus-light'],
    description: 'High-efficiency, durable, and weather-resistant LED lights for modern energy needs.',
    details: 'A solar panel and LED focus light pair for outdoor spaces without a mains connection.',
    specs: {},
    applications: ['Yards and gardens', 'Shopfronts and signs', 'Farm buildings', 'Security lighting'],
    installation: POLE_INSTALL,
    modes: ALL_MODES,
  },
  {
    slug: 'dc-flood-light-12v',
    name: 'DC 12V Flood Light',
    figure: '30-90W',
    category: 'focus',
    tone: 'daylight',
    images: ['flood-light'],
    description: '30W, 60W & 90W options available.',
    details: 'High brightness DC flood lights for outdoor solar applications.',
    specs: { power: '30W, 60W or 90W', voltage: '12V DC' },
    applications: ['Yards and compounds', 'Building facades', 'Farm perimeters', 'Work sites'],
    installation: DC_INSTALL,
    modes: ALL_MODES,
  },
  {
    slug: 'solar-lamps',
    name: 'Solar Lamps',
    figure: 'Portable',
    category: 'focus',
    tone: 'solar',
    images: ['solar-lamps'],
    description: 'Eco-friendly and self-sustaining solar-powered lights, perfect for off-grid applications.',
    details: 'Portable solar lamps for camping, power cuts and homes without a grid connection.',
    specs: {},
    applications: ['Power cuts', 'Camping', 'Off-grid homes', 'Night work outdoors'],
    installation: ['Charge the lamp in direct sun before first use.', 'Keep the panel clean and unshaded while charging.'],
    modes: ALL_MODES,
  },
  {
    slug: 'dc-led-bulb',
    name: 'DC LED Bulb',
    figure: '3-18W',
    category: 'dc-battery',
    tone: 'daylight',
    images: ['led-bulbs', 'led-bulbs-spec'],
    description: 'DC LED bulb for solar and battery applications.',
    details: `Available wattages: 3W, 5W, 7W, 9W, 12W, 15W, 18W
Aluminium body housing
LED: Edison / Osram or equivalent
130 lumens per watt
CCT: 6500K Cool White
Aluminium PCB driver
Input voltages: 12V, 24V, 48V DC
Warranty: 2 years`,
    specs: {
      power: '3W, 5W, 7W, 9W, 12W, 15W or 18W',
      voltage: '12V, 24V or 48V DC',
      output: '130 lm per watt, 6500K cool white',
      led: 'Edison / Osram or equivalent',
      housing: 'Aluminium',
      warranty: '2 years',
    },
    applications: ['Solar homes', 'Battery backup lighting', 'Sheds and poultry houses', 'Boats and vehicles'],
    installation: DC_INSTALL,
    modes: ALL_MODES,
  },
  {
    slug: 'dc-tube-light-12v',
    name: 'DC 12V Tube Light',
    figure: '5-18W',
    category: 'dc-battery',
    tone: 'daylight',
    images: ['tube-light'],
    description: 'Available in 1ft 5W, 2ft 9W, 4ft 18W.',
    details: 'DC 12V tube lights designed for solar and battery-based lighting systems.',
    specs: { power: '5W (1ft), 9W (2ft) or 18W (4ft)', voltage: '12V DC' },
    applications: ['Kitchens and halls', 'Shops and offices', 'Classrooms', 'Market stalls'],
    installation: DC_INSTALL,
    modes: ALL_MODES,
  },
  {
    slug: 'dc-tube-light-12v-24v',
    name: 'DC 12V & 24V Tube Light',
    figure: '9-18W',
    category: 'dc-battery',
    tone: 'daylight',
    images: ['tube-driver'],
    description: '9W & 18W variants.',
    details: 'Compatible with both 12V and 24V DC solar systems.',
    specs: { power: '9W or 18W', voltage: '12V or 24V DC' },
    applications: ['24V solar systems', 'Shops and offices', 'Workshops', 'Homes with battery backup'],
    installation: DC_INSTALL,
    modes: ALL_MODES,
  },
  {
    slug: 'lithium-battery-2600mah',
    name: 'Rechargeable Lithium Battery',
    figure: '2.6Ah',
    category: 'dc-battery',
    tone: 'emerald',
    images: ['battery-2600mah'],
    description: '11.1V 2600mAh rechargeable lithium battery.',
    details: 'Compact lithium battery for portable solar applications.',
    specs: { battery: 'Lithium 11.1V 2600mAh', voltage: '11.1V' },
    applications: ['Portable lamps', 'Small DC devices', 'Compact solar kits'],
    installation: BATTERY_INSTALL,
    modes: ALL_MODES,
  },
  {
    slug: 'lifepo4-battery-12ah',
    name: 'Lithium PO4 Battery',
    figure: '12Ah',
    category: 'dc-battery',
    tone: 'emerald',
    images: ['battery-12ah'],
    description: '12.8V 12Ah with one year warranty.',
    details: 'Safe and long-life LiFePO4 battery for solar systems.',
    specs: {
      battery: 'LiFePO4 12.8V 12Ah',
      voltage: '12.8V',
      charging: '14.5V max, 10A max discharge',
      warranty: '1 year',
    },
    applications: LFP_USES,
    installation: BATTERY_INSTALL,
    modes: ALL_MODES,
  },
  {
    slug: 'lithium-ion-battery-10ah-15ah',
    name: 'Lithium Ion Battery',
    figure: '10-15Ah',
    category: 'dc-battery',
    tone: 'emerald',
    images: ['battery-10ah'],
    description: '11.1V 10Ah & 15Ah, one year warranty.',
    details: 'High performance lithium ion battery for solar lighting.',
    specs: { battery: 'Lithium ion 11.1V 10Ah or 15Ah', voltage: '11.1V', warranty: '1 year' },
    applications: LFP_USES,
    installation: BATTERY_INSTALL,
    modes: ALL_MODES,
  },
  {
    slug: 'lifepo4-battery-60ah',
    name: 'Lithium PO4 Battery',
    figure: '60Ah',
    category: 'dc-battery',
    tone: 'emerald',
    images: ['battery-60ah'],
    description: 'Solar lighting application – 12.8V 60Ah.',
    details: 'High capacity battery for large solar installations.',
    specs: {
      battery: 'LiFePO4 12.8V 60Ah',
      voltage: '12.8V',
      protection: 'Inbuilt BMS',
      charging: LARGE_PACK_CHARGING,
    },
    applications: ['High mast lights', 'Large solar installations', 'Central battery banks'],
    installation: BATTERY_INSTALL,
    modes: ALL_MODES,
  },
  {
    slug: 'lifepo4-battery-45ah',
    name: 'Lithium PO4 Battery',
    figure: '45Ah',
    category: 'dc-battery',
    tone: 'emerald',
    images: ['battery-45ah'],
    description: '12.8V 45Ah, 2000 cycles, 3 years warranty.',
    details: 'Long cycle life battery for solar street lights.',
    specs: {
      battery: 'LiFePO4 12.8V 45Ah',
      voltage: '12.8V',
      protection: 'Inbuilt BMS',
      charging: LARGE_PACK_CHARGING,
      cycles: '2000 cycles',
      warranty: '3 years',
    },
    applications: LFP_USES,
    installation: BATTERY_INSTALL,
    modes: ALL_MODES,
  },
  {
    slug: 'lifepo4-battery-6ah-12ah',
    name: 'Lithium PO4 Battery',
    figure: '6-12Ah',
    category: 'dc-battery',
    tone: 'emerald',
    images: ['battery-6ah'],
    description: '12.8V 6Ah & 12Ah options.',
    details: 'Compact battery suitable for small solar lights.',
    specs: { battery: 'LiFePO4 12.8V 6Ah or 12Ah', voltage: '12.8V' },
    applications: ['Small solar lights', 'Garden lighting', 'Compact DC kits'],
    installation: BATTERY_INSTALL,
    modes: ALL_MODES,
  },
  {
    slug: 'lifepo4-battery-15ah-30ah',
    name: 'Lithium PO4 Battery',
    figure: '15-30Ah',
    category: 'dc-battery',
    tone: 'emerald',
    images: ['battery-15ah'],
    description: '12.8V 15Ah & 30Ah, 2000 cycles, 3 years warranty.',
    details: 'Reliable LiFePO4 battery for solar power storage.',
    specs: {
      battery: 'LiFePO4 12.8V 15Ah or 30Ah',
      voltage: '12.8V',
      protection: 'Inbuilt BMS',
      charging: LARGE_PACK_CHARGING,
      cycles: '2000 cycles',
      warranty: '3 years',
    },
    applications: LFP_USES,
    installation: BATTERY_INSTALL,
    modes: ALL_MODES,
  },
  {
    slug: 'lifepo4-battery-30ah',
    name: 'Lithium LiFePO4 Battery',
    figure: '30Ah',
    category: 'dc-battery',
    tone: 'emerald',
    images: ['battery-30ah'],
    description: '12.8V 30Ah, 2000 cycles, 3 years warranty.',
    details: 'High efficiency LiFePO4 battery for solar lighting.',
    specs: {
      battery: 'LiFePO4 12.8V 30Ah',
      voltage: '12.8V',
      protection: 'Inbuilt BMS',
      charging: LARGE_PACK_CHARGING,
      cycles: '2000 cycles',
      warranty: '3 years',
    },
    applications: LFP_USES,
    installation: BATTERY_INSTALL,
    modes: ALL_MODES,
  },
];

export interface HeroSlide {
  product: Product;
  title: string;
  line: string;
  image: string;
}

function slide(slug: string, title: string, line: string, image: string): HeroSlide {
  return { product: getProduct(slug)!, title, line, image };
}

/** The four flagship lines lead the ring. */
export const HERO_SLIDES: HeroSlide[] = [
  slide('solar-high-mast-60w', 'Solar High Mast', '60W, 60Ah LiFePO4, 200W panel', 'high-mast-60w'),
  slide('solar-street-light-50w', 'Solar Street Light', '50W, 45Ah LiFePO4, IP65', 'street-pole'),
  slide('solar-led-focus-light', 'Solar LED Focus Light', 'Panel and light pair for outdoors', 'focus-light'),
  slide('lifepo4-battery-12ah', '12Ah Battery & DC Kits', 'LiFePO4 12.8V, 1 year warranty', 'battery-12ah'),
  slide('dc-led-bulb', 'DC LED Bulbs', '3W to 18W, 130 lm per watt', 'led-bulbs'),
  slide('dc-tube-light-12v', 'DC Tube Lights', '1ft, 2ft and 4ft, 12V DC', 'tube-light'),
  slide('lifepo4-battery-60ah', '60Ah Battery', 'LiFePO4 12.8V, inbuilt BMS', 'battery-60ah'),
  slide('solar-lamps', 'Solar Lamps', 'Portable light for off-grid use', 'solar-lamps'),
];

export function getProduct(slug: string | null): Product | undefined {
  return PRODUCTS.find((p) => p.slug === slug);
}

export function isCategory(value: string | null): value is CategoryId {
  return CATEGORIES.some((c) => c.id === value);
}

export function categoryLabel(id: CategoryId): string {
  return CATEGORIES.find((c) => c.id === id)!.label;
}

export function imageUrl(key: string, width: 480 | 1000): string {
  return `assets/optimised/${key}-${width}.webp`;
}

/** Name plus figure, for places where several batteries share a name. */
export function fullName(p: Product): string {
  return p.name.includes(p.figure) || !/\d/.test(p.figure) ? p.name : `${p.name} ${p.figure}`;
}
