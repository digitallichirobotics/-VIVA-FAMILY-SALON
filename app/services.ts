export const serviceMenu = [
  {
    title: 'Hair artistry',
    services: [
      { name: 'Women’s haircut', price: 450, image: 'womens-haircut' },
      { name: 'Kids’ haircut', price: 250, image: 'kids-haircut' },
      { name: 'Wash & blow-dry', price: 500, image: 'wash-and-blow-dry' },
      { name: 'Root touch-up', price: 900, image: 'root-touch-up' },
      { name: 'Global hair colour', price: 1800, image: 'global-hair-colour' },
      { name: 'Hair spa', price: 900, image: 'hair-spa' },
    ],
  },
  {
    title: 'Men’s grooming',
    services: [
      { name: 'Men’s haircut', price: 250, image: 'mens-haircut' },
      { name: 'Beard trim', price: 150, image: 'beard-trim' },
      { name: 'Clean shave', price: 150, image: 'clean-shave' },
      { name: 'Haircut & beard trim', price: 350, image: 'haircut-and-beard-trim' },
      { name: 'Men’s hair colour', price: 650, image: 'mens-hair-colour' },
      { name: 'Head massage', price: 300, image: 'head-massage' },
    ],
  },
  {
    title: 'Beauty & care',
    services: [
      { name: 'Eyebrow threading', price: 60, image: 'eyebrow-threading' },
      { name: 'Full-arm waxing', price: 450, image: 'full-arm-waxing' },
      { name: 'Face clean-up', price: 550, image: 'face-clean-up' },
      { name: 'Facial', price: 850, image: 'facial' },
      { name: 'Manicure', price: 500, image: 'manicure' },
      { name: 'Pedicure', price: 650, image: 'pedicure' },
    ],
  },
];

export const formatPrice = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  maximumFractionDigits: 0,
}).format;
