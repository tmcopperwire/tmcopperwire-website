/**
 * ─────────────────────────────────────────────────────────────
 *  WIRE GAUGES (SWG)
 *  Each row is one wire size on the Enamelled Copper Wire page.
 *  - To stop showing a size, delete its row.
 *  - "uses" is the plain-language list visitors read.
 *  - "apps" links the size to the application filters below.
 *  Inch size, AWG, alternate SWG, resistance and metres-per-kg
 *  are calculated automatically, so you never need to type them.
 * ─────────────────────────────────────────────────────────────
 */

import { alternateFor, type Alternate } from './swg';

export type AppId = 'fan' | 'motor' | 'pump' | 'ups' | 'welding' | 'transformer' | 'appliance' | 'coil';

export const applications: { id: AppId; label: string; short: string; detail: string; varnish: string }[] = [
  { id: 'fan', label: 'Fans', short: 'Ceiling, pedestal and exhaust fans', detail: 'Stator windings for ceiling, pedestal, bracket and exhaust fans.', varnish: 'B' },
  { id: 'motor', label: 'Electric motors', short: 'Single and three phase motors', detail: 'Rewinding single-phase and three-phase motors for workshops and industry.', varnish: 'H' },
  { id: 'pump', label: 'Water pumps', short: 'Monoblock, submersible and tube-well', detail: 'Monoblock pumps, submersible pumps and tube-well motors.', varnish: 'H' },
  { id: 'ups', label: 'UPS & stabilizers', short: 'UPS, inverter and stabilizer windings', detail: 'UPS and inverter transformers, voltage stabilizers and auto-transformers.', varnish: 'B or H' },
  { id: 'welding', label: 'Welding plants', short: 'Welding transformers', detail: 'Heavy current windings for welding plants and transformers.', varnish: 'H' },
  { id: 'transformer', label: 'Transformers', short: 'Power, control and small transformers', detail: 'Power, control, charger and adapter transformers and chokes.', varnish: 'B or H' },
  { id: 'appliance', label: 'Appliances & tools', short: 'Washing machines, mixers, drills', detail: 'Washing machine, air cooler, mixer and juicer motors, drill and grinder armatures.', varnish: 'B' },
  { id: 'coil', label: 'Coils & relays', short: 'Relays, contactors, solenoids', detail: 'Relay, contactor and solenoid valve coils and fine instrument windings.', varnish: 'B' },
];

/** The sizes we make regularly. Others are made to order. */
export const regularRange = { from: 17, to: 34 };

type GaugeInput = { swg: number; d: number; uses: string; apps: AppId[] };

