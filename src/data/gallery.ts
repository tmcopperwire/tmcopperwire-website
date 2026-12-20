/**
 * ─────────────────────────────────────────────────────────────
 *  GALLERY
 *  To add photos: copy .jpg / .png / .webp files into
 *      src/assets/gallery/
 *  They appear automatically.
 *  Name files in lowercase words joined by hyphens that say what the
 *  photo shows (Google reads the file name):
 *      tm-copper-wire-enamelled-wire-drum.webp
 *  Then add a line to `photoInfo` below with its caption and alt text
 *  (what a blind visitor or Google should "see"). Photos not listed
 *  there still show, after the listed ones, with the file name as caption.
 *
 *  The drawings below fill the gallery until there are at least
 *  `minPhotos` real photos. After that they are hidden.
 * ─────────────────────────────────────────────────────────────
 */

export const minPhotos = 6;

export type PhotoInfo = {
  file: string;
  caption: string;
  alt: string;
  /** Transparent product shot: shown whole on a soft background, not cropped */
  cutout?: boolean;
  /** Part of the photo to keep when the tile crops it (CSS object-position) */
  focus?: string;
};

/** Captions, alt text and order of the gallery photos (also used on the product pages). */
export const photoInfo: PhotoInfo[] = [
  {
    file: 'tm-copper-wire-enamelled-wire-drum.webp',
    caption: 'TM Copper Wire enamelled wire drum',
    alt: 'TM Copper Wire enamelled copper wire drum with the TM emblem',
    cutout: true,
  },
  {
    file: 'tm-copper-wire-enamelled-wire-spools.webp',
    caption: 'TM Copper Wire enamelled wire spools',
    alt: 'Three spools of TM Copper Wire enamelled copper winding wire',
    cutout: true,
  },
  {
    file: 'enamelled-copper-winding-wire-spool.webp',
    caption: 'Enamelled copper winding wire',
    alt: 'Spool of enamelled copper winding wire',
    cutout: true,
  },
  {
    file: 'tm-copper-wire-insulating-varnish-bottles.webp',
    caption: 'TM Copper Wire insulating varnish',
    alt: 'Three bottles of TM Copper Wire insulating varnish',
    cutout: true,
  },
  {
    file: 'tm-copper-wire-insulating-varnish-bottle.webp',
    caption: 'TM Copper Wire insulating varnish bottle',
    alt: 'Bottle of TM Copper Wire insulating varnish',
    cutout: true,
  },
  {
    file: 'motor-rewinding-with-enamelled-copper-wire.webp',
    caption: 'Motor rewinding with enamelled copper wire',
    alt: 'Hands placing enamelled copper wire coils into a motor stator during rewinding',
    focus: 'center 45%',
  },
  {
    file: 'rewound-motor-stator-copper-winding.webp',
    caption: 'Rewound motor stator',
    alt: 'Motor stator rewound with copper winding wire',
    cutout: true,
  },
  {
    file: 'ceiling-fan-motor-copper-winding.webp',
    caption: 'Ceiling fan motor winding',
    alt: 'Ceiling fan motor with its copper winding',
    cutout: true,
  },
];

/** Caption and alt text for a gallery file, by file name. */
export const photo = (file: string) => {
  const info = photoInfo.find((p) => p.file === file);
  if (!info) throw new Error(`No photoInfo entry for ${file}`);
  return info;
};

export const illustrations = [
  { name: 'spool', caption: 'TM Copper Wire enamelled wire on a spool' },
  { name: 'coils', caption: 'Wire coils packed for dispatch' },
  { name: 'stator', caption: 'Motor stator wound with enamelled wire' },
  { name: 'section', caption: 'Copper conductor with its enamel coat' },
  { name: 'transformer', caption: 'Transformer coil' },
  { name: 'varnish', caption: 'Class B, H and C insulating varnish' },
  { name: 'gauges', caption: 'SWG sizes drawn to scale' },
];

/** "02-wire_drawing-machine.jpg" → "Wire drawing machine" */
export const captionFromFile = (path: string) => {
  const base = path.split('/').pop()!.replace(/\.[a-z0-9]+$/i, '');
  const words = base.replace(/^\d+[\s._-]*/, '').replace(/[-_.]+/g, ' ').trim();
  return words.charAt(0).toUpperCase() + words.slice(1);
};
