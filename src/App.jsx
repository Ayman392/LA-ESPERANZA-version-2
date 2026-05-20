import { useMemo, useState } from "react";
import {
  ArrowRight,
  BadgeCheck,
  BarChart3,
  Bell,
  Boxes,
  CheckCircle2,
  ChevronDown,
  Clock3,
  CreditCard,
  Eye,
  Facebook,
  Filter,
  Gem,
  Heart,
  Instagram,
  LayoutDashboard,
  Lock,
  Mail,
  MapPin,
  Menu,
  MessageCircle,
  Minus,
  Package,
  PackageCheck,
  Phone,
  Plus,
  Search,
  ShieldCheck,
  ShoppingBag,
  SlidersHorizontal,
  Sparkles,
  Star,
  TicketPercent,
  Truck,
  User,
  Users,
  X
} from "lucide-react";

const asset = "/assets/la-esperanza-hero.png";

const products = [
  {
    id: 1,
    name: "Midnight Oud",
    inspiredBy: "Inspired by Oud Wood",
    gender: "Men",
    longevity: "8-10 hours",
    price: 1290,
    rating: 4.9,
    reviews: 184,
    hue: "8deg",
    notes: {
      top: "Cardamom, pink pepper, citrus spark",
      middle: "Oud, sandalwood, clean cedar",
      base: "Amber, tonka, soft musk"
    },
    occasion: ["Night", "Date", "Formal"],
    tag: "Best Seller"
  },
  {
    id: 2,
    name: "Bloom No. 07",
    inspiredBy: "Inspired by J'adore",
    gender: "Women",
    longevity: "7-9 hours",
    price: 1180,
    rating: 4.8,
    reviews: 152,
    hue: "326deg",
    notes: {
      top: "Pear, bergamot, mandarin",
      middle: "Jasmine, rose, ylang ylang",
      base: "Vanilla, musk, warm woods"
    },
    occasion: ["Day", "Office", "Brunch"],
    tag: "Soft Floral"
  },
  {
    id: 3,
    name: "Amber Muse",
    inspiredBy: "Inspired by Baccarat Rouge 540",
    gender: "Unisex",
    longevity: "10-12 hours",
    price: 1490,
    rating: 5,
    reviews: 241,
    hue: "38deg",
    notes: {
      top: "Saffron, orange zest, mineral air",
      middle: "Amberwood, jasmine, ambergris",
      base: "Fir resin, cedar, skin musk"
    },
    occasion: ["Date", "Night", "Event"],
    tag: "Premium"
  },
  {
    id: 4,
    name: "Velvet Noir",
    inspiredBy: "Inspired by Black Opium",
    gender: "Women",
    longevity: "8-10 hours",
    price: 1320,
    rating: 4.7,
    reviews: 116,
    hue: "285deg",
    notes: {
      top: "Pink pepper, coffee accord",
      middle: "Orange blossom, white florals",
      base: "Vanilla, patchouli, cashmere"
    },
    occasion: ["Night", "Date", "Party"],
    tag: "Seductive"
  },
  {
    id: 5,
    name: "Citrus Meridian",
    inspiredBy: "Inspired by Aventus Cologne",
    gender: "Men",
    longevity: "6-8 hours",
    price: 1120,
    rating: 4.6,
    reviews: 93,
    hue: "156deg",
    notes: {
      top: "Mandarin, ginger, mint",
      middle: "Patchouli, vetiver, clean spice",
      base: "Birch, musk, amber"
    },
    occasion: ["Day", "Office", "Gym"],
    tag: "Fresh"
  },
  {
    id: 6,
    name: "Saffron Silk",
    inspiredBy: "Inspired by Libre Intense",
    gender: "Women",
    longevity: "9-11 hours",
    price: 1390,
    rating: 4.9,
    reviews: 167,
    hue: "24deg",
    notes: {
      top: "Lavender, bergamot, saffron",
      middle: "Orange blossom, orchid",
      base: "Vanilla, amber, smoked woods"
    },
    occasion: ["Office", "Date", "Evening"],
    tag: "Elegant"
  },
  {
    id: 7,
    name: "Aqua Reverie",
    inspiredBy: "Inspired by Acqua di Gio",
    gender: "Unisex",
    longevity: "6-8 hours",
    price: 990,
    rating: 4.5,
    reviews: 81,
    hue: "190deg",
    notes: {
      top: "Marine accord, lime, neroli",
      middle: "Jasmine, rosemary, sage",
      base: "White musk, cedar, amber"
    },
    occasion: ["Day", "Office", "Travel"],
    tag: "Everyday"
  },
  {
    id: 8,
    name: "Rose Atelier",
    inspiredBy: "Inspired by Delina",
    gender: "Women",
    longevity: "7-9 hours",
    price: 1250,
    rating: 4.8,
    reviews: 139,
    hue: "338deg",
    notes: {
      top: "Lychee, rhubarb, bergamot",
      middle: "Turkish rose, peony, lily",
      base: "Cashmeran, vanilla, musk"
    },
    occasion: ["Day", "Date", "Wedding"],
    tag: "Romantic"
  }
];

const categories = [
  { name: "Men", subtitle: "Bold, refined, magnetic", count: 42 },
  { name: "Women", subtitle: "Soft power in every note", count: 58 },
  { name: "Unisex", subtitle: "Modern signatures for everyone", count: 26 },
  { name: "Best Sellers", subtitle: "The most reordered blends", count: 18 }
];

