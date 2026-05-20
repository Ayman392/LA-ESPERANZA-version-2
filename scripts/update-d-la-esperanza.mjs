import fs from "node:fs/promises";
import path from "node:path";

const root = "D:/Perfume Website/la-esperanza";

async function read(rel) {
  return fs.readFile(path.join(root, rel), "utf8");
}

async function write(rel, text) {
  await fs.writeFile(path.join(root, rel), text, "utf8");
}

function replaceOnce(text, search, replacement, label) {
  if (!text.includes(search)) {
    throw new Error(`Could not find target for ${label}`);
  }
  return text.replace(search, replacement);
}

function replaceRegex(text, regex, replacement, label) {
  if (!regex.test(text)) {
    throw new Error(`Could not find target for ${label}`);
  }
  return text.replace(regex, replacement);
}

const productSeed = `-- Replace the demo catalog with the LA ESPERANZA launch products.
-- Product images use the existing PNG files in public/assets/products.

DELETE FROM product_images;
DELETE FROM reviews;
DELETE FROM products;

INSERT INTO products
(name, slug, description, price, discounted_price, cover_image, category, gender, fragrance_notes, sizes, featured, is_active)
VALUES
('ZEUS', 'zeus', 'A commanding masculine fragrance crafted for leaders. Fresh citrus opens with bold spice, evolving into smoky woods and magnetic depth.', 2500, 2200, '/assets/products/zeus.png', 'Luxury', 'Men', '{"top": ["Bergamot", "Pepper"], "middle": ["Lavender", "Sichuan Pepper", "Patchouli", "Geranium"], "base": ["Ambroxan", "Cedar", "Labdanum"]}'::jsonb, '[{"size": "30ml", "price": 2200}, {"size": "50ml", "price": 3100}, {"size": "100ml", "price": 4500}]'::jsonb, true, true),
('POSEIDON', 'poseidon', 'A refined oceanic scent balancing freshness and woody elegance. Sophisticated, timeless, and effortlessly confident.', 2600, 2300, '/assets/products/poseidon.png', 'Luxury', 'Men', '{"top": ["Grapefruit", "Lemon", "Mint", "Pink Pepper"], "middle": ["Ginger", "Nutmeg", "Jasmine"], "base": ["Incense", "Sandalwood", "Cedar", "Vetiver", "Patchouli"]}'::jsonb, '[{"size": "30ml", "price": 2300}, {"size": "50ml", "price": 3200}, {"size": "100ml", "price": 4600}]'::jsonb, true, true),
('VENYX', 'venyx', 'A modern energetic scent blending freshness and sensual woods. Designed for ambitious men who move with purpose.', 2450, 2150, '/assets/products/venyx.png', 'Luxury', 'Men', '{"top": ["Apple", "Ginger", "Bergamot"], "middle": ["Sage", "Juniper Berries", "Geranium"], "base": ["Amberwood", "Tonka Bean", "Cedar", "Vetiver"]}'::jsonb, '[{"size": "30ml", "price": 2150}, {"size": "50ml", "price": 3050}, {"size": "100ml", "price": 4450}]'::jsonb, true, true),
('TITAN', 'titan', 'Power, ambition, and sophistication bottled. A fruity-smoky masterpiece for dominant personalities.', 2900, 2550, '/assets/products/titan.png', 'Luxury', 'Men', '{"top": ["Pineapple", "Bergamot", "Black Currant", "Apple"], "middle": ["Birch", "Jasmine", "Rose", "Patchouli"], "base": ["Oakmoss", "Musk", "Ambergris", "Vanilla"]}'::jsonb, '[{"size": "30ml", "price": 2550}, {"size": "50ml", "price": 3450}, {"size": "100ml", "price": 4850}]'::jsonb, true, true),
('FLAME', 'flame', 'Bold, seductive, and electrifying. A vibrant fragrance that ignites passion and masculine charisma.', 2400, 2100, '/assets/products/flame.png', 'Luxury', 'Men', '{"top": ["Mint", "Lemon", "Green Apple"], "middle": ["Tonka Bean", "Geranium", "Ambroxan"], "base": ["Vanilla", "Vetiver", "Cedar", "Oakmoss"]}'::jsonb, '[{"size": "30ml", "price": 2100}, {"size": "50ml", "price": 3000}, {"size": "100ml", "price": 4400}]'::jsonb, true, true),
('MYST', 'myst', 'Dark, addictive, and irresistibly feminine. A bold fusion of coffee warmth and sweet floral sensuality.', 2500, 2200, '/assets/products/myst.png', 'Luxury', 'Women', '{"top": ["Pink Pepper", "Orange Blossom", "Pear"], "middle": ["Coffee", "Jasmine", "Bitter Almond"], "base": ["Vanilla", "Patchouli", "Cedarwood", "Cashmere Wood"]}'::jsonb, '[{"size": "30ml", "price": 2200}, {"size": "50ml", "price": 3100}, {"size": "100ml", "price": 4500}]'::jsonb, true, true),
('SERA', 'sera', 'Dreamy, soft, and uplifting. A cloud of creamy sweetness wrapped in airy elegance.', 2350, 2050, '/assets/products/sera.png', 'Luxury', 'Women', '{"top": ["Lavender", "Pear", "Bergamot"], "middle": ["Coconut Cream", "Praline", "Vanilla Orchid"], "base": ["Musk", "Woody Notes"]}'::jsonb, '[{"size": "30ml", "price": 2050}, {"size": "50ml", "price": 2950}, {"size": "100ml", "price": 4350}]'::jsonb, true, true),
('VELOUR', 'velour', 'Soft yet dangerously seductive. A luxurious contrast of white florals and dark gourmand warmth.', 2550, 2250, '/assets/products/velour.png', 'Luxury', 'Women', '{"top": ["Almond", "Coffee", "Bergamot"], "middle": ["Jasmine Sambac", "Tuberose", "Orange Blossom"], "base": ["Tonka Bean", "Cocoa", "Vanilla", "Sandalwood"]}'::jsonb, '[{"size": "30ml", "price": 2250}, {"size": "50ml", "price": 3150}, {"size": "100ml", "price": 4550}]'::jsonb, true, true),
('LUME', 'lume', 'Radiant and feminine. A fresh floral bouquet bursting with luminous warmth and graceful elegance.', 2300, 2000, '/assets/products/lume.png', 'Luxury', 'Women', '{"top": ["Peony", "Citrus", "Mandarin"], "middle": ["Rose", "Osmanthus"], "base": ["Patchouli", "Sandalwood", "Pink Pepper"]}'::jsonb, '[{"size": "30ml", "price": 2000}, {"size": "50ml", "price": 2900}, {"size": "100ml", "price": 4300}]'::jsonb, true, true),
('ROSEE', 'rosee', 'Elegant, romantic, and timeless. A couture floral fragrance with velvety softness and sparkling sophistication.', 2400, 2100, '/assets/products/rosee.png', 'Luxury', 'Women', '{"top": ["Bergamot", "Mandarin Orange"], "middle": ["Rose", "Peony", "Iris", "Lily-of-the-Valley"], "base": ["Musk", "Patchouli", "Vanilla"]}'::jsonb, '[{"size": "30ml", "price": 2100}, {"size": "50ml", "price": 3000}, {"size": "100ml", "price": 4400}]'::jsonb, true, true);
`;

