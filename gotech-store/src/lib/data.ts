export interface Product {
  id: string;
  name: string;
  category: 'phone' | 'laptop' | 'smartwatch';
  price: number;
  description: string;
  specs: string[];
  image: string;
}

export const products: Product[] = [
  // PHONES (10)
  { id: 'phone-1', name: 'Samsung Galaxy S24 Ultra', category: 'phone', price: 107817, description: 'The ultimate Galaxy experience with Galaxy AI and titanium design.', specs: ['Snapdragon 8 Gen 3', '200MP Camera', 'Titanium Frame'], image: '/user_samsung.png' },
  { id: 'phone-2', name: 'Apple iPhone 15 Pro Max', category: 'phone', price: 99517, description: 'Forged in titanium and featuring the groundbreaking A17 Pro chip.', specs: ['A17 Pro Chip', '48MP Camera', 'Action Button'], image: '/user_iphone.png' },
  { id: 'phone-3', name: 'Google Pixel 8 Pro', category: 'phone', price: 82917, description: 'The best of Google AI in a sleek, powerful smartphone.', specs: ['Tensor G3', 'Super Actua Display', 'Pro Controls'], image: '/user_pixel.jpg' },
  { id: 'phone-4', name: 'Motorola Edge 50 Pro', category: 'phone', price: 58017, description: 'Incredible design meets stunning performance.', specs: ['Snapdragon 7 Gen 3', '125W Fast Charge', 'Pantone Validated'], image: '/user_moto.png' },
  { id: 'phone-5', name: 'OnePlus 12', category: 'phone', price: 66317, description: 'Smooth beyond belief. Flagship performance at an unbeatable value.', specs: ['Snapdragon 8 Gen 3', 'Hasselblad Camera', '5400mAh Battery'], image: '/user_oneplus.png' },
  { id: 'phone-6', name: 'Samsung Galaxy S22 Ultra', category: 'phone', price: 74617, description: 'The epic standard for smartphone experiences, complete with S-Pen.', specs: ['Dynamic AMOLED 2X', 'S-Pen Included', '108MP Camera'], image: '/user_samsung.png' },
  { id: 'phone-7', name: 'Motorola Razr+', category: 'phone', price: 82917, description: 'The iconic flip phone, reimagined for the modern era.', specs: ['Foldable pOLED', 'External Screen', 'Snapdragon 8+ Gen 1'], image: '/user_razr.png' },
  { id: 'phone-8', name: 'Nothing Phone (2)', category: 'phone', price: 49717, description: 'Come to the bright side. Glyph interface and pure Android.', specs: ['Glyph Interface', 'Nothing OS 2.0', 'Dual 50MP Cameras'], image: '/user_nothing.png' },
  { id: 'phone-9', name: 'Samsung Galaxy Z Fold 5', category: 'phone', price: 149317, description: 'The ultimate foldable for multitasking and productivity.', specs: ['7.6" Main Screen', 'Flex Mode', 'Snapdragon 8 Gen 2'], image: '/user_fold.png' },
  { id: 'phone-10', name: 'Apple iPhone 14', category: 'phone', price: 58017, description: 'A total powerhouse with all-day battery life and crash detection.', specs: ['A15 Bionic', 'Super Retina XDR', 'Ceramic Shield'], image: '/user_iphone14.png' },

  // LAPTOPS (10)
  { id: 'laptop-1', name: 'Lenovo LOQ 15', category: 'laptop', price: 74617, description: 'Entry-level gaming powerhouse without the massive price tag.', specs: ['RTX 4050', 'Intel Core i5', '144Hz Display'], image: '/user_loq.png' },
  { id: 'laptop-2', name: 'HP Envy x360', category: 'laptop', price: 87067, description: 'Versatile 2-in-1 laptop for creatives and students.', specs: ['AMD Ryzen 7', 'OLED Touch', '360° Hinge'], image: '/user_hpenvy.png' },
  { id: 'laptop-3', name: 'Apple MacBook Pro 14"', category: 'laptop', price: 165917, description: 'Mind-blowing performance with the M3 Pro chip.', specs: ['M3 Pro Chip', 'Liquid Retina XDR', '18GB Unified Memory'], image: '/user_macbookpro.png' },
  { id: 'laptop-4', name: 'Dell XPS 15', category: 'laptop', price: 157617, description: 'The ultimate creator laptop with a stunning infinity edge display.', specs: ['Intel Core i7', 'RTX 4060', '3.5K OLED'], image: '/user_dellxps.png' },
  { id: 'laptop-5', name: 'Lenovo ThinkPad X1 Carbon', category: 'laptop', price: 132717, description: 'The gold standard for business productivity and durability.', specs: ['Ultra-light Carbon Fiber', 'Intel Core i7 vPro', 'Legendary Keyboard'], image: '/user_thinkpad.png' },
  { id: 'laptop-6', name: 'Asus ROG Zephyrus G14', category: 'laptop', price: 132717, description: 'Ultra-portable gaming laptop with an AniMe Matrix display.', specs: ['AMD Ryzen 9', 'RTX 4070', 'Nebula Display'], image: '/media__1781235408381.png' },
  { id: 'laptop-7', name: 'HP Spectre x360', category: 'laptop', price: 116117, description: 'Luxurious design meets high performance in this 2-in-1.', specs: ['Intel Core Ultra 7', 'OLED Display', 'Included Stylus'], image: '/media__1781235624080.png' },
  { id: 'laptop-8', name: 'Apple MacBook Air 15"', category: 'laptop', price: 107817, description: 'Impossibly thin, incredibly fast with the M3 chip.', specs: ['M3 Chip', 'Fanless Design', '15.3" Liquid Retina'], image: '/media__1781235744486.png' },
  { id: 'laptop-9', name: 'Lenovo Legion Pro 7i', category: 'laptop', price: 190817, description: 'Desktop-tier gaming performance in a portable chassis.', specs: ['Intel Core i9', 'RTX 4080', 'ColdFront 5.0 Cooling'], image: '/media__1781235818081.png' },
  { id: 'laptop-10', name: 'Acer Swift Edge 16', category: 'laptop', price: 99517, description: 'The worlds lightest 16-inch OLED laptop.', specs: ['AMD Ryzen 7', '16" 4K OLED', 'Weighs 1.23kg'], image: '/media__1781235836311.png' },

  // SMARTWATCHES (10)
  { id: 'watch-1', name: 'Apple Watch Ultra 2', category: 'smartwatch', price: 66317, description: 'Rugged titanium case, precision dual-frequency GPS, and up to 36 hours of battery.', specs: ['Titanium Case', '3000 nits Display', 'S9 SiP'], image: '/media__1781236070531.png' },
  { id: 'watch-2', name: 'Samsung Galaxy Watch 6 Classic', category: 'smartwatch', price: 33117, description: 'The return of the iconic rotating bezel with advanced health tracking.', specs: ['Rotating Bezel', 'Sapphire Crystal', 'Sleep Coaching'], image: '/media__1781236116661.png' },
  { id: 'watch-3', name: 'Garmin Fenix 7 Pro', category: 'smartwatch', price: 66317, description: 'Ultimate multisport GPS smartwatch with solar charging and built-in flashlight.', specs: ['Solar Charging', 'LED Flashlight', 'Advanced Training Metrics'], image: '/media__1781236151430.png' },
  { id: 'watch-4', name: 'Apple Watch Series 9', category: 'smartwatch', price: 33117, description: 'Smarter, brighter, and mightier. Features Double Tap gesture.', specs: ['Double Tap Gesture', 'Blood Oxygen Sensor', 'S9 SiP'], image: '/media__1781236199665.png' },
  { id: 'watch-5', name: 'Google Pixel Watch 2', category: 'smartwatch', price: 28967, description: 'The best of Google and Fitbit integrated in a sleek, circular design.', specs: ['Fitbit Health Tracking', 'cEDA Sensor', '24-hour Battery with AOD'], image: '/media__1781236224320.png' },
  { id: 'watch-6', name: 'Fitbit Sense 2', category: 'smartwatch', price: 20667, description: 'Advanced health and fitness smartwatch focusing on stress management.', specs: ['Continuous EDA', 'ECG App', '6+ Days Battery'], image: '/media__1781236654956.png' },
  { id: 'watch-7', name: 'Samsung Galaxy Watch 5 Pro', category: 'smartwatch', price: 37267, description: 'Built for the outdoors with a titanium frame and massive battery.', specs: ['Titanium Frame', 'Route Workout', '80-hour Battery'], image: '/media__1781236685604.png' },
  { id: 'watch-8', name: 'Garmin Forerunner 965', category: 'smartwatch', price: 49717, description: 'Premium running smartwatch with a bright AMOLED display and titanium bezel.', specs: ['AMOLED Display', 'Titanium Bezel', 'Training Readiness'], image: '/media__1781236716360.png' },
  { id: 'watch-9', name: 'Amazfit GTR 4', category: 'smartwatch', price: 16517, description: 'Classic design with dual-band GPS and up to 14 days of battery life.', specs: ['14-day Battery', 'Dual-band GPS', 'Zepp OS'], image: '/media__1781236750601.png' },
  { id: 'watch-10', name: 'Apple Watch SE (2nd Gen)', category: 'smartwatch', price: 20667, description: 'Essential features to keep you connected, active, and healthy.', specs: ['Crash Detection', 'Retina Display', 'Water Resistant 50m'], image: '/media__1781236780483.png' },
];

export function getProductById(id: string): Product | undefined {
  return products.find(p => p.id === id);
}

export function getProductsByCategory(category: string): Product[] {
  return products.filter(p => p.category === category);
}

export function getFeaturedProducts(): Product[] {
  return [
    products.find(p => p.id === 'phone-1')!,
    products.find(p => p.id === 'phone-2')!,
    products.find(p => p.id === 'phone-5')!,
    products.find(p => p.id === 'laptop-1')!,
    products.find(p => p.id === 'laptop-3')!,
    products.find(p => p.id === 'laptop-6')!,
    products.find(p => p.id === 'watch-1')!,
    products.find(p => p.id === 'watch-2')!,
    products.find(p => p.id === 'watch-5')!
  ];
}