const reviews = [
  {
    name: "Nafisa Rahman",
    location: "Dhaka",
    text: "The packaging feels premium and the scent lasted through a full workday. It feels expensive without being loud."
  },
  {
    name: "Ariyan Chowdhury",
    location: "Chattogram",
    text: "Midnight Oud got compliments the first evening I wore it. Delivery was fast and the bottle looks beautiful on my desk."
  },
  {
    name: "Maliha Karim",
    location: "Sylhet",
    text: "Clean ordering, COD option, and a very polished fragrance. This is exactly what affordable luxury should feel like."
  }
];

const adminRows = [
  ["#LE-1048", "Amber Muse", "bKash paid", "Processing", "Tk 1,490"],
  ["#LE-1047", "Velvet Noir", "COD", "Pending", "Tk 1,320"],
  ["#LE-1046", "Midnight Oud", "Nagad paid", "Completed", "Tk 2,580"],
  ["#LE-1045", "Bloom No. 07", "Rocket pending", "Cancelled", "Tk 1,180"]
];

function formatPrice(value) {
  return `Tk ${value.toLocaleString("en-BD")}`;
}

function App() {
  const [view, setView] = useState("home");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(products[2]);
  const [cart, setCart] = useState([{ ...products[2], qty: 1, size: "50ml" }]);
  const [wishlist, setWishlist] = useState([2, 6]);
  const [compare, setCompare] = useState([1, 3]);
  const [quickView, setQuickView] = useState(null);
  const [search, setSearch] = useState("");
  const [gender, setGender] = useState("All");
  const [sort, setSort] = useState("Popularity");
  const [coupon, setCoupon] = useState("");
  const [recentlyViewed, setRecentlyViewed] = useState([products[3], products[0], products[5]]);

  const filteredProducts = useMemo(() => {
    const filtered = products.filter((product) => {
      const matchesGender = gender === "All" || product.gender === gender;
      const haystack = `${product.name} ${product.inspiredBy} ${product.notes.top} ${product.notes.middle} ${product.notes.base}`.toLowerCase();
      return matchesGender && haystack.includes(search.toLowerCase());
    });

    return [...filtered].sort((a, b) => {
      if (sort === "Price low") return a.price - b.price;
      if (sort === "Price high") return b.price - a.price;
      if (sort === "Newest") return b.id - a.id;
      if (sort === "Best sellers") return b.reviews - a.reviews;
      return b.rating - a.rating;
    });
  }, [gender, search, sort]);

  const cartSubtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const couponDiscount = coupon.trim().toUpperCase() === "LUXURY10" ? Math.round(cartSubtotal * 0.1) : 0;
  const deliveryFee = cartSubtotal > 2500 ? 0 : 80;
  const cartTotal = cartSubtotal - couponDiscount + deliveryFee;

  const navigate = (nextView, product) => {
    if (product) {
      setSelectedProduct(product);
      setRecentlyViewed((current) => [product, ...current.filter((item) => item.id !== product.id)].slice(0, 4));
    }
    setView(nextView);
    setMobileOpen(false);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const addToCart = (product, size = "50ml") => {
    setCart((current) => {
      const existing = current.find((item) => item.id === product.id && item.size === size);
      if (existing) {
        return current.map((item) =>
          item.id === product.id && item.size === size ? { ...item, qty: item.qty + 1 } : item
        );
      }
      return [...current, { ...product, qty: 1, size }];
    });
  };

  const updateQty = (id, size, delta) => {
    setCart((current) =>
      current
        .map((item) =>
          item.id === id && item.size === size ? { ...item, qty: Math.max(1, item.qty + delta) } : item
        )
        .filter(Boolean)
    );
  };

  const toggleWishlist = (id) => {
    setWishlist((current) => (current.includes(id) ? current.filter((item) => item !== id) : [...current, id]));
  };

  const toggleCompare = (id) => {
    setCompare((current) => {
      if (current.includes(id)) return current.filter((item) => item !== id);
      return [...current.slice(-2), id];
    });
  };

  return (
    <div className="app">
      <Navbar
        cartCount={cart.length}
        wishlistCount={wishlist.length}
        navigate={navigate}
        mobileOpen={mobileOpen}
        setMobileOpen={setMobileOpen}
      />

      {view === "home" && (
        <HomePage
          products={products}
          navigate={navigate}
          addToCart={addToCart}
          toggleWishlist={toggleWishlist}
          wishlist={wishlist}
          setQuickView={setQuickView}
        />
      )}

      {view === "shop" && (
        <ShopPage
          products={filteredProducts}
          search={search}
          setSearch={setSearch}
          gender={gender}
          setGender={setGender}
          sort={sort}
          setSort={setSort}
          navigate={navigate}
          addToCart={addToCart}
          wishlist={wishlist}
          toggleWishlist={toggleWishlist}
          compare={compare}
          toggleCompare={toggleCompare}
          setQuickView={setQuickView}
        />
      )}

      {view === "product" && (
        <ProductDetail
          product={selectedProduct}
          products={products}
          navigate={navigate}
          addToCart={addToCart}
          recentlyViewed={recentlyViewed}
          toggleWishlist={toggleWishlist}
          wishlist={wishlist}
          setQuickView={setQuickView}
        />
      )}

      {view === "cart" && (
        <CartCheckout
          cart={cart}
          setCart={setCart}
          updateQty={updateQty}
          cartSubtotal={cartSubtotal}
          coupon={coupon}
          setCoupon={setCoupon}
          couponDiscount={couponDiscount}
          deliveryFee={deliveryFee}
          cartTotal={cartTotal}
          navigate={navigate}
        />
      )}

      {view === "login" && <AuthPage navigate={navigate} />}
      {view === "track" && <TrackingPage navigate={navigate} />}
      {view === "admin" && <AdminDashboard />}

      <Footer navigate={navigate} />

      {quickView && (
        <QuickViewModal
          product={quickView}
          close={() => setQuickView(null)}
          addToCart={addToCart}
          navigate={navigate}
          wishlist={wishlist}
          toggleWishlist={toggleWishlist}
        />
      )}
    </div>
  );
}

function Navbar({ cartCount, wishlistCount, navigate, mobileOpen, setMobileOpen }) {
  const links = [
    ["Home", "home"],
    ["Shop", "shop"],
    ["Collections", "shop"],
    ["About", "home"],
    ["Contact", "track"]
  ];

  return (
    <header className="navbar">
      <button className="icon-button menu-button" aria-label="Open menu" onClick={() => setMobileOpen(true)}>
        <Menu size={20} />
      </button>
      <button className="brand-lockup" onClick={() => navigate("home")} aria-label="LA ESPERANZA home">
        <span className="brand-mark">LE</span>
        <span>
          <strong>LA ESPERANZA</strong>
          <small>Luxury in Every Drop</small>
        </span>
      </button>
      <nav className="desktop-nav">
        {links.map(([label, target]) => (
          <button key={label} onClick={() => navigate(target)}>
            {label}
          </button>
        ))}
      </nav>
      <div className="nav-actions">
        <button className="icon-button" aria-label="Search" onClick={() => navigate("shop")}>
          <Search size={19} />
        </button>
        <button className="icon-button count-button" aria-label="Wishlist" onClick={() => navigate("shop")}>
          <Heart size={19} />
          <span>{wishlistCount}</span>
        </button>
        <button className="icon-button count-button" aria-label="Cart" onClick={() => navigate("cart")}>
          <ShoppingBag size={19} />
          <span>{cartCount}</span>
        </button>
        <button className="soft-nav-button" onClick={() => navigate("login")}>
          <User size={17} />
          Login
        </button>
      </div>
      {mobileOpen && (
        <div className="mobile-panel">
          <div className="mobile-panel-top">
            <span>LA ESPERANZA</span>
            <button className="icon-button" aria-label="Close menu" onClick={() => setMobileOpen(false)}>
              <X size={20} />
            </button>
          </div>
          {links.map(([label, target]) => (
            <button key={label} onClick={() => navigate(target)}>
              {label}
            </button>
          ))}
          <button onClick={() => navigate("cart")}>Cart and Checkout</button>
          <button onClick={() => navigate("login")}>Login or Signup</button>
          <button onClick={() => navigate("admin")}>Admin Panel</button>
        </div>
      )}
    </header>
  );
}

function HomePage({ products, navigate, addToCart, toggleWishlist, wishlist, setQuickView }) {
  const bestSellers = products.slice(0, 4);

  return (
    <main>
      <section className="hero-section">
        <div className="hero-copy">
          <span className="eyebrow">Inspired perfumes for Bangladesh</span>
          <h1>Luxury in Every Drop</h1>
          <p>
            Premium inspired fragrances crafted for confidence, elegance, and everyday luxury.
          </p>
          <div className="hero-actions">
            <button className="primary-button" onClick={() => navigate("shop")}>
              Shop Collection
              <ArrowRight size={18} />
            </button>
            <a className="secondary-button" href="https://wa.me/8801700000000" target="_blank" rel="noreferrer">
              <MessageCircle size={18} />
              Order on WhatsApp
            </a>
          </div>
          <div className="hero-proof">
            <span>
              <strong>4.9/5</strong>
              Customer rating
            </span>
            <span>
              <strong>24-72h</strong>
              Bangladesh delivery
            </span>
            <span>
              <strong>COD</strong>
              bKash, Nagad, Rocket
            </span>
          </div>
        </div>
        <div className="hero-visual">
          <img src={asset} alt="LA ESPERANZA perfume bottle" />
          <div className="floating-note">
            <Sparkles size={16} />
            Inspired premium fragrance
          </div>
        </div>
      </section>

      <section className="section-block">
        <SectionHeader kicker="Collections" title="Designed for every signature" />
        <div className="category-grid">
          {categories.map((category) => (
            <button className="category-card" key={category.name} onClick={() => navigate("shop")}>
              <span>{category.name}</span>
              <p>{category.subtitle}</p>
              <small>{category.count} scents</small>
            </button>
          ))}
        </div>
      </section>

      <section className="section-block">
        <SectionHeader
          kicker="Best sellers"
          title="Fragrances people reorder"
          action={<button onClick={() => navigate("shop")}>View all</button>}
        />
        <div className="product-grid">
          {bestSellers.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              navigate={navigate}
              addToCart={addToCart}
              toggleWishlist={toggleWishlist}
              wishlisted={wishlist.includes(product.id)}
              setQuickView={setQuickView}
            />
          ))}
        </div>
      </section>

      <section className="section-block why-section">
        <SectionHeader kicker="Why choose us" title="Premium where it matters" />
        <div className="benefit-grid">
          <BenefitCard icon={<Gem />} title="Affordable luxury" text="Elevated blends and packaging priced for everyday reach." />
          <BenefitCard icon={<Clock3 />} title="Long-lasting scent" text="Concentrated profiles built for Bangladesh weather and long days." />
          <BenefitCard icon={<BadgeCheck />} title="Inspired premium fragrances" text="Recognizable fragrance directions with a polished LA ESPERANZA finish." />
          <BenefitCard icon={<Truck />} title="Delivery inside Bangladesh" text="Dhaka and nationwide delivery with COD and mobile payment support." />
        </div>
      </section>

      <section className="trust-band">
        <div>
          <span className="eyebrow">Trust and quality</span>
          <h2>Made to feel refined from first spray to final unboxing.</h2>
        </div>
        <p>
          Every order is checked for bottle finish, sprayer quality, label alignment, secure packaging, and scent consistency. The experience is built to feel premium, reliable, and gift-ready without pushing the price out of reach.
        </p>
        <div className="trust-list">
          <span><ShieldCheck size={18} /> Quality checked</span>
          <span><PackageCheck size={18} /> Secure packaging</span>
          <span><CheckCircle2 size={18} /> Satisfaction focused</span>
        </div>
      </section>

      <section className="showcase-section">
        <div className="showcase-image">
          <img src={asset} alt="Premium perfume bottle showcase" />
        </div>
        <div className="showcase-copy">
          <span className="eyebrow">Product showcase</span>
          <h2>A bottle worthy of the scent inside.</h2>
          <p>
            Minimal bottle forms, soft champagne accents, clean labels, and tactile packaging create a brand impression that feels serious, modern, and quietly seductive.
          </p>
          <button className="primary-button" onClick={() => navigate("product", products[2])}>
            Explore Amber Muse
            <ArrowRight size={18} />
          </button>
        </div>
      </section>

      <section className="section-block">
        <SectionHeader kicker="Reviews" title="Customers call it polished, lasting, and easy to trust" />
        <div className="review-grid">
          {reviews.map((review) => (
            <article className="review-card" key={review.name}>
              <Rating value={5} />
              <p>{review.text}</p>
              <strong>{review.name}</strong>
              <small>{review.location}, Bangladesh</small>
            </article>
          ))}
        </div>
      </section>

      <FAQSection />
      <WhatsAppSection />
    </main>
  );
}