await write("supabase/migrations/20260520043000_replace_demo_products.sql", productSeed);

let types = await read("src/lib/types.ts");
types = replaceOnce(
  types,
  `export interface ProductSize {
  size: string;
  stock: number;
}`,
  `export interface ProductSize {
  size: string;
  price?: number;
  stock?: number;
}`,
  "ProductSize price support"
);
await write("src/lib/types.ts", types);

let utils = await read("src/lib/utils.ts");
utils = replaceRegex(
  utils,
  /export function formatPrice\(amount: number\): string \{\s*return `[^`]+`;\s*\}/,
  `export function formatPrice(amount: number): string {
  return \`Tk \${amount.toLocaleString('en-BD')}\`;
}`,
  "formatPrice"
);
utils = replaceRegex(
  utils,
  /export const CATEGORIES = \[\s*\{ value: 'all', label: 'All' \},[\s\S]*?\];/,
  `export const CATEGORIES = [
  { value: 'all', label: 'All' },
  { value: 'Luxury', label: 'Luxury' },
  { value: 'oriental', label: 'Oriental' },
  { value: 'floral', label: 'Floral' },
  { value: 'woody', label: 'Woody' },
  { value: 'fresh', label: 'Fresh' },
  { value: 'aquatic', label: 'Aquatic' },
];`,
  "categories"
);
await write("src/lib/utils.ts", utils);

let tailwind = await read("tailwind.config.js");
if (!tailwind.includes(`sans: ['"Cormorant Garamond"', 'Georgia', 'serif']`)) {
  tailwind = replaceOnce(
    tailwind,
    `      fontFamily: {
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
      },`,
    `      fontFamily: {
        sans: ['"Cormorant Garamond"', 'Georgia', 'serif'],
        serif: ['"Cormorant Garamond"', 'Georgia', 'serif'],
      },`,
    "Tailwind sans font"
  );
}
await write("tailwind.config.js", tailwind);

let css = await read("src/index.css");
if (!css.includes(`font-family: "Cormorant Garamond", Georgia, serif;`)) {
  css = replaceOnce(
    css,
    `  body {
    background-color: #F6F1E9;
    color: #F8F5EE;
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
  }`,
    `  body {
    background-color: #F6F1E9;
    color: #F8F5EE;
    font-family: "Cormorant Garamond", Georgia, serif;
    -webkit-font-smoothing: antialiased;
    -moz-osx-font-smoothing: grayscale;
  }

  button, input, textarea, select {
    font-family: inherit;
  }`,
    "global font"
  );
}
await write("src/index.css", css);

let productCard = await read("src/components/ProductCard.tsx");
productCard = replaceOnce(
  productCard,
  `  const effectivePrice = product.discounted_price ?? product.price;
  const sizes = Array.isArray(product.sizes) ? product.sizes : [];
  const topNotes = Array.isArray(product.fragrance_notes?.top) ? product.fragrance_notes.top : [];
  const defaultSize = sizes[0]?.size ?? '50ml';`,
  `  const sizes = Array.isArray(product.sizes) ? product.sizes : [];
  const topNotes = Array.isArray(product.fragrance_notes?.top) ? product.fragrance_notes.top : [];
  const defaultSizeOption = sizes[0];
  const defaultSize = defaultSizeOption?.size ?? '50ml';
  const effectivePrice = defaultSizeOption?.price ?? product.discounted_price ?? product.price;`,
  "product card size price"
);
await write("src/components/ProductCard.tsx", productCard);

let detail = await read("src/pages/ProductDetailPage.tsx");
detail = replaceOnce(
  detail,
  `  const effectivePrice = product?.discounted_price ?? product?.price ?? 0;`,
  `  const basePrice = product?.discounted_price ?? product?.price ?? 0;
  const selectedSizeOption = product?.sizes.find((option) => option.size === selectedSize);
  const currentPrice = selectedSizeOption?.price ?? basePrice;`,
  "detail current price"
);
detail = replaceOnce(detail, `      unit_price: effectivePrice,`, `      unit_price: currentPrice,`, "detail cart price");
detail = replaceOnce(
  detail,
  `            <div className="flex items-center gap-4">
              <span className="text-gold text-3xl font-light">{formatPrice(effectivePrice)}</span>
              {product.discounted_price && (
                <span className="text-luxury-gray/40 text-xl line-through">{formatPrice(product.price)}</span>
              )}
            </div>`,
  `            <div className="flex items-center gap-4">
              <span className="text-gold text-3xl font-light">{formatPrice(currentPrice)}</span>
              {product.discounted_price && currentPrice === product.discounted_price && (
                <span className="text-luxury-gray/40 text-xl line-through">{formatPrice(product.price)}</span>
              )}
            </div>`,
  "detail price display"
);
detail = replaceOnce(
  detail,
  `                {product.sizes.map(({ size, stock }) => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    disabled={stock === 0}
                    className={\`px-4 py-2.5 text-xs tracking-wider border transition-all duration-200 \${
                      selectedSize === size
                        ? 'border-gold text-gold bg-gold/10'
                        : stock === 0
                        ? 'border-white/[0.05] text-luxury-gray/30 cursor-not-allowed'
                        : 'border-white/[0.12] text-luxury-gray hover:border-gold-accent/40 hover:text-gold-accent'
                    }\`}
                  >
                    {size}
                  </button>
                ))}`,
  `                {product.sizes.map(({ size, stock, price }) => (
                  <button
                    key={size}
                    onClick={() => setSelectedSize(size)}
                    disabled={stock === 0}
                    className={\`min-w-[92px] px-4 py-2.5 text-xs tracking-wider border transition-all duration-200 \${
                      selectedSize === size
                        ? 'border-gold text-gold bg-gold/10'
                        : stock === 0
                        ? 'border-white/[0.05] text-luxury-gray/30 cursor-not-allowed'
                        : 'border-white/[0.12] text-luxury-gray hover:border-gold-accent/40 hover:text-gold-accent'
                    }\`}
                  >
                    <span className="block">{size}</span>
                    {price && (
                      <span className="mt-1 block text-[10px] tracking-normal opacity-75">
                        {formatPrice(price)}
                      </span>
                    )}
                  </button>
                ))}`,
  "detail size selector"
);
await write("src/pages/ProductDetailPage.tsx", detail);

let admin = await read("src/pages/AdminPage.tsx");
admin = replaceOnce(admin, `  category: 'oriental', gender: 'unisex', cover_image: '',`, `  category: 'Luxury', gender: 'Men', cover_image: '',`, "admin defaults category");
admin = replaceOnce(admin, `  sizes: '50ml:10',`, `  sizes: '30ml:2200, 50ml:3100, 100ml:4500',`, "admin defaults sizes");
admin = replaceOnce(
  admin,
  `  const parseSizes = (sizesStr: string) =>
    sizesStr.split(',').map((s) => {
      const [size, stock] = s.trim().split(':');
      return { size: size?.trim() ?? '', stock: parseInt(stock?.trim() ?? '10', 10) };
    });`,
  `  const parseSizes = (sizesStr: string) =>
    sizesStr.split(',').map((s) => {
      const [size, price] = s.trim().split(':');
      const parsedPrice = parseFloat(price?.trim() ?? '');
      return { size: size?.trim() ?? '', price: Number.isFinite(parsedPrice) ? parsedPrice : 0 };
    });`,
  "admin parse size prices"
);
admin = replaceOnce(admin, `      sizes: product.sizes.map((s) => \`${s.size}:${s.stock}\`).join(', '),`, `      sizes: product.sizes.map((s) => \`${s.size}:${s.price ?? s.stock ?? ''}\`).join(', '),`, "admin edit size prices");
admin = replaceOnce(admin, `{['oriental', 'floral', 'woody', 'fresh', 'aquatic'].map((c) => (`, `{['Luxury', 'oriental', 'floral', 'woody', 'fresh', 'aquatic'].map((c) => (`, "admin category options");
admin = replaceOnce(admin, `{['men', 'women', 'unisex'].map((g) => (`, `{['Men', 'Women', 'Unisex'].map((g) => (`, "admin gender options");
admin = replaceOnce(admin, `{ name: 'sizes', label: 'Sizes (e.g. 30ml:25, 50ml:18, 100ml:10)' },`, `{ name: 'sizes', label: 'Sizes and prices (e.g. 30ml:2200, 50ml:3100, 100ml:4500)' },`, "admin size label");
await write("src/pages/AdminPage.tsx", admin);

let home = await read("src/pages/HomePage.tsx");
home = home.replace(/comment: 'Oud Noir Intense[^']*'/, `comment: 'MYST is dark, elegant, and beautifully feminine. The coffee-floral warmth feels premium from the first spray.'`);
home = home.replace(/comment: 'Black Amber Elite[^']*'/, `comment: 'ZEUS has become my daily power scent. It feels bold, polished, and far more expensive than the price.'`);
home = home.replace(/comment: 'The packaging alone[^']*'/, `comment: 'ROSEE is romantic without being heavy. The soft rose and musk dry-down is exactly my style.'`);
await write("src/pages/HomePage.tsx", home);

let footer = await read("src/components/Footer.tsx");
footer = replaceOnce(footer, `{['Oriental', 'Floral', 'Woody', 'Fresh', 'Aquatic', 'Unisex'].map((cat) => (`, `{['Luxury'].map((cat) => (`, "footer fragrance categories");
await write("src/components/Footer.tsx", footer);

console.log("Updated LA ESPERANZA products, size pricing, and global font.");
