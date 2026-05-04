// Shared product catalog. Used across all pages.
// Images use Unsplash CDN URLs (public, free hot-linkable).
const PRODUCTS = [
  {
    id: 'cp-block-5kg',
    name: 'Cocopeat Block 5kg',
    category: 'Blocks',
    price: 349,
    oldPrice: 449,
    badge: 'Bestseller',
    short: 'Compressed 5kg block — expands up to 75 litres of premium growing medium.',
    desc: 'Our flagship 5kg compressed cocopeat block is made from premium coconut husk fibre, washed to remove excess salts and sun-dried for maximum quality. Just add water — one block expands into 70-75 litres of light, airy growing medium perfect for seedlings, vegetables, flowers, and indoor plants. Eco-friendly, peat-free, and pH balanced.',
    options: ['1 Block', '2 Blocks', '5 Blocks', '10 Blocks'],
    features: ['Expands 8-9x', 'Low EC (washed)', 'pH 5.8-6.5', '100% biodegradable'],
    specs: { weight: '5 kg', expanded: '70-75 L', ph: '5.8-6.5', ec: '< 0.5 mS/cm' },
    img: 'https://images.unsplash.com/photo-1416879595882-3373a0480b5b?w=800&auto=format&fit=crop'
  },
  {
    id: 'cp-brick-650g',
    name: 'Cocopeat Brick 650g',
    category: 'Bricks',
    price: 79,
    oldPrice: 99,
    badge: 'Starter',
    short: 'Mini compressed brick — perfect for home gardeners and balcony setups.',
    desc: 'A handy 650g cocopeat brick designed for hobby gardeners, balcony growers and small potting projects. Soak in water for 10 minutes and watch it expand to ~9 litres of fluffy, water-retaining growing medium. Reusable, sustainable, and gentle on tender roots.',
    options: ['1 Brick', '5 Bricks', '10 Bricks'],
    features: ['Expands to 9L', 'Quick rehydrate', 'Compact storage', 'Beginner friendly'],
    specs: { weight: '650 g', expanded: '8-9 L', ph: '5.8-6.5', ec: '< 0.5 mS/cm' },
    img: 'https://images.unsplash.com/photo-1466692476868-aef1dfb1e735?w=800&auto=format&fit=crop'
  },
  {
    id: 'cp-grow-bag',
    name: 'Pre-filled Grow Bag',
    category: 'Grow Bags',
    price: 149,
    oldPrice: 199,
    badge: 'Ready to use',
    short: 'Plant-and-grow bag, pre-filled with premium cocopeat — no mixing needed.',
    desc: 'Pre-filled cocopeat grow bags ready for instant planting. Perfect for tomatoes, chillies, herbs and leafy greens. UV-stabilised, drainage-ready, and reusable for 2-3 seasons. Just slit, plant, and water.',
    options: ['Small (5L)', 'Medium (10L)', 'Large (20L)'],
    features: ['Pre-filled', 'UV-stabilised', 'Drainage holes', 'Reusable'],
    specs: { weight: '2-8 kg', volume: '5-20 L', material: 'HDPE + cocopeat' },
    img: 'https://images.unsplash.com/photo-1523348837708-15d4a09cfac2?w=800&auto=format&fit=crop'
  },
  {
    id: 'cp-husk-chips',
    name: 'Coir Husk Chips',
    category: 'Chips',
    price: 199,
    oldPrice: 249,
    badge: 'Orchid favourite',
    short: 'Chunky coir chips — ideal aeration medium for orchids and aroids.',
    desc: 'Coarse coir husk chips provide excellent aeration and drainage. The go-to medium for orchids, anthuriums, monsteras and other aroids. Long-lasting, slow to break down, and naturally pest-resistant.',
    options: ['2 kg', '5 kg', '10 kg'],
    features: ['Long lasting', 'Excellent aeration', 'Slow decompose', 'Pest resistant'],
    specs: { weight: '2-10 kg', size: '5-25 mm chunks', ph: '5.5-6.5' },
    img: 'https://images.unsplash.com/photo-1459411552884-841db9b3cc2a?w=800&auto=format&fit=crop'
  },
  {
    id: 'cp-loose-25kg',
    name: 'Loose Cocopeat 25kg',
    category: 'Bulk',
    price: 599,
    oldPrice: 749,
    badge: 'Bulk',
    short: 'Pre-expanded loose cocopeat — bulk pack for serious growers.',
    desc: 'Pre-expanded, ready-to-use loose cocopeat in a 25kg bag. Designed for nurseries, polyhouses, greenhouses and large-scale gardeners. Washed, buffered and lab-tested. Ships compressed for easy transport.',
    options: ['1 Bag', '5 Bags', '10 Bags'],
    features: ['Pre-expanded', 'Lab-tested', 'Buffered', 'Nursery-grade'],
    specs: { weight: '25 kg', expanded: '~250 L', ph: '5.8-6.5', ec: '< 0.5 mS/cm' },
    img: 'https://images.unsplash.com/photo-1485955900006-10f4d324d411?w=800&auto=format&fit=crop'
  },
  {
    id: 'cp-seedling-tray',
    name: 'Seedling Tray Kit',
    category: 'Kits',
    price: 249,
    oldPrice: 329,
    badge: 'Kit',
    short: '50-cell tray + cocopeat starter pellets for sprouting seedlings.',
    desc: 'Everything you need to start seedlings: a 50-cell propagation tray, 50 compressed cocopeat starter pellets, and a clear humidity dome. Just add water and seeds.',
    options: ['50 cells', '105 cells'],
    features: ['Reusable tray', 'Humidity dome', 'Starter pellets', 'High germination'],
    specs: { cells: '50', material: 'Food-grade plastic', includes: 'Tray + pellets + dome' },
    img: 'https://images.unsplash.com/photo-1530836369250-ef72a3f5cda8?w=800&auto=format&fit=crop'
  },
  {
    id: 'cp-mix-potting',
    name: 'Premium Potting Mix',
    category: 'Mixes',
    price: 299,
    oldPrice: 379,
    badge: 'New',
    short: 'Cocopeat + perlite + vermicompost — ready-to-use balanced potting mix.',
    desc: 'A perfectly balanced potting mix for indoor plants and container gardening. Blend of premium cocopeat (60%), perlite (20%) and vermicompost (20%). Light, airy, nutrient-rich, and pH balanced.',
    options: ['5 kg', '10 kg', '20 kg'],
    features: ['Pre-mixed', 'Vermicompost added', 'Indoor friendly', 'pH balanced'],
    specs: { weight: '5-20 kg', mix: '60/20/20', ph: '6.0-6.5' },
    img: 'https://images.unsplash.com/photo-1531171596281-8b5d26917d8b?w=800&auto=format&fit=crop'
  },
  {
    id: 'cp-bulk-50kg',
    name: 'Wholesale Cocopeat 50kg',
    category: 'Bulk',
    price: 1099,
    oldPrice: 1399,
    badge: 'Trade',
    short: 'Compressed wholesale block — for nurseries, farms and large projects.',
    desc: 'Heavy-duty 50kg wholesale block of premium cocopeat. Expands to 700+ litres. Ideal for commercial nurseries, polyhouse setups, terrace farms and landscaping projects. Bulk pricing available — contact us for orders above 10 units.',
    options: ['1 Block', '5 Blocks', '10 Blocks'],
    features: ['700L expanded', 'Wholesale grade', 'Lab-tested', 'Bulk discount'],
    specs: { weight: '50 kg', expanded: '700+ L', ph: '5.8-6.5', ec: '< 0.5 mS/cm' },
    img: 'https://images.unsplash.com/photo-1502082553048-f009c37129b9?w=800&auto=format&fit=crop'
  }
];

const CATEGORIES = ['All', 'Blocks', 'Bricks', 'Grow Bags', 'Chips', 'Kits', 'Mixes', 'Bulk'];

function getProduct(id) {
  return PRODUCTS.find(p => p.id === id);
}

function inr(amount) {
  return '₹' + amount.toLocaleString('en-IN');
}
