/**
 * ─────────────────────────────────────────────────────────────
 *  INSULATING VARNISH GRADES
 *  Shown on the Insulating Varnish page and the home page.
 *  Edit text freely. Temperature ("maxTemp") drives the scale graphic.
 * ─────────────────────────────────────────────────────────────
 */

export type Varnish = {
  id: string;
  name: string;
  classLetter: string;
  maxTemp: number; // °C, thermal class limit (IEC 60085)
  tempLabel: string;
  summary: string;
  uses: string[];
  chooseWhen: string;
  color: string; // colour used in the graphics
};

export const varnishes: Varnish[] = [
  {
    id: 'class-b',
    name: 'Class B Insulating Varnish',
    classLetter: 'B',
    maxTemp: 130,
    tempLabel: 'up to 130 °C',
    summary:
      'General purpose impregnating varnish for everyday rewinding. It bonds the turns together, keeps out moisture and dust, and protects the enamel on the wire.',
    uses: [
      'Ceiling, pedestal and exhaust fans',
      'Household motors: washing machines, air coolers, small pumps',
      'Small transformers, chokes and stabilizers',
    ],
    chooseWhen: 'The machine runs at normal temperature in a ventilated place.',
    color: '#c98a3c',
  },
  {
    id: 'class-h',
    name: 'Class H Insulating Varnish',
    classLetter: 'H',
    maxTemp: 180,
    tempLabel: 'up to 180 °C',
    summary:
      'High temperature varnish for motors and transformers that run hot, carry heavy loads or work long hours without a break.',
    uses: [
      'Water pump, submersible and tube-well motors',
      'Three-phase industrial motors',
      'UPS, inverter and welding transformers',
    ],
    chooseWhen: 'The winding gets hot in normal use or the machine runs for long shifts.',
    color: '#b5521f',
  },
  {
    id: 'class-c',
    name: 'Class C Insulating Varnish',
    classLetter: 'C',
    maxTemp: 220,
    tempLabel: 'above 180 °C',
    summary:
      'Our highest heat grade, for windings that work in very hot places or under heavy overload, where Class H is not enough.',
    uses: [
      'Heavy duty industrial and traction motors',
      'Motors and fans near furnaces, kilns and boilers',
      'High temperature coils and heating equipment',
    ],
    chooseWhen: 'The machine works in extreme heat or the old varnish has burnt or cracked.',
    color: '#8a2f17',
  },
];

export const varnishBenefits = [
  { title: 'Locks the winding', text: 'Fills the gaps between turns so wires cannot rub or vibrate loose.' },
  { title: 'Keeps out moisture and dust', text: 'Seals the coil against damp weather, dust and oil.' },
  { title: 'Carries heat away', text: 'A solid, filled winding passes heat out faster than air gaps do.' },
  { title: 'Extra insulation', text: 'Adds a second layer of electrical protection over the wire enamel.' },
];
