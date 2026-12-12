// All copy comes from the Anu Jewels brochure. Do not add prices, offers or claims that are not in it.

const files = import.meta.glob('../assets/jewels/*.webp', { eager: true, import: 'default' })
export const img = (key) => files[`../assets/jewels/${key}.webp`]

// ---- WhatsApp -------------------------------------------------------------
// Only these places may open WhatsApp: nav button, hero enquiry button,
// final CTA button, footer phone number, and the lightbox enquiry button.
export const PHONE_DISPLAY = '+91 98200 33570'
export const PHONE_TEL = 'tel:+919820033570'
export const WHATSAPP_BASE = 'https://wa.me/919820033570?text='
export const waLink = (text) => WHATSAPP_BASE + encodeURIComponent(text)

export const INSTAGRAM = 'https://www.instagram.com/anujewels_2008/'
export const MAPS = 'https://www.google.com/maps/search/?api=1&query=J.P.+Road%2C+Andheri+West%2C+Mumbai'

export const NAV = [
  { href: '#home', label: 'Home' },
  { href: '#collections', label: 'Collections' },
  { href: '#b2b', label: 'Manufacturing & B2B' },
  { href: '#bridal', label: 'Bridal & Custom' },
  { href: '#contact', label: 'Contact' },
]

// ---- Collections (43 designs, brochure order) ------------------------------
export const COLLECTIONS = [
  {
    id: 'cnc', tab: 'CNC', name: 'CNC Bangles', roman: 'I', count: 10, kind: 'piece', cols: 5,
    desc: 'Precision-cut CNC bangle designs with two-tone gold detailing. Custom designs are welcome.',
  },
  {
    id: 'sada', tab: 'Sada', name: 'Sada Bangles', roman: 'II', count: 10, kind: 'piece', cols: 5,
    desc: 'Elegant Sada bangles with detailed patterns and classic finishes. Custom designs are welcome.',
  },
  {
    id: 'bombay', tab: 'Bombay', name: 'Bombay Bangles', roman: 'III', count: 7, kind: 'piece', cols: 4,
    desc: 'Traditional Bombay bangle designs with rich gold detailing and intricate patterns. Custom designs are welcome.',
  },
  {
    id: 'moti', tab: 'Moti Mala', name: 'Moti Mala', roman: 'IV', count: 6, kind: 'photo', cols: 3,
    desc: 'Pearl-inspired malas with delicate coloured beads and gold detailing, for everyday wear and special occasions.',
  },
  {
    id: 'mangal', tab: 'Mangalsutra', name: 'Mangalsutra', roman: 'V', count: 4, kind: 'wide', cols: 2,
    desc: 'Traditional elegance meets everyday style: gold mangalsutra designs for every special moment.',
  },
  {
    id: 'chain', tab: 'Chains', name: 'Unisex Gold Chains', roman: 'VI', count: 6, kind: 'photo', cols: 3,
    desc: 'Classic and contemporary chain designs for every style. Length and weight as tagged on each piece.',
    tags: ['22″ · 35.76 GM', '20″ · 42.51 GM', '22″ · 45.02 GM', '20″ · 32.46 GM', '16″ / 18″ · 2 GM', '22″ · 36.71 GM'],
  },
]

const pad = (n) => String(n).padStart(2, '0')

export const PIECES = COLLECTIONS.flatMap((c) =>
  Array.from({ length: c.count }, (_, i) => ({
    key: `${c.id}-${pad(i + 1)}`,
    col: c,
    n: i + 1,
    tag: c.tags ? c.tags[i] : null,
    src: img(`${c.id}-${pad(i + 1)}`),
  })),
)
export const piecesOf = (id) => PIECES.filter((p) => p.col.id === id)
export const pieceByKey = (k) => PIECES.find((p) => p.key === k)

export const SHOWCASE = [
  'cnc-02', 'bombay-03', 'moti-02', 'cnc-05', 'sada-03', 'chain-03', 'bombay-07', 'cnc-09',
  'mangal-02', 'sada-06', 'bombay-01', 'cnc-06', 'chain-06', 'bombay-04', 'sada-10', 'cnc-01',
].map(pieceByKey)

export const RANGE_STRIP = ['cnc-06', 'cnc-09', 'sada-03', 'bombay-03', 'bombay-04'].map(pieceByKey)

// ---- Copy ------------------------------------------------------------------
export const ABOUT_POINTS = [
  { n: '01', title: '18 Years of Trust', body: 'Anu Jewels has served the jewellery industry for 18 years, creating pieces that reflect individual ideas, preferences and designs.' },
  { n: '02', title: 'Mumbai Based. Connected Across India.', body: 'From our main office in Mumbai, we specialise in B2B jewellery manufacturing for clients and businesses across India.' },
  { n: '03', title: 'Your Design. Our Craftsmanship.', body: 'Share a reference, a sketch or a Pinterest inspiration. We bring your chosen design to life with a focus on quality, detail and customer satisfaction.' },
]

export const STATS = [
  { value: 2008, from: 1960, label: 'Established', plain: true },
  { value: 18, label: 'Years of Trust' },
  { value: 6000, suffix: '+', label: 'Instagram Community' },
  { text: 'Pan-India', label: 'Delivery' },
  { value: 100, suffix: '%', label: 'Customised' },
]

export const STEPS = [
  { n: 1, title: 'Share your idea', body: 'Send a reference photo, your own sketch or a design you loved on Pinterest.' },
  { n: 2, title: 'Precision CAD design', body: 'Your piece is first designed in CAD, with exact dimensions and gold weight, so you see it before it is made.' },
  { n: 3, title: 'Crafted with care', body: 'Every piece is made with attention to quality, detail and finish.' },
  { n: 4, title: 'Delivered across India', body: 'Individual orders and bulk orders, delivered pan-India.' },
]

export const WHY = [
  { title: 'Only Customised', body: 'Every piece crafted to your design and requirements.', icon: 'gem' },
  { title: 'Wholesale & B2B', body: 'B2B manufacturing for jewellers and businesses across India.', icon: 'store' },
  { title: 'Best Market Prices', body: 'Low making charges, with seasonal offers such as 2%–7% in wedding season.', icon: 'tag' },
  { title: 'Bulk Orders Welcome', body: 'Planning a larger order? Connect with us for bulk enquiries.', icon: 'box' },
  { title: 'Pinterest-Inspired', body: 'Found a design you love? Share it and we will make it.', icon: 'pin' },
  { title: 'Pan-India Delivery', body: 'Serving individual customers and bulk buyers across India.', icon: 'route' },
]

export const BRIDAL_TAGS = [
  'Bridal Necklace Sets', 'Bridal Bangles', 'Bridal Kadas', 'Mang Tikka', 'Nathni',
  'Bridal Earrings', 'Traditional Bridal Sets', 'Customised Bridal Designs',
]

export const WOMENS = [
  'Mangalsutra', 'Necklaces', 'Kada & Bangles', 'Mang Tikka', 'Nathni', 'Couple Bands',
  'Regular Wear Bangles', 'Punjabi Kada', 'CNC Bangles', 'Traditional Jewellery', 'Devotional Pendants',
]
export const MENS = [
  'Gold Bracelets', 'Gold Chains', 'Gold Rings', 'Punjabi Kada',
  'Devotional Pendants: Trishul, Om, Khanda', 'Customised Men’s Jewellery', 'And many more designs',
]