function ShopPage({
  products,
  search,
  setSearch,
  gender,
  setGender,
  sort,
  setSort,
  navigate,
  addToCart,
  wishlist,
  toggleWishlist,
  compare,
  toggleCompare,
  setQuickView
}) {
  const comparisonProducts = compare.map((id) => products.find((product) => product.id === id) || products[0]).filter(Boolean);

  return (
    <main className="page-shell">
      <section className="page-hero compact">
        <span className="eyebrow">Shop</span>
        <h1>Find your everyday signature.</h1>
        <p>Search, compare, filter, and quick-view premium inspired scents made for Bangladesh delivery.</p>
      </section>

      <section className="shop-layout">
        <aside className="filter-panel">
          <div className="filter-title">
            <Filter size={18} />
            Filters
          </div>
          <label>
            Gender
            <select value={gender} onChange={(event) => setGender(event.target.value)}>
              <option>All</option>
              <option>Men</option>
              <option>Women</option>
              <option>Unisex</option>
            </select>
          </label>
          <FilterGroup title="Inspired brand" options={["Dior", "Creed", "YSL", "Tom Ford", "Maison Francis"]} />
          <FilterGroup title="Notes" options={["Amber", "Oud", "Rose", "Citrus", "Musk"]} />
          <FilterGroup title="Longevity" options={["6-8 hours", "8-10 hours", "10-12 hours"]} />
          <FilterGroup title="Size" options={["30ml", "50ml", "100ml"]} />
          <FilterGroup title="Occasion" options={["Day", "Night", "Date", "Office"]} />
          <div className="price-range">
            <span>Price</span>
            <div>
              <small>Tk 900</small>
              <small>Tk 1,600</small>
            </div>
            <input type="range" min="900" max="1600" defaultValue="1490" />
          </div>
        </aside>

        <div className="shop-results">
          <div className="shop-toolbar">
            <label className="search-field">
              <Search size={18} />
              <input
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search perfume, notes, inspired fragrance"
              />
            </label>
            <label className="sort-field">
              <SlidersHorizontal size={18} />
              <select value={sort} onChange={(event) => setSort(event.target.value)}>
                <option>Popularity</option>
                <option>Price low</option>
                <option>Price high</option>
                <option>Newest</option>
                <option>Best sellers</option>
              </select>
            </label>
          </div>

          <div className="product-grid shop-grid">
            {products.map((product) => (
              <ProductCard
                key={product.id}
                product={product}
                navigate={navigate}
                addToCart={addToCart}
                toggleWishlist={toggleWishlist}
                wishlisted={wishlist.includes(product.id)}
                setQuickView={setQuickView}
                compareActive={compare.includes(product.id)}
                toggleCompare={toggleCompare}
              />
            ))}
          </div>

          <section className="compare-panel">
            <div>
              <span className="eyebrow">Compare</span>
              <h2>Product comparison</h2>
            </div>
            <div className="compare-table">
              {comparisonProducts.map((product) => (
                <div className="compare-column" key={product.id}>
                  <strong>{product.name}</strong>
                  <span>{product.gender}</span>
                  <span>{product.longevity}</span>
                  <span>{formatPrice(product.price)}</span>
                  <button onClick={() => navigate("product", product)}>Open</button>
                </div>
              ))}
            </div>
          </section>
        </div>
      </section>
    </main>
  );
}

