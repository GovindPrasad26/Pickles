// Sample display data for the Customer Panel when the backend API / PostgreSQL
// database is not yet connected or seeded. Once the backend is running, live data
// from PostgreSQL automatically replaces this sample data.

const FALLBACK_WA_NUMBER = '918897217273';
const ENV_WA_NUMBER = String(import.meta.env.VITE_WHATSAPP_NUMBER || '').replace(/\D/g, '');
const RESOLVED_WA_NUMBER = ENV_WA_NUMBER || FALLBACK_WA_NUMBER;
const ENV_WA_CATALOGUE_URL = String(import.meta.env.VITE_WHATSAPP_CATALOGUE_URL || '').trim();
const DEFAULT_WA_CATALOGUE_URL =
  ENV_WA_CATALOGUE_URL || `https://wa.me/c/${RESOLVED_WA_NUMBER}`;
const DEFAULT_WA_CONTACT_URL = `https://wa.me/${RESOLVED_WA_NUMBER}?text=${encodeURIComponent(
  'Hello Nayana Sri Pickles! I would like to enquire about your products.'
)}`;

export const SAMPLE_SETTINGS = {
  brandName: 'Nayana Sri Pickles',
  whatsappNumber: `+${RESOLVED_WA_NUMBER}`,
  whatsappCatalogueUrl: DEFAULT_WA_CATALOGUE_URL,
  whatsappContactUrl: DEFAULT_WA_CONTACT_URL,
  contactEmail: 'nayanasripickles@gmail.com',
  contactPhone: '8790889354',
  contactPhone2: '8897217273',
  businessAddress: 'FREZER PETA, DHANAMMA GUDI, KAKINADA',
  socialLinks: [
    { platform: 'instagram', url: 'https://instagram.com/' },
    { platform: 'facebook', url: 'https://facebook.com/' },
  ],
};

export const SAMPLE_BANNERS = [
  {
    id: 'hero-1',
    type: 'hero',
    title: 'Authentic Homemade Pickles, Crafted with Tradition',
    subtitle:
      'Small-batch Veg Pickles, Non-Veg Pickles, Sun-Dried Seafood & freshly ground Spice Powders from our kitchen to your table.',
    imageUrl: '/images/hero-banner.jpg',
    buttonText: 'Explore Products',
    buttonLink: '/veg-pickles',
    isActive: true,
    displayOrder: 1,
  },
  {
    id: 'promo-1',
    type: 'promotional',
    title: 'Browse Our Full WhatsApp Business Catalogue',
    subtitle:
      'Explore available varieties and connect with us directly on WhatsApp for quick enquiries and ordering.',
    imageUrl: '/images/promo-banner.jpg',
    buttonText: 'Open WhatsApp Catalogue',
    buttonLink: '',
    isActive: true,
    displayOrder: 1,
  },
];

export const SAMPLE_CATEGORIES = [
  {
    id: 'cat-veg',
    name: 'Veg Pickles',
    slug: 'veg-pickles',
    imageUrl: '/images/prod-mango-pickle.jpg',
    isActive: true,
  },
  {
    id: 'cat-nonveg',
    name: 'Non-Veg Pickles',
    slug: 'non-veg-pickles',
    imageUrl: '/images/prod-chicken-pickle.jpg',
    isActive: true,
  },
  {
    id: 'cat-dryfish',
    name: 'Dry Fish',
    slug: 'dry-fish',
    imageUrl: '/images/cat-dry-fish.jpg',
    isActive: true,
  },
  {
    id: 'cat-powders',
    name: 'Powders',
    slug: 'powders',
    imageUrl: '/images/cat-powders.jpg',
    isActive: true,
  },
];

