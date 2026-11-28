/**
 * ─────────────────────────────────────────────────────────────
 *  GALLERY
 *  To add real photos: copy .jpg / .png / .webp files into
 *      src/assets/gallery/
 *  They appear automatically (largest first is not required).
 *  The file name becomes the caption, so name files like:
 *      wire-drawing-machine.jpg   →  "Wire drawing machine"
 *      01-factory-front.jpg       →  "Factory front"  (numbers set the order)
 *
 *  The drawings below fill the gallery until there are at least
 *  `minPhotos` real photos. After that they are hidden.
 * ─────────────────────────────────────────────────────────────
 */

export const minPhotos = 6;

export const illustrations = [
  { name: 'spool', caption: 'True Master enamelled copper wire on a spool' },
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