function ProductDetail({
  product,
  products,
  navigate,
  addToCart,
  recentlyViewed,
  toggleWishlist,
  wishlist,
  setQuickView
}) {
  const [size, setSize] = useState("50ml");
  const [qty, setQty] = useState(1);
  const related = products.filter((item) => item.gender === product.gender && item.id !== product.id).slice(0, 3);

  const addQuantity = () => {
    for (let index = 0; index < qty; index += 1) {
      addToCart(product, size);
    }
  };

  const buyNow = () => {
    addQuantity();
    navigate("cart");
  };

  return (
    <main className="page-shell product-detail-page">
      <section className="product-detail">
        <div className="gallery">
          <div className="main-gallery-image" style={{ "--hue": product.hue }}>
            <img src={asset} alt={`${product.name} bottle`} />
          </div>
          <div className="thumbnail-row">
            {[0, 1, 2].map((item) => (
              <button key={item} style={{ "--hue": `${parseInt(product.hue, 10) + item * 24}deg` }}>
                <img src={asset} alt={`${product.name} angle ${item + 1}`} />
              </button>
            ))}
          </div>
        </div>

        <div className="product-info">
          <span className="product-tag">{product.tag}</span>
          <h1>{product.name}</h1>
          <p className="inspired">{product.inspiredBy}</p>
          <Rating value={product.rating} reviews={product.reviews} />
          <p className="detail-price">{formatPrice(product.price)}</p>
          <div className="notes-grid">
            <NoteBlock title="Top notes" text={product.notes.top} />
            <NoteBlock title="Middle notes" text={product.notes.middle} />
            <NoteBlock title="Base notes" text={product.notes.base} />
          </div>
          <div className="detail-meta">
            <span><Clock3 size={17} /> {product.longevity}</span>
            <span><User size={17} /> {product.gender}</span>
            <span><Truck size={17} /> Bangladesh delivery only</span>
          </div>
          <div className="occasion-list">
            {product.occasion.map((occasion) => (
              <span key={occasion}>{occasion}</span>
            ))}
          </div>
          <div className="selector-block">
            <span>Size</span>
            <div className="segmented">
              {["30ml", "50ml", "100ml"].map((option) => (
                <button key={option} className={size === option ? "active" : ""} onClick={() => setSize(option)}>
                  {option}
                </button>
              ))}
            </div>
          </div>
          <div className="quantity-row">
            <span>Quantity</span>
            <div className="stepper">
              <button onClick={() => setQty(Math.max(1, qty - 1))}><Minus size={16} /></button>
              <strong>{qty}</strong>
              <button onClick={() => setQty(qty + 1)}><Plus size={16} /></button>
            </div>
          </div>
          <div className="detail-actions">
            <button className="primary-button" onClick={addQuantity}>
              <ShoppingBag size={18} />
              Add to Cart
            </button>
            <button className="dark-button" onClick={buyNow}>
              Buy Now
            </button>
            <button className="icon-button detail-wishlist" onClick={() => toggleWishlist(product.id)}>
              <Heart size={19} fill={wishlist.includes(product.id) ? "#111111" : "none"} />
            </button>
          </div>
        </div>
      </section>

      <section className="section-block">
        <SectionHeader kicker="Customer reviews" title="What wearers notice first" />
        <div className="review-grid">
          {reviews.slice(0, 2).map((review) => (
            <article className="review-card" key={review.name}>
              <Rating value={5} />
              <p>{review.text}</p>
              <strong>{review.name}</strong>
              <small>{review.location}, Bangladesh</small>
            </article>
          ))}
        </div>
      </section>

      <section className="section-block">
        <SectionHeader kicker="Related products" title="Similar signatures" />
        <div className="product-grid">
          {related.map((item) => (
            <ProductCard
              key={item.id}
              product={item}
              navigate={navigate}
              addToCart={addToCart}
              toggleWishlist={toggleWishlist}
              wishlisted={wishlist.includes(item.id)}
              setQuickView={setQuickView}
            />
          ))}
        </div>
      </section>

      <section className="section-block">
        <SectionHeader kicker="Recently viewed" title="Continue exploring" />
        <div className="mini-product-row">
          {recentlyViewed.map((item) => (
            <button key={item.id} onClick={() => navigate("product", item)}>
              <img src={asset} alt={item.name} style={{ filter: `hue-rotate(${item.hue})` }} />
              <span>{item.name}</span>
              <small>{formatPrice(item.price)}</small>
            </button>
          ))}
        </div>
      </section>
    </main>
  );
}

