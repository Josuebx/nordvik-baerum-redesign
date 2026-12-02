export const office = {
  name: 'Nordvik Bærum',
  legalName: 'L12 Eiendomsmegling AS',
  street: 'Gamle Ringeriksvei 29C',
  postal: '1357 Bekkestua',
  email: 'baerum@nordvikbolig.no',
  phone: '901 03 563',
  tel: '+4790103563',
  fagansvarlig: 'Suzanne Linde Hansen',
  rating: 4.86,
  ratingCount: 716,
  hero: 'https://d1j4wdkidt72cf.cloudfront.net/departments/baerum-648540416824-large.jpg',
};

// Same options as nordvikbolig.no — only two of them lead to their own pages here.
export const primaryNav = [
  { label: 'Boliger', href: '/boliger' },
  { label: 'Nybygg' },
  { label: 'Fritid' },
  { label: 'Næring' },
];
export const sellNav = [
  { label: 'Selge bolig', href: '/selge-bolig' },
  { label: 'Verdivurdering' },
  { label: 'Finansiering' },
];
export const secondaryNav = [
  { label: 'Prisstatistikk' },
  { label: 'Kontorer' },
  { label: 'Nordvikundersøkelsen' },
  { label: 'Om Nordvik' },
  { label: 'Kundeomtaler' },
];

export const nok = (n) => n ? n.toLocaleString('nb-NO').replace(/ /g, ' ') + ' kr' : 'Pris på forespørsel';
export const listingUrl = (id) => `https://www.nordvikbolig.no/boliger/${id}`;
