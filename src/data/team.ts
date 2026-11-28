/**
 * ─────────────────────────────────────────────────────────────
 *  TEAM
 *  - To add a photo: put a square .jpg/.png in  src/assets/team/
 *    and write its file name in "photo", e.g. photo: 'hafiz-usman.jpg'
 *  - To add a person, copy one block. To remove, delete the block.
 *  - Department cards (no person name yet) can be replaced with real
 *    names whenever the client shares them.
 * ─────────────────────────────────────────────────────────────
 */

export type TeamMember = {
  name: string;
  role: string;
  bio: string;
  photo?: string;
  lead?: boolean;
};

export const team: TeamMember[] = [
  {
    name: 'Hafiz Usman',
    role: 'Director & CEO',
    bio: 'Hafiz Usman leads TM Copper Wire and the True Master brand. He oversees production and quality at the Gujranwala factory and works directly with dealers, workshops and manufacturers who buy our wire and varnish.',
    photo: '',
    lead: true,
  },
  {
    name: 'Production Team',
    role: 'Wire drawing and enamelling',
    bio: 'Runs the drawing, annealing and enamelling lines on the factory floor, size by size.',
  },
  {
    name: 'Quality Control',
    role: 'Testing and inspection',
    bio: 'Checks wire diameter, enamel coating and finish before every coil is packed.',
  },
  {
    name: 'Sales & Dispatch',
    role: 'Orders and delivery',
    bio: 'Handles enquiries, rates and bulk orders, and arranges delivery to dealers and workshops.',
  },
];