function CartCheckout({
  cart,
  setCart,
  updateQty,
  cartSubtotal,
  coupon,
  setCoupon,
  couponDiscount,
  deliveryFee,
  cartTotal,
  navigate
}) {
  const [payment, setPayment] = useState("Cash on Delivery");
  const [step, setStep] = useState("Cart");

  return (
    <main className="page-shell">
      <section className="page-hero compact">
        <span className="eyebrow">Secure checkout</span>
        <h1>Clean, fast ordering inside Bangladesh.</h1>
        <p>Supports Cash on Delivery, bKash, Nagad, and Rocket with clear payment and delivery status.</p>
      </section>

      <div className="checkout-steps">
        {["Cart", "Delivery", "Payment", "Review"].map((item) => (
          <button key={item} className={step === item ? "active" : ""} onClick={() => setStep(item)}>
            {item}
          </button>
        ))}
      </div>

      <section className="checkout-layout">
        <div className="cart-panel">
          {cart.map((item) => (
            <article className="cart-item" key={`${item.id}-${item.size}`}>
              <img src={asset} alt={item.name} style={{ filter: `hue-rotate(${item.hue})` }} />
              <div>
                <strong>{item.name}</strong>
                <span>{item.size} | {item.inspiredBy}</span>
                <small>{formatPrice(item.price)}</small>
              </div>
              <div className="stepper">
                <button onClick={() => updateQty(item.id, item.size, -1)}><Minus size={15} /></button>
                <strong>{item.qty}</strong>
                <button onClick={() => updateQty(item.id, item.size, 1)}><Plus size={15} /></button>
              </div>
              <button className="remove-button" onClick={() => setCart((current) => current.filter((cartItem) => cartItem !== item))}>
                Remove
              </button>
            </article>
          ))}
          {cart.length === 0 && (
            <div className="empty-state">
              <ShoppingBag size={30} />
              <p>Your cart is empty.</p>
              <button className="primary-button" onClick={() => navigate("shop")}>Shop perfumes</button>
            </div>
          )}

          <div className="delivery-form">
            <label>
              Full name
              <input placeholder="Your name" />
            </label>
            <label>
              Phone number
              <input placeholder="+8801XXXXXXXXX" />
            </label>
            <label>
              Delivery address
              <textarea placeholder="House, road, area, city, Bangladesh" />
            </label>
          </div>
        </div>

        <aside className="summary-panel">
          <div className="secure-note">
            <Lock size={18} />
            Secure checkout. Delivery inside Bangladesh only.
          </div>
          <label className="coupon-field">
            Coupon code
            <div>
              <input value={coupon} onChange={(event) => setCoupon(event.target.value)} placeholder="Try LUXURY10" />
              <button>Apply</button>
            </div>
          </label>
          <div className="payment-grid">
            {["Cash on Delivery", "bKash", "Nagad", "Rocket"].map((method) => (
              <button key={method} className={payment === method ? "active" : ""} onClick={() => setPayment(method)}>
                <CreditCard size={17} />
                {method}
              </button>
            ))}
          </div>
          <div className="totals">
            <span>Subtotal <strong>{formatPrice(cartSubtotal)}</strong></span>
            <span>Discount <strong>-{formatPrice(couponDiscount)}</strong></span>
            <span>Delivery <strong>{deliveryFee === 0 ? "Free" : formatPrice(deliveryFee)}</strong></span>
            <span className="grand-total">Total <strong>{formatPrice(cartTotal)}</strong></span>
          </div>
          <button className="primary-button full-width">Place secure order</button>
          <button className="secondary-button full-width">
            <MessageCircle size={18} />
            Order on WhatsApp
          </button>
        </aside>
      </section>
    </main>
  );
}

