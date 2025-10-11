export const products = Array.from({ length: 12 }).map((_, i) => ({
  id: String(i + 1),
  title: `Product ${i + 1}`,
  category: i % 2 === 0 ? "Men" : "Women",
  price: 29 + i,
  inStock: i % 3 !== 0,
  image: "/placeholder.svg",
}));
