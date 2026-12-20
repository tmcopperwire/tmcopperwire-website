/**
 * ─────────────────────────────────────────────────────────────
 *  TEAM
 *  - To add a photo: put a square .jpg/.png/.webp in  src/assets/team/
 *    and write its file name in "photo". Name the file with the
 *    person's name and role (Google reads it), e.g.
 *    photo: 'hafiz-usman-ceo-tm-copper-wire.webp'
 *  - To add a person, copy one block. To remove, delete the block.
 *    Each person gets a profile with photo, name, role and bio.
 * ─────────────────────────────────────────────────────────────
 */

export type TeamMember = {
  name: string;
  role: string;
  bio?: string;
  photo?: string;
  lead?: boolean;
};

export const team: TeamMember[] = [
  {
    name: 'Hafiz Usman',
    role: 'Director & CEO',
    bio: 'Hafiz Usman leads TM Copper Wire. He oversees production and quality at the Gujranwala factory and works directly with dealers, workshops and manufacturers who buy our wire and varnish.',
    photo: 'hafiz-usman-ceo-tm-copper-wire.webp',
    lead: true,
  },
  {
    name: 'Shahbaz Azeem',
    role: 'Independent Director',
    bio: 'Shahbaz Azeem is an Independent Director of TM Copper Wire.',
    photo: 'shahbaz-azeem-independent-director-tm-copper-wire.webp',
  },
];