// d = nominal bare copper diameter in mm (British Standard Wire Gauge).
const rows: GaugeInput[] = [
  { swg: 14, d: 2.032, uses: 'Welding plants, large industrial motors, heavy current chokes', apps: ['welding', 'motor', 'transformer'] },
  { swg: 15, d: 1.829, uses: 'Welding transformers, large three-phase motors', apps: ['welding', 'motor', 'transformer'] },
  { swg: 16, d: 1.626, uses: 'Three-phase industrial motors, heavy UPS and inverter transformers', apps: ['motor', 'ups', 'transformer'] },
  { swg: 17, d: 1.422, uses: 'Tube-well motors, industrial motors, heavy voltage stabilizers', apps: ['motor', 'pump', 'ups'] },
  { swg: 18, d: 1.219, uses: 'Tube-well and submersible pump motors, UPS and inverter transformers', apps: ['pump', 'motor', 'ups', 'transformer'] },
  { swg: 19, d: 1.016, uses: 'Submersible pumps, 3 to 10 HP motors, stabilizer windings', apps: ['pump', 'motor', 'ups'] },
  { swg: 20, d: 0.914, uses: 'Three-phase motors, stabilizer and UPS transformers', apps: ['motor', 'ups', 'transformer'] },
  { swg: 21, d: 0.813, uses: 'Water pump motors, single-phase motors, auto-transformers', apps: ['pump', 'motor', 'transformer'] },
  { swg: 22, d: 0.711, uses: 'Monoblock water pumps, 1 to 2 HP motors, stabilizers', apps: ['pump', 'motor', 'ups'] },
  { swg: 23, d: 0.61, uses: 'Small water pumps, air cooler motors, control transformers', apps: ['pump', 'appliance', 'transformer'] },
  { swg: 24, d: 0.559, uses: 'Washing machine motors, half HP pumps, stabilizer windings', apps: ['appliance', 'pump', 'ups'] },
  { swg: 25, d: 0.508, uses: 'Washing machine and dryer motors, small transformers', apps: ['appliance', 'transformer'] },
  { swg: 26, d: 0.457, uses: 'Small appliance motors, battery charger transformers', apps: ['appliance', 'transformer'] },
  { swg: 27, d: 0.417, uses: 'Battery chargers, chokes, small single-phase motors', apps: ['transformer', 'coil', 'motor'] },
  { swg: 28, d: 0.376, uses: 'Drill and grinder armatures, chokes, small transformers', apps: ['appliance', 'coil', 'transformer'] },
  { swg: 29, d: 0.345, uses: 'Power tool armatures, ballast chokes', apps: ['appliance', 'coil'] },
  { swg: 30, d: 0.315, uses: 'Table and pedestal fan motors, power tool armatures', apps: ['fan', 'appliance'] },
  { swg: 31, d: 0.295, uses: 'Pedestal and bracket fans, small motors', apps: ['fan', 'motor'] },
  { swg: 32, d: 0.274, uses: 'Pedestal fans, ceiling fans, mixer armatures', apps: ['fan', 'appliance'] },
  { swg: 33, d: 0.254, uses: 'Ceiling fan windings, juicer and mixer armatures', apps: ['fan', 'appliance'] },
  { swg: 34, d: 0.234, uses: 'Ceiling fans, exhaust fans, blender armatures', apps: ['fan', 'appliance'] },
  { swg: 35, d: 0.213, uses: 'Ceiling and exhaust fans, small transformers', apps: ['fan', 'transformer'] },
  { swg: 36, d: 0.193, uses: 'Exhaust fans, adapter transformers, solenoid coils', apps: ['fan', 'transformer', 'coil'] },
  { swg: 37, d: 0.173, uses: 'Small transformers, relay and contactor coils', apps: ['transformer', 'coil'] },
  { swg: 38, d: 0.152, uses: 'Relay coils, contactor coils, solenoid valves', apps: ['coil'] },
  { swg: 39, d: 0.132, uses: 'Fine coils, relays, sensors', apps: ['coil'] },
  { swg: 40, d: 0.122, uses: 'Fine instrument coils, relays, small adapters', apps: ['coil'] },
];

// ── Calculated values (no need to edit below) ──────────────────

const COPPER_RESISTIVITY = 0.017241; // ohm·mm²/m at 20 °C (annealed copper)
const COPPER_DENSITY = 8.89; // g/cm³

const awgDiameter = (n: number) => 0.127 * Math.pow(92, (36 - n) / 39);
const nearestAwg = (d: number) => {
  let best = 0;
  let diff = Infinity;
  for (let n = 0; n <= 46; n++) {
    const delta = Math.abs(awgDiameter(n) - d);
    if (delta < diff) {
      diff = delta;
      best = n;
    }
  }
  return best;
};

export type Gauge = GaugeInput & {
  inch: number;
  area: number;
  awg: number;
  /** Two thinner wires with about the same copper, e.g. SWG 22 → 25 + 25 */
  alternate: Alternate | null;
  ohmPerKm: number;
  metresPerKg: number;
  regular: boolean;
};

export const gauges: Gauge[] = rows.map((r) => {
  const area = (Math.PI * r.d * r.d) / 4;
  return {
    ...r,
    inch: r.d / 25.4,
    area,
    awg: nearestAwg(r.d),
    alternate: alternateFor(r.swg),
    ohmPerKm: (COPPER_RESISTIVITY / area) * 1000,
    metresPerKg: 1000 / (COPPER_DENSITY * area),
    regular: r.swg >= regularRange.from && r.swg <= regularRange.to,
  };
});

/** Smallest and largest SWG number used for an application, e.g. fans → SWG 30 to 36 */
export const appRange = (id: AppId) => {
  const list = gauges.filter((g) => g.apps.includes(id)).map((g) => g.swg);
  return { from: Math.min(...list), to: Math.max(...list) };
};

export const popularSwg = [18, 20, 22, 24, 28, 30, 33, 36];

/** Number formatting helpers */
export const fmt = {
  mm: (n: number) => n.toFixed(3),
  inch: (n: number) => n.toFixed(4),
  ohm: (n: number) => (n >= 100 ? Math.round(n).toLocaleString('en-US') : n.toFixed(2)),
  m: (n: number) => Math.round(n).toLocaleString('en-US'),
};
