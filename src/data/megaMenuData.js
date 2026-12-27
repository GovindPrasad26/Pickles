// Separate product arrays for each Mega Menu category.
// All routes navigate cleanly to individual product pages (/product/:slug)
// and category listing pages (e.g. /veg-pickles).

export const VEG_PICKLES_MENU = [
  {
    name: 'Mango Pickle',
    slug: 'mango-pickle',
    image: '/images/prod-mango-pickle.jpg',
    categoryName: 'Veg Pickles',
    categoryPath: '/veg-pickles',
  },
  {
    name: 'Lemon Pickle',
    slug: 'lemon-pickle',
    image: '/images/prod-lemon-pickle.jpg',
    categoryName: 'Veg Pickles',
    categoryPath: '/veg-pickles',
  },
  {
    name: 'Tomato Pickle',
    slug: 'tomato-pickle',
    image: '/images/prod-tomato-pickle.jpg',
    categoryName: 'Veg Pickles',
    categoryPath: '/veg-pickles',
  },
  {
    name: 'Gongura Pickle',
    slug: 'gongura-pickle',
    image: '/images/prod-gongura-pickle.jpg',
    categoryName: 'Veg Pickles',
    categoryPath: '/veg-pickles',
  },
  {
    name: 'Amla Pickle',
    slug: 'amla-pickle',
    image: '/images/prod-mixed-veg-pickle.jpg',
    categoryName: 'Veg Pickles',
    categoryPath: '/veg-pickles',
  },
];

export const NON_VEG_PICKLES_MENU = [
  {
    name: 'Chicken Pickle',
    slug: 'chicken-pickle',
    image: '/images/prod-chicken-pickle.jpg',
    categoryName: 'Non-Veg Pickles',
    categoryPath: '/non-veg-pickles',
  },
  {
    name: 'Prawn Pickle',
    slug: 'prawn-pickle',
    image: '/images/prod-prawn-pickle.jpg',
    categoryName: 'Non-Veg Pickles',
    categoryPath: '/non-veg-pickles',
  },
  {
    name: 'Fish Pickle',
    slug: 'fish-pickle',
    image: '/images/prod-fish-pickle.jpg',
    categoryName: 'Non-Veg Pickles',
    categoryPath: '/non-veg-pickles',
  },
  {
    name: 'Mutton Pickle',
    slug: 'mutton-pickle',
    image: '/images/prod-chicken-pickle.jpg',
    categoryName: 'Non-Veg Pickles',
    categoryPath: '/non-veg-pickles',
  },
];

export const DRY_FISH_MENU = [
  {
    name: 'Endu Chepalu',
    slug: 'endu-chepalu',
    image: '/images/cat-dry-fish.jpg',
    categoryName: 'Dry Fish',
    categoryPath: '/dry-fish',
  },
  {
    name: 'Dry Prawns',
    slug: 'dry-prawns',
    image: '/images/cat-dry-fish.jpg',
    categoryName: 'Dry Fish',
    categoryPath: '/dry-fish',
  },
  {
    name: 'Dry Koramenu',
    slug: 'dry-koramenu',
    image: '/images/cat-dry-fish.jpg',
    categoryName: 'Dry Fish',
    categoryPath: '/dry-fish',
  },
];

export const POWDERS_MENU = [
  {
    name: 'Curry Leaf Powder',
    slug: 'curry-leaf-powder',
    image: '/images/cat-powders.jpg',
    categoryName: 'Powders',
    categoryPath: '/powders',
  },
  {
    name: 'Karam Podi',
    slug: 'karam-podi',
    image: '/images/promo-banner.jpg',
    categoryName: 'Powders',
    categoryPath: '/powders',
  },
  {
    name: 'Peanut Powder',
    slug: 'peanut-powder',
    image: '/images/cat-powders.jpg',
    categoryName: 'Powders',
    categoryPath: '/powders',
  },
  {
    name: 'Coconut Powder',
    slug: 'coconut-powder',
    image: '/images/about-kitchen.jpg',
    categoryName: 'Powders',
    categoryPath: '/powders',
  },
];

export const MEGA_MENU_CATEGORIES = [
  {
    key: 'veg-pickles',
    label: 'Veg Pickles',
    to: '/veg-pickles',
    viewAllLabel: 'View All Veg Pickles',
    items: VEG_PICKLES_MENU,
  },
  {
    key: 'non-veg-pickles',
    label: 'Non-Veg Pickles',
    to: '/non-veg-pickles',
    viewAllLabel: 'View All Non-Veg Pickles',
    items: NON_VEG_PICKLES_MENU,
  },
  {
    key: 'dry-fish',
    label: 'Dry Fish',
    to: '/dry-fish',
    viewAllLabel: 'View All Dry Fish',
    items: DRY_FISH_MENU,
  },
  {
    key: 'powders',
    label: 'Powders',
    to: '/powders',
    viewAllLabel: 'View All Powders',
    items: POWDERS_MENU,
  },
];

export const ALL_MEGA_MENU_PRODUCTS = [
  ...VEG_PICKLES_MENU,
  ...NON_VEG_PICKLES_MENU,
  ...DRY_FISH_MENU,
  ...POWDERS_MENU,
];
