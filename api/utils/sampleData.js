const sampleProducts = [
  {
    name: 'ElitePhone X Pro',
    slug: 'elitephone-x-pro',
    description:
      'Flagship smartphone with 6.8" OLED display, triple-lens camera system, and all-day battery life.',
    brand: 'Elite',
    category: 'Phones',
    type: 'Smartphone',
    price: 1199,
    images: [
      {
        url: 'https://images.unsplash.com/photo-1511707171634-5f897ff02aa9',
        alt: 'ElitePhone X Pro front view'
      }
    ],
    features: ['5G', '512GB Storage', '8K Video'],
    specs: {
      processor: 'A12 Quantum',
      ram: '12GB',
      storage: '512GB',
      battery: '4500mAh'
    },
    stock: 42,
    rating: 4.8,
    reviewsCount: 128,
    featured: true,
    promo: 'Save $200 with trade-in'
  },
  {
    name: 'AeroBook Ultra 15',
    slug: 'aerobook-ultra-15',
    description:
      'Ultra-thin 15" laptop with Intel i9 processor, RTX graphics, and 4K display.',
    brand: 'AeroTech',
    category: 'Laptops',
    type: 'Ultrabook',
    price: 1899,
    images: [
      {
        url: 'https://images.unsplash.com/photo-1517336714731-489689fd1ca8',
        alt: 'AeroBook Ultra 15 open'
      }
    ],
    features: ['4K Display', 'RTX Graphics', 'Thunderbolt 4'],
    specs: {
      processor: 'Intel i9 14th Gen',
      ram: '32GB',
      storage: '1TB SSD',
      gpu: 'RTX 4070'
    },
    stock: 24,
    rating: 4.7,
    reviewsCount: 96,
    featured: true,
    promo: 'Free EliteCare for 1 year'
  },
  {
    name: 'SoundSphere Max Earbuds',
    slug: 'soundsphere-max-earbuds',
    description:
      'Noise-cancelling wireless earbuds with immersive spatial audio.',
    brand: 'SoundSphere',
    category: 'Audio',
    type: 'Accessories',
    price: 249,
    images: [
      {
        url: 'https://images.unsplash.com/photo-1585386959984-a4155224a1ad',
        alt: 'SoundSphere Max earbuds'
      }
    ],
    features: ['ANC', 'Spatial Audio', 'Wireless Charging'],
    specs: {
      batteryLife: '32 hours',
      waterResistance: 'IPX5'
    },
    stock: 120,
    rating: 4.5,
    reviewsCount: 210,
    featured: true,
    promo: 'Bundle with ElitePhone for $199'
  }
];

module.exports = { sampleProducts };
