/**
 * Frequently asked questions. Shown on product pages and sent to Google
 * as structured data. Keep answers short and in plain language.
 */

export type Faq = { q: string; a: string };

export const wireFaqs: Faq[] = [
  {
    q: 'What does SWG mean?',
    a: 'SWG stands for Standard Wire Gauge, the wire size system used in Pakistan. A bigger number means a thinner wire. For example SWG 18 is 1.219 mm thick and SWG 36 is only 0.193 mm.',
  },
  {
    q: 'How do I find the right gauge for my rewinding job?',
    a: 'Use the same gauge as the old winding. Scrape the enamel off a short piece of the old wire, measure the bare copper with a micrometer and find the closest diameter in the table above. If you are not sure, send us a photo of the motor or fan nameplate on WhatsApp and we will help.',
  },
  {
    q: 'How many metres of wire are in 1 kg?',
    a: 'It depends on the gauge. The "Metres per kg" column in the table gives the length of bare copper in 1 kg, for example about 283 m for SWG 22 and about 2,220 m for SWG 33. The enamel adds a little weight, so the real length is slightly less.',
  },
  {
    q: 'What is "super enamelled" copper wire?',
    a: 'In Pakistan, "super enamelled" is the common trade name for copper winding wire coated with modern synthetic enamel. This coating is tougher and handles heat better than the older plain enamel.',
  },
  {
    q: 'Which plants is your wire made on?',
    a: 'Our wire is made on both horizontal and vertical enamelling plants.',
  },
  {
    q: 'What coil sizes do you supply?',
    a: 'True Master wire is usually packed in coils of about 10 to 12 kg. The exact weight varies a little by gauge. Bulk quantities are available for dealers and manufacturers.',
  },
  {
    q: 'Can you make finished wire from our own SWG 8 copper rod?',
    a: 'Yes. We make finished enamelled wire from your SWG 8 (4.064 mm) copper rod for a fixed labour charge. Contact us with the quantity and the sizes you need, and we will share the rate.',
  },
  {
    q: 'Can you make wire from our copper scrap?',
    a: 'Yes. We make all gauge sizes from your copper scrap for a fixed labour charge. Tell us how much scrap you have and the sizes you need, and we will share the rate.',
  },
  {
    q: 'Can you make wire under our own brand name?',
    a: 'Yes. We can make wire under your own brand name, with your brand on the coil labels. Contact us with the sizes and quantity you need to discuss the details.',
  },
  {
    q: 'Why does the price of copper wire change?',
    a: 'Copper wire is priced according to the daily copper market rate, so prices move up and down with the metal market. Call or WhatsApp us for today\'s rate.',
  },
  {
    q: 'Can you send wire to my city?',
    a: 'Contact us on WhatsApp or phone with your city and the quantity you need, and we will tell you the delivery options.',
  },
];

export const varnishFaqs: Faq[] = [
  {
    q: 'Which varnish class should I choose?',
    a: 'Class B suits fans, household motors and small transformers. Class H is for pump motors, industrial motors and transformers that run hot. Class C is for very hot places and heavy overload. If you are not sure, tell us the machine and how it is used and we will suggest the right grade.',
  },
  {
    q: 'Can I use a higher class than the original?',
    a: 'Yes. A higher class can always replace a lower one, for example Class H in place of Class B. Never use a lower class than the machine was designed for.',
  },
  {
    q: 'How is insulating varnish applied?',
    a: 'Clean the winding and warm it to drive out moisture. Dip it in the varnish, or pour or brush the varnish on until it soaks into the coil, let the extra drain off, then dry or bake it as written on the container.',
  },
  {
    q: 'Does varnish replace the enamel on the wire?',
    a: 'No. The enamel insulates each wire. Varnish is a second layer that fills the gaps, holds the whole winding together and seals it from moisture and dust.',
  },
];

export const converterFaqs: Faq[] = [
  {
    q: 'Why does my micrometer show more than the SWG chart?',
    a: 'Most SWG charts give the bare copper size. The enamel coating adds a little: about 0.02 mm on very fine wire, about 0.06 mm on SWG 22 and up to about 0.09 mm on SWG 10. If you measure the wire without scraping it, use the "over enamel" readings in this converter. If you scrape the enamel off first, use the bare copper size.',
  },
  {
    q: 'What does Grade 2 enamel mean?',
    a: 'IEC 60317-0-1 (IS 13730-0-1 in India) sets three enamel thicknesses for round winding wire: Grade 1 (thin), Grade 2 (medium) and Grade 3 (thick). Grade 2, the medium covering, is the usual grade for super enamelled wire used in motors, fans, pumps and transformers, so this converter shows the Grade 2 range for each size. Wire in the trade usually reads near the bottom of that range, which is why the typical reading is lower than the middle of it.',
  },
  {
    q: 'Can I wind two thinner wires instead of one thick wire?',
    a: 'Yes, as long as the two wires together have about the same copper. The Alternate SWG column gives a pair for each size, for example two SWG 25 wires for one SWG 22. Wind both wires together as one conductor with the same number of turns. Two wires take a little more room in the slot, so check it will fit.',
  },
  {
    q: 'Is there a formula to convert SWG to mm?',
    a: 'No. Each SWG number has a fixed size set by the British standard (BS 3737), so the conversion comes from the table. The sizes are defined in inches; multiply by 25.4 to get mm. For example SWG 22 is 0.028 inch, which is 0.711 mm of bare copper.',
  },
];