export const SAMPLE_PRODUCTS = [
  // Veg Pickles
  {
    id: 'veg-1',
    name: 'Mango Pickle',
    categorySlug: 'veg-pickles',
    isActive: true,
    isFeatured: true,
    displayOrder: 1,
    images: [{ id: 'img-veg-1', imageUrl: '/images/prod-mango-pickle.jpg' }],
  },
  {
    id: 'veg-2',
    name: 'Lemon Pickle',
    categorySlug: 'veg-pickles',
    isActive: true,
    isFeatured: true,
    displayOrder: 2,
    images: [{ id: 'img-veg-2', imageUrl: '/images/prod-lemon-pickle.jpg' }],
  },
  {
    id: 'veg-3',
    name: 'Tomato Pickle',
    categorySlug: 'veg-pickles',
    isActive: true,
    isFeatured: false,
    displayOrder: 3,
    images: [{ id: 'img-veg-3', imageUrl: '/images/prod-tomato-pickle.jpg' }],
  },
  {
    id: 'veg-4',
    name: 'Gongura Pickle',
    categorySlug: 'veg-pickles',
    isActive: true,
    isFeatured: true,
    displayOrder: 4,
    images: [{ id: 'img-veg-4', imageUrl: '/images/prod-gongura-pickle.jpg' }],
  },
  {
    id: 'veg-5',
    name: 'Mixed Vegetable Pickle',
    categorySlug: 'veg-pickles',
    isActive: true,
    isFeatured: false,
    displayOrder: 5,
    images: [{ id: 'img-veg-5', imageUrl: '/images/prod-mixed-veg-pickle.jpg' }],
  },
  {
    id: 'veg-6',
    name: 'Amla Pickle',
    categorySlug: 'veg-pickles',
    isActive: true,
    isFeatured: false,
    displayOrder: 6,
    images: [{ id: 'img-veg-6', imageUrl: '/images/prod-lemon-pickle.jpg' }],
  },

  // Non-Veg Pickles
  {
    id: 'nv-1',
    name: 'Chicken Pickle',
    categorySlug: 'non-veg-pickles',
    isActive: true,
    isFeatured: true,
    displayOrder: 1,
    images: [{ id: 'img-nv-1', imageUrl: '/images/prod-chicken-pickle.jpg' }],
  },
  {
    id: 'nv-2',
    name: 'Mutton Pickle',
    categorySlug: 'non-veg-pickles',
    isActive: true,
    isFeatured: false,
    displayOrder: 2,
    images: [{ id: 'img-nv-2', imageUrl: '/images/prod-chicken-pickle.jpg' }],
  },
  {
    id: 'nv-3',
    name: 'Prawn Pickle',
    categorySlug: 'non-veg-pickles',
    isActive: true,
    isFeatured: true,
    displayOrder: 3,
    images: [{ id: 'img-nv-3', imageUrl: '/images/prod-prawn-pickle.jpg' }],
  },
  {
    id: 'nv-4',
    name: 'Fish Pickle',
    categorySlug: 'non-veg-pickles',
    isActive: true,
    isFeatured: false,
    displayOrder: 4,
    images: [{ id: 'img-nv-4', imageUrl: '/images/prod-fish-pickle.jpg' }],
  },
  {
    id: 'nv-5',
    name: 'Special Non-Veg Pickle',
    categorySlug: 'non-veg-pickles',
    isActive: true,
    isFeatured: false,
    displayOrder: 5,
    images: [{ id: 'img-nv-5', imageUrl: '/images/prod-prawn-pickle.jpg' }],
  },

  // Dry Fish
  {
    id: 'df-1',
    name: 'Dry Fish',
    categorySlug: 'dry-fish',
    isActive: true,
    isFeatured: true,
    displayOrder: 1,
    images: [{ id: 'img-df-1', imageUrl: '/images/cat-dry-fish.jpg' }],
  },
  {
    id: 'df-2',
    name: 'Dry Prawns',
    categorySlug: 'dry-fish',
    isActive: true,
    isFeatured: false,
    displayOrder: 2,
    images: [{ id: 'img-df-2', imageUrl: '/images/cat-dry-fish.jpg' }],
  },
  {
    id: 'df-3',
    name: 'Dry Anchovies',
    categorySlug: 'dry-fish',
    isActive: true,
    isFeatured: false,
    displayOrder: 3,
    images: [{ id: 'img-df-3', imageUrl: '/images/cat-dry-fish.jpg' }],
  },

  // Powders
  {
    id: 'pw-1',
    name: 'Chilli Powder',
    categorySlug: 'powders',
    isActive: true,
    isFeatured: true,
    displayOrder: 1,
    images: [{ id: 'img-pw-1', imageUrl: '/images/promo-banner.jpg' }],
  },
  {
    id: 'pw-2',
    name: 'Turmeric Powder',
    categorySlug: 'powders',
    isActive: true,
    isFeatured: false,
    displayOrder: 2,
    images: [{ id: 'img-pw-2', imageUrl: '/images/cat-powders.jpg' }],
  },
  {
    id: 'pw-3',
    name: 'Sambar Powder',
    categorySlug: 'powders',
    isActive: true,
    isFeatured: false,
    displayOrder: 3,
    images: [{ id: 'img-pw-3', imageUrl: '/images/cat-powders.jpg' }],
  },
  {
    id: 'pw-4',
    name: 'Curry Powder',
    categorySlug: 'powders',
    isActive: true,
    isFeatured: false,
    displayOrder: 4,
    images: [{ id: 'img-pw-4', imageUrl: '/images/cat-powders.jpg' }],
  },
  {
    id: 'pw-5',
    name: 'Special Masala Powder',
    categorySlug: 'powders',
    isActive: true,
    isFeatured: false,
    displayOrder: 5,
    images: [{ id: 'img-pw-5', imageUrl: '/images/promo-banner.jpg' }],
  },
];
