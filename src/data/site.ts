/**
 * ─────────────────────────────────────────────────────────────
 *  BUSINESS DETAILS
 *  Change phone, email, address or chat settings here and the
 *  whole website (header, footer, contact page, Google data)
 *  updates automatically on the next push.
 * ─────────────────────────────────────────────────────────────
 */

export const site = {
  name: 'TM Copper Wire',
  // Shown under the name in the header and footer
  subtitle: 'Super Enamelled Wire',
  tagline: 'True Choice of Professionals',
  url: 'https://tmcopperwire.com',
  description:
    'TM Copper Wire makes super enamelled copper winding wire (99.9% pure copper) and supplies Class B, H and C insulating varnish from Gujranwala, Pakistan.',

  // Year the business started, e.g. '2012'. Leave empty to hide it.
  founded: '',

  ceo: {
    name: 'Hafiz Usman',
    title: 'Director & CEO',
  },

  phone: {
    display: '+92 324 6054224',
    href: 'tel:+923246054224',
  },

  // WhatsApp number in international format, digits only (no + or spaces).
  whatsapp: {
    number: '923246054224',
    message: 'Assalam o Alaikum, I am interested in TM enamelled copper wire. ',
  },

  email: 'tmcopperwire@gmail.com',

  address: {
    label: 'Factory',
    line1: 'Kacha Khiali Road',
    line2: 'Near Ghonghat Marriage Hall, Gulistan Colony',
    city: 'Gujranwala',
    region: 'Punjab',
    postalCode: '52250',
    country: 'Pakistan',
    countryCode: 'PK',
  },

  maps: {
    // Link from the Google Maps / Business Profile "Share" button.
    shareUrl: 'https://maps.app.goo.gl/cnNGD4W41CJf2qDk8',
    // Map on the contact page, pinned to our Google listing. The name on the pin comes from
    // the listing, so it changes by itself when the listing is renamed. To replace it, open
    // the listing in Google Maps, choose Share > Embed a map and copy the link inside src="...".
    embedUrl:
      'https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d1700!2d74.1766084!3d32.1375047!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x391f2b0a649b9113%3A0x68d232e9e03bfe8c!2sTM%20Copper%20Wire!5e0!3m2!1sen!2spk',
  },

  // Opening hours shown on the contact page. Leave the list empty to hide them.
  // Example: { days: 'Monday to Saturday', time: '9:00 am to 7:00 pm' }
  hours: [] as { days: string; time: string }[],

  // Paste full profile links to show icons in the footer. Empty ones are hidden.
  // All of these are also listed at https://linktr.ee/tmcopperwire
  social: {
    facebook: 'https://www.facebook.com/tmcopperwire',
    instagram: 'https://www.instagram.com/tmcopperwire/',
    youtube: 'https://www.youtube.com/@tmcopperwire',
    tiktok: 'https://www.tiktok.com/@tmcopperwire',
    linkedin: 'https://www.linkedin.com/company/tmcopperwire/',
  },

  // Tawk.to live chat. Set enabled to false to remove the chat bubble.
  tawk: {
    enabled: true,
    src: 'https://embed.tawk.to/6b0b5ba2f586bb3cfe748248/1k8i5rtb7',
  },
};

export const whatsappLink = (text: string = site.whatsapp.message) =>
  `https://wa.me/${site.whatsapp.number}?text=${encodeURIComponent(text)}`;

export const mailLink = (subject = 'Enquiry from tmcopperwire.com') =>
  `mailto:${site.email}?subject=${encodeURIComponent(subject)}`;

export const fullAddress = [
  site.address.line1,
  site.address.line2,
  `${site.address.city} ${site.address.postalCode}`,
  site.address.country,
].join(', ');

type NavItem = {
  label: string;
  href: string;
  children?: { label: string; href: string }[];
  /** Shown in the footer only, not in the top menu */
  footerOnly?: boolean;
};

export const nav: NavItem[] = [
  { label: 'Home', href: '/' },
  { label: 'About Us', href: '/about/' },
  { label: 'Our Team', href: '/team/', footerOnly: true },
  { label: 'SWG Converter', href: '/swg-to-mm-converter/' },
  {
    label: 'Products',
    href: '/products/',
    children: [
      { label: 'Enamelled Copper Wire', href: '/products/enamelled-copper-wire/' },
      { label: 'Insulating Varnish', href: '/products/insulating-varnish/' },
    ],
  },
  { label: 'Gallery', href: '/gallery/' },
  { label: 'Contact', href: '/contact/' },
];
