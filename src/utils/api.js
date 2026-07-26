const BASE = 'https://fakestoreapi.com';

const CATEGORY_RULES = [
  { key: 'fashion', label: 'Fashion', icon: '👗', test: (p) => p.category.includes('clothing') },
  { key: 'jewellery', label: 'Jewellery', icon: '💍', test: (p) => p.category.includes('jewel') },
  { key: 'electronics', label: 'Electronics', icon: '🔌', test: (p) => p.category === 'electronics' && !/laptop|monitor/i.test(p.title) },
  { key: 'computers', label: 'Computers', icon: '💻', test: (p) => p.category === 'electronics' && /laptop|monitor/i.test(p.title) },
  { key: 'reading', label: 'Books & Study', icon: '📚', test: (p) => /book|note|pen|pencil/i.test(p.title) },
  { key: 'beauty', label: 'Beauty', icon: '💄', test: () => false },
  { key: 'appliances', label: 'Appliances', icon: '🧰', test: () => false },
];

function categorize(product) {
  const rule = CATEGORY_RULES.find((r) => r.test(product));
  return rule ? rule.key : 'other';
}

export async function fetchProducts() {
  const res = await fetch(`${BASE}/products`);
  if (!res.ok) throw new Error('Failed to load products');
  const raw = await res.json();
  return raw.map((p) => ({
    id: p.id,
    title: p.title,
    price: p.price,
    image: p.image,
    description: p.description,
    rating: p.rating?.rate ?? 4,
    ratingCount: p.rating?.count ?? 0,
    categoryKey: categorize(p),
  }));
}

export function getCategoryList() {
  return CATEGORY_RULES.map(({ key, label, icon }) => ({ key, label, icon }));
}