function AuthPage({ navigate }) {
  return (
    <main className="page-shell auth-shell">
      <section className="auth-panel">
        <div>
          <span className="eyebrow">Customer account</span>
          <h1>Login, wishlist, track orders.</h1>
          <p>Customer authentication is designed for saved addresses, recently viewed items, wishlist, coupons, and order history.</p>
        </div>
        <div className="auth-card">
          <label>Email or phone<input placeholder="you@example.com" /></label>
          <label>Password<input type="password" placeholder="Password" /></label>
          <button className="primary-button full-width" onClick={() => navigate("shop")}>Login</button>
          <button className="secondary-button full-width">Create account</button>
        </div>
      </section>
      <section className="admin-login">
        <LayoutDashboard size={24} />
        <div>
          <h2>Business owner access</h2>
          <p>Admin authentication protects product, order, inventory, coupon, delivery, payment, and analytics management.</p>
        </div>
        <button className="dark-button" onClick={() => navigate("admin")}>Open Admin Panel</button>
      </section>
    </main>
  );
}

function TrackingPage() {
  return (
    <main className="page-shell">
      <section className="page-hero compact">
        <span className="eyebrow">Order tracking</span>
        <h1>Track fragrance delivery across Bangladesh.</h1>
        <p>Customers can check payment status, delivery stage, estimated arrival, and support contact in one place.</p>
      </section>
      <section className="tracking-panel">
        <label>
          Order number
          <input defaultValue="#LE-1048" />
        </label>
        <button className="primary-button">Track order</button>
        <div className="timeline">
          {["Order placed", "Payment confirmed", "Packed securely", "Out for delivery"].map((item, index) => (
            <div className={index < 3 ? "complete" : ""} key={item}>
              <span />
              <strong>{item}</strong>
              <small>{index < 3 ? "Completed" : "Expected within 24 hours"}</small>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}

function AdminDashboard() {
  return (
    <main className="admin-shell">
      <aside className="admin-sidebar">
        <span className="brand-mark">LE</span>
        {["Dashboard", "Orders", "Inventory", "Products", "Coupons", "Reviews", "Analytics"].map((item) => (
          <button key={item}>{item}</button>
        ))}
      </aside>
      <section className="admin-content">
        <div className="admin-topbar">
          <div>
            <span className="eyebrow">Admin dashboard</span>
            <h1>LA ESPERANZA command center</h1>
          </div>
          <button className="icon-button"><Bell size={19} /></button>
        </div>
        <div className="metric-grid">
          <Metric icon={<BarChart3 />} label="Total sales" value="Tk 8.7L" trend="+18%" />
          <Metric icon={<CreditCard />} label="Daily revenue" value="Tk 34.8K" trend="+7%" />
          <Metric icon={<Package />} label="Orders" value="1,048" trend="92 pending" />
          <Metric icon={<Users />} label="Customers" value="6,420" trend="+214" />
        </div>
        <div className="admin-grid">
          <section className="admin-card wide">
            <div className="admin-card-head">
              <h2>Daily and monthly revenue</h2>
              <span>May 2026</span>
            </div>
            <div className="bar-chart">
              {[42, 56, 48, 72, 62, 86, 76, 94, 70, 88, 66, 98].map((height, index) => (
                <span key={index} style={{ height: `${height}%` }} />
              ))}
            </div>
          </section>
          <section className="admin-card">
            <h2>Order status</h2>
            <StatusLine label="Pending orders" value="92" />
            <StatusLine label="Completed orders" value="846" />
            <StatusLine label="Cancelled orders" value="31" />
            <StatusLine label="Payment pending" value="17" />
            <StatusLine label="Delivery active" value="126" />
          </section>
          <section className="admin-card wide">
            <div className="admin-card-head">
              <h2>Latest orders</h2>
              <button>Add order</button>
            </div>
            <div className="orders-table">
              {adminRows.map((row) => (
                <div key={row[0]}>
                  {row.map((cell) => (
                    <span key={cell}>{cell}</span>
                  ))}
                </div>
              ))}
            </div>
          </section>
          <section className="admin-card">
            <h2>Operations</h2>
            <button><Boxes size={17} /> Inventory alerts</button>
            <button><PackageCheck size={17} /> Product add/edit/delete</button>
            <button><TicketPercent size={17} /> Coupon management</button>
            <button><Star size={17} /> Customer reviews</button>
          </section>
          <section className="admin-card wide">
            <div className="admin-card-head">
              <h2>Best-selling products</h2>
              <span>Live analytics</span>
            </div>
            <div className="seller-list">
              {products.slice(0, 5).map((product, index) => (
                <div key={product.id}>
                  <strong>{index + 1}. {product.name}</strong>
                  <span>{product.reviews} orders</span>
                  <small>{product.longevity}</small>
                </div>
              ))}
            </div>
          </section>
        </div>
      </section>
    </main>
  );
}

function ProductCard({
  product,
  navigate,
  addToCart,
  toggleWishlist,
  wishlisted,
  setQuickView,
  compareActive,
  toggleCompare
}) {
  const buyNow = () => {
    addToCart(product);
    navigate("cart");
  };

  return (
    <article className="product-card" style={{ "--hue": product.hue }}>
      <div className="product-media">
        <button className="wishlist-button" aria-label="Wishlist" onClick={() => toggleWishlist(product.id)}>
          <Heart size={18} fill={wishlisted ? "#111111" : "none"} />
        </button>
        <img src={asset} alt={`${product.name} bottle`} />
        <button className="quick-view" onClick={() => setQuickView(product)}>
          <Eye size={16} />
          Quick View
        </button>
      </div>
      <div className="product-body">
        <div className="product-heading">
          <div>
            <strong>{product.name}</strong>
            <span>{product.inspiredBy}</span>
          </div>
          <small>{product.gender}</small>
        </div>
        <div className="product-meta">
          <span>{product.longevity}</span>
          <span>30ml</span>
          <span>50ml</span>
          <span>100ml</span>
        </div>
        <Rating value={product.rating} reviews={product.reviews} />
        <div className="product-bottom">
          <strong>{formatPrice(product.price)}</strong>
          {toggleCompare && (
            <button className={compareActive ? "compare active" : "compare"} onClick={() => toggleCompare(product.id)}>
              Compare
            </button>
          )}
        </div>
        <div className="product-actions">
          <button className="primary-button" onClick={() => addToCart(product)}>
            Add to Cart
          </button>
          <button className="dark-button" onClick={buyNow}>
            Buy Now
          </button>
        </div>
      </div>
    </article>
  );
}

function QuickViewModal({ product, close, addToCart, navigate, wishlist, toggleWishlist }) {
  const openDetail = () => {
    close();
    navigate("product", product);
  };

  return (
    <div className="modal-backdrop" onClick={close}>
      <section className="quick-modal" onClick={(event) => event.stopPropagation()}>
        <button className="icon-button modal-close" onClick={close}><X size={20} /></button>
        <div className="quick-modal-image" style={{ "--hue": product.hue }}>
          <img src={asset} alt={product.name} />
        </div>
        <div>
          <span className="product-tag">{product.tag}</span>
          <h2>{product.name}</h2>
          <p>{product.inspiredBy}</p>
          <Rating value={product.rating} reviews={product.reviews} />
          <div className="notes-grid">
            <NoteBlock title="Top" text={product.notes.top} />
            <NoteBlock title="Middle" text={product.notes.middle} />
            <NoteBlock title="Base" text={product.notes.base} />
          </div>
          <div className="detail-actions">
            <button className="primary-button" onClick={() => addToCart(product)}>Add to Cart</button>
            <button className="dark-button" onClick={openDetail}>View Detail</button>
            <button className="icon-button" onClick={() => toggleWishlist(product.id)}>
              <Heart size={18} fill={wishlist.includes(product.id) ? "#111111" : "none"} />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
}

function SectionHeader({ kicker, title, action }) {
  return (
    <div className="section-header">
      <div>
        <span className="eyebrow">{kicker}</span>
        <h2>{title}</h2>
      </div>
      {action}
    </div>
  );
}

function BenefitCard({ icon, title, text }) {
  return (
    <article className="benefit-card">
      <div className="benefit-icon">{icon}</div>
      <h3>{title}</h3>
      <p>{text}</p>
    </article>
  );
}

function FilterGroup({ title, options }) {
  return (
    <div className="filter-group">
      <button>
        {title}
        <ChevronDown size={16} />
      </button>
      {options.map((option) => (
        <label key={option}>
          <input type="checkbox" />
          {option}
        </label>
      ))}
    </div>
  );
}

function Rating({ value, reviews }) {
  return (
    <div className="rating" aria-label={`${value} star rating`}>
      {[0, 1, 2, 3, 4].map((star) => (
        <Star key={star} size={15} fill={star < Math.round(value) ? "#C9A96A" : "none"} />
      ))}
      <span>{value}</span>
      {reviews && <small>({reviews})</small>}
    </div>
  );
}

function NoteBlock({ title, text }) {
  return (
    <div className="note-block">
      <span>{title}</span>
      <p>{text}</p>
    </div>
  );
}

function FAQSection() {
  const faqs = [
    ["Do you deliver outside Dhaka?", "Yes. LA ESPERANZA supports delivery inside Bangladesh only, including major districts."],
    ["Which payments are supported?", "Cash on Delivery, bKash, Nagad, and Rocket are included in the checkout prototype."],
    ["Are these original designer perfumes?", "No. These are affordable inspired perfumes with LA ESPERANZA's own packaging and customer experience."],
    ["What sizes are available?", "Most scents support 30ml, 50ml, and 100ml options."]
  ];

  return (
    <section className="faq-section">
      <SectionHeader kicker="FAQ" title="Clear answers before checkout" />
      <div className="faq-list">
        {faqs.map(([question, answer]) => (
          <details key={question}>
            <summary>{question}</summary>
            <p>{answer}</p>
          </details>
        ))}
      </div>
    </section>
  );
}

function WhatsAppSection() {
  return (
    <section className="whatsapp-section">
      <div>
        <span className="eyebrow">Newsletter and WhatsApp</span>
        <h2>Get new launches, coupons, and quick ordering support.</h2>
      </div>
      <form className="newsletter-form">
        <input placeholder="Email or phone number" />
        <button className="primary-button">Subscribe</button>
      </form>
      <a className="secondary-button" href="https://wa.me/8801700000000" target="_blank" rel="noreferrer">
        <MessageCircle size={18} />
        WhatsApp order
      </a>
    </section>
  );
}

function Metric({ icon, label, value, trend }) {
  return (
    <article className="metric-card">
      <div>{icon}</div>
      <span>{label}</span>
      <strong>{value}</strong>
      <small>{trend}</small>
    </article>
  );
}

function StatusLine({ label, value }) {
  return (
    <div className="status-line">
      <span>{label}</span>
      <strong>{value}</strong>
    </div>
  );
}

function Footer({ navigate }) {
  return (
    <footer className="footer">
      <div>
        <button className="brand-lockup footer-brand" onClick={() => navigate("home")}>
          <span className="brand-mark">LE</span>
          <span>
            <strong>LA ESPERANZA</strong>
            <small>Luxury in Every Drop</small>
          </span>
        </button>
        <p>Affordable inspired perfumes for men and women in Bangladesh.</p>
        <div className="socials">
          <Instagram size={18} />
          <Facebook size={18} />
          <MessageCircle size={18} />
        </div>
      </div>
      <div>
        <h3>Quick links</h3>
        <button onClick={() => navigate("shop")}>Shop</button>
        <button onClick={() => navigate("product", products[2])}>Best seller</button>
        <button onClick={() => navigate("track")}>Order tracking</button>
        <button onClick={() => navigate("admin")}>Admin</button>
      </div>
      <div>
        <h3>Contact</h3>
        <span><Phone size={16} /> +880 1700 000000</span>
        <span><Mail size={16} /> hello@laesperanza.bd</span>
        <span><MapPin size={16} /> Dhaka, Bangladesh</span>
      </div>
      <div>
        <h3>Payments and delivery</h3>
        <span>Cash on Delivery</span>
        <span>bKash, Nagad, Rocket</span>
        <span>Delivery inside Bangladesh only</span>
      </div>
    </footer>
  );
}

export default App;
