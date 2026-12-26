export interface Product {
  id: string;
  name: string;
  subtitle: string;
  price: string;
  image: string;
  category: 'Apparel' | 'Graphic Editions';
  tag?: string;
  url: string;
  multiplyBg?: boolean;
}

export const PRODUCTS: Product[] = [
  {
    id: 'product-1',
    name: 'Politrickkks Signature Shirt',
    subtitle: 'Every thread is a conversation.',
    price: '65.00',
    image: '/assets/shirt.jpg',
    category: 'Apparel',
    tag: 'New',
    url: '/',
    multiplyBg: true,
  },
  {
    id: 'product-2',
    name: 'Crimson Ones',
    subtitle: 'Walk the talk.',
    price: '180.00',
    image: '/assets/crimson 1s.png',
    category: 'Graphic Editions',
    url: '/',
  },
  {
    id: 'product-3',
    name: 'Multi-Color Retros',
    subtitle: 'Vibrant heritage.',
    price: '220.00',
    image: '/assets/jordan multi colored.png',
    category: 'Graphic Editions',
    url: '/',
  },
  {
    id: 'product-4',
    name: 'RWB Edition',
    subtitle: 'Structural silhouette.',
    price: '190.00',
    image: '/assets/rwb blacks troke.png',
    category: 'Graphic Editions',
    url: '/',
  },
  {
    id: 'product-5',
    name: 'Blue Heart Collection',
    subtitle: 'Stand firm.',
    price: '190.00',
    image: '/assets/blue heart black stroke.png',
    category: 'Graphic Editions',
    url: '/',
  },
  {
    id: 'product-6',
    name: 'Concord Series',
    subtitle: 'Iconic heritage.',
    price: '210.00',
    image: '/assets/concord 1s blacks stroke.png',
    category: 'Graphic Editions',
    url: '/',
  },
  {
    id: 'product-7',
    name: 'Crimson Heart Edition',
    subtitle: 'Wear it on your sleeve.',
    price: '220.00',
    image: '/assets/crimson 1s heart.png',
    category: 'Graphic Editions',
    url: '/',
  },
  {
    id: 'product-8',
    name: 'Pink Venom Elevens',
    subtitle: 'Exotic movement.',
    price: '250.00',
    image: '/assets/pink snake skin 11s heart.png',
    category: 'Graphic Editions',
    url: '/',
  },
  {
    id: 'product-9',
    name: 'Onyx Snake Elevens',
    subtitle: 'Classic luxury.',
    price: '240.00',
    image: '/assets/snake skin 11 heart.png',
    category: 'Graphic Editions',
    url: '/',
  },
  {
    id: 'product-10',
    name: 'RWB White Edition',
    subtitle: 'Crisp and clean.',
    price: '190.00',
    image: '/assets/rwb white stroke.png',
    category: 'Graphic Editions',
    url: '/',
  },
];

export const EDITORIAL_GRID = [
  {
    title: 'Radical Truth',
    subtitle: 'Unfiltered storytelling stitched into heavyweight silhouettes.',
    image: '/assets/Photoroom_20251227_215314.jpeg',
    cta: 'Explore Archive',
    to: '/blog',
  },
  {
    title: 'Community First',
    subtitle: 'Pop-ups, panels, and gatherings rooted in Harlem, NYC.',
    image: '/assets/Photoroom_20260111_155709.jpeg',
    cta: 'View Events',
    to: '/events',
  },
  {
    title: 'Cultural Heritage',
    subtitle: 'Archival references reimagined for the modern uniform.',
    image: '/assets/Photoroom_20251226_203821.jpeg',
    cta: 'Read Manifesto',
    to: '/#manifesto',
  },
  {
    title: 'Absolute Quality',
    subtitle: 'Cut, sewn, and finished with obsessive material restraint.',
    image: '/assets/IMG_8032.jpeg',
    cta: 'Shop Core',
    to: '/#shop',
  },
];
