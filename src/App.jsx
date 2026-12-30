import React, { useEffect, useMemo, useState } from 'react';

const ADMIN_PASSCODE = 'moon123';

const STORAGE_KEYS = {
  PRODUCTS: 'lush_luxe_products_v1',
  ORDERS: 'lush_luxe_orders_v1',
  PROMO: 'lush_luxe_promo_v1',
};

const INITIAL_PRODUCTS = [
  {
    id: 1,
    name: 'COSRX Advanced Snail 96 Mucin Essence',
    brand: 'COSRX',
    category: 'K-Beauty',
    concern: 'Hydration',
    badge: 'BOGO',
    price: 1850,
    oldPrice: 2200,
    stock: 24,
    image: '/images/cosrx.jpeg',
    description: 'Hydrating and repairing essence for glowing, plump skin.',
  },
  {
    id: 2,
    name: 'The Ordinary Niacinamide 10% + Zinc 1%',
    brand: 'The Ordinary',
    category: 'Skin',
    concern: 'Acne & Pores',
    badge: 'Offers',
    price: 1250,
    oldPrice: 1500,
    stock: 30,
    image: '/images/ordinary.jpeg',
    description: 'High-strength vitamin and mineral blemish formula for oil control.',
  },
  {
    id: 3,
    name: 'Maybelline SuperStay Matte Ink',
    brand: 'Maybelline',
    category: 'Makeup',
    concern: 'Longwear Lips',
    badge: 'Combo',
    price: 950,
    oldPrice: 1150,
    stock: 18,
    image: '/images/maybelline.jpeg',
    description: 'Long-lasting liquid matte lip color with smooth pigment.',
  },
  {
    id: 4,
    name: 'Beauty of Joseon Relief Sun SPF50+',
    brand: 'Beauty of Joseon',
    category: 'K-Beauty',
    concern: 'Sun Protection',
    badge: 'Offers',
    price: 1450,
    oldPrice: 1750,
    stock: 22,
    image: '/images/boj.jpeg',
    description: 'Lightweight rice and probiotics sunscreen with zero white cast.',
  },
  {
    id: 5,
    name: "L'Oreal Elseve Extraordinary Oil",
    brand: "L'Oreal",
    category: 'Hair',
    concern: 'Frizz Control',
    badge: 'Offers',
    price: 1150,
    oldPrice: 1400,
    stock: 15,
    image: '/images/loreal.jpeg',
    description: 'Rich nourishment serum for silky, shiny, manageable hair.',
  },
  {
    id: 6,
    name: 'CeraVe Foaming Facial Cleanser',
    brand: 'CeraVe',
    category: 'Skin',
    concern: 'Barrier Care',
    badge: 'BOGO',
    price: 1950,
    oldPrice: 2300,
    stock: 19,
    image: '/images/cerave.jpeg',
    description: 'Gentle foaming cleanser with ceramides and niacinamide.',
  },
  {
    id: 7,
    name: 'MAC Retro Matte Lipstick',
    brand: 'MAC',
    category: 'Makeup',
    concern: 'Luxury Lips',
    badge: 'Combo',
    price: 2650,
    oldPrice: 3100,
    stock: 12,
    image: '/images/mac.jpeg',
    description: 'Iconic matte lipstick with intense color payoff.',
  },
  {
    id: 8,
    name: 'SOME BY MI 30 Days Miracle Toner',
    brand: 'SOME BY MI',
    category: 'Skin',
    concern: 'Exfoliation',
    badge: 'Offers',
    price: 1650,
    oldPrice: 1990,
    stock: 16,
    image: '/images/somebymi.jpeg',
    description: 'AHA BHA PHA tea tree toner for clearer-looking skin.',
  },
];

const CATEGORIES = [
  'All',
  'Makeup',
  'Skin',
  'Hair',
  'K-Beauty',
  'Mom & Baby',
  'Fragrance',
  'Undergarments',
  'Tools & Accessories',
];

const HERO_SLIDES = [
  {
    title: 'Eid Glow & Glam Sale',
    subtitle: 'Up to 40% Off on authentic K-Beauty & Luxury Skincare',
    cta: 'Shop Now',
  },
  {
    title: 'Barrier Repair & Daily SPF',
    subtitle: 'Dermatologist-loved cleansers, serums, and sunscreens',
    cta: 'Explore Skin',
  },
];

const readStorage = (key, fallback) => {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
};

export default function App() {
  const [products, setProducts] = useState(() =>
    readStorage(STORAGE_KEYS.PRODUCTS, INITIAL_PRODUCTS)
  );
  const [orders, setOrders] = useState(() => readStorage(STORAGE_KEYS.ORDERS, []));
  const [promoCode, setPromoCode] = useState(() =>
    readStorage(STORAGE_KEYS.PROMO, 'LUXE10')
  );

  const [view, setView] = useState('home');
  const [historyStack, setHistoryStack] = useState([]);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [slideIndex, setSlideIndex] = useState(0);

  const [cart, setCart] = useState([]);
  const [wishlist, setWishlist] = useState([]);
  const [appliedCoupon, setAppliedCoupon] = useState('');
  const [couponInput, setCouponInput] = useState('');
  const [toast, setToast] = useState('');

  // Admin panel state
  const [adminUnlocked, setAdminUnlocked] = useState(false);
  const [adminPassInput, setAdminPassInput] = useState('');
  const [adminTab, setAdminTab] = useState('products');
  const [editingId, setEditingId] = useState(null);
  const [productForm, setProductForm] = useState({
    name: '',
    brand: '',
    category: 'Skin',
    badge: 'New',
    price: '',
    oldPrice: '',
    stock: '15',
    image: '/images/cosrx.jpeg',
    description: '',
  });

  // Checkout state
  const [customer, setCustomer] = useState({
    name: '',
    phone: '',
    address: '',
    payment: 'Cash on Delivery',
  });
  const [lastOrder, setLastOrder] = useState(null);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.PRODUCTS, JSON.stringify(products));
    } catch {
      // ignore storage errors
    }
  }, [products]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.ORDERS, JSON.stringify(orders));
    } catch {
      // ignore storage errors
    }
  }, [orders]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.PROMO, JSON.stringify(promoCode));
    } catch {
      // ignore storage errors
    }
  }, [promoCode]);

  const showToast = (msg) => {
    setToast(msg);
    window.clearTimeout(showToast._timer);
    showToast._timer = window.setTimeout(() => setToast(''), 2400);
  };

  const navigate = (nextView, options = {}) => {
    const { product = null, category = null, pushBrowser = true } = options;

    setHistoryStack((prev) => [
      ...prev,
      { view, product: selectedProduct, category: selectedCategory },
    ]);

    if (product) setSelectedProduct(product);
    if (category) setSelectedCategory(category);
    setView(nextView);

    if (pushBrowser) {
      window.history.pushState({ view: nextView }, '', '');
    }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const goBack = () => {
    setHistoryStack((prev) => {
      if (prev.length === 0) {
        setView('home');
        return [];
      }
      const last = prev[prev.length - 1];
      setView(last.view);
      setSelectedProduct(last.product || null);
      if (last.category) setSelectedCategory(last.category);
      return prev.slice(0, -1);
    });
  };

  useEffect(() => {
    const onPopState = () => {
      goBack();
    };
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  });

  const resetToHome = () => {
    setHistoryStack([]);
    setSelectedCategory('All');
    setSearchQuery('');
    setView('home');
  };

  const addToCart = (product) => {
    setCart((prev) => {
      const found = prev.find((item) => item.id === product.id);
      if (found) {
        return prev.map((item) =>
          item.id === product.id ? { ...item, qty: item.qty + 1 } : item
        );
      }
      return [...prev, { ...product, qty: 1 }];
    });
    showToast(`Added "${product.name}" to cart`);
  };

  const updateQty = (id, delta) => {
    setCart((prev) =>
      prev
        .map((item) => (item.id === id ? { ...item, qty: item.qty + delta } : item))
        .filter((item) => item.qty > 0)
    );
  };

  const toggleWishlist = (id) => {
    setWishlist((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const filteredProducts = useMemo(() => {
    return products.filter((p) => {
      const matchesCat =
        selectedCategory === 'All' ||
        p.category.toLowerCase() === selectedCategory.toLowerCase();
      const q = searchQuery.trim().toLowerCase();
      const matchesQuery =
        !q ||
        p.name.toLowerCase().includes(q) ||
        p.brand.toLowerCase().includes(q) ||
        p.category.toLowerCase().includes(q);
      return matchesCat && matchesQuery;
    });
  }, [products, selectedCategory, searchQuery]);

  const cartCount = cart.reduce((sum, i) => sum + i.qty, 0);
  const subtotal = cart.reduce((sum, i) => sum + i.price * i.qty, 0);
  const discount =
    appliedCoupon && appliedCoupon.toUpperCase() === promoCode.toUpperCase()
      ? Math.round(subtotal * 0.1)
      : 0;
  const deliveryFee = subtotal > 0 ? 120 : 0;
  const total = Math.max(0, subtotal - discount + deliveryFee);

  const handleCheckoutSubmit = (e) => {
    e.preventDefault();
    if (!customer.name.trim() || !customer.phone.trim() || !customer.address.trim()) {
      showToast('Please fill in name, phone, and address');
      return;
    }
    const order = {
      id: `LL-${Date.now().toString().slice(-6)}`,
      date: new Date().toLocaleString(),
      customer,
      items: cart,
      total,
      status: 'Pending',
    };
    setOrders((prev) => [order, ...prev]);
    setLastOrder(order);
    setCart([]);
    setAppliedCoupon('');
    navigate('success');
  };

  const resetProductForm = () => {
    setEditingId(null);
    setProductForm({
      name: '',
      brand: '',
      category: 'Skin',
      badge: 'New',
      price: '',
      oldPrice: '',
      stock: '15',
      image: '/images/cosrx.jpeg',
      description: '',
    });
  };

  const startEditProduct = (product) => {
    setEditingId(product.id);
    setProductForm({
      name: product.name,
      brand: product.brand,
      category: product.category,
      badge: product.badge || 'Offer',
      price: String(product.price),
      oldPrice: product.oldPrice ? String(product.oldPrice) : '',
      stock: String(product.stock ?? 10),
      image: product.image,
      description: product.description || '',
    });
  };

  const handleSaveProduct = (e) => {
    e.preventDefault();
    const priceNum = Number(productForm.price);
    if (!productForm.name.trim() || !priceNum) {
      showToast('Enter product name and valid price');
      return;
    }

    const oldPriceNum = productForm.oldPrice
      ? Number(productForm.oldPrice)
      : Math.round(priceNum * 1.15);

    if (editingId !== null) {
      setProducts((prev) =>
        prev.map((p) =>
          p.id === editingId
            ? {
                ...p,
                name: productForm.name.trim(),
                brand: productForm.brand.trim() || 'Lush & Luxe',
                category: productForm.category,
                badge: productForm.badge || 'Offer',
                price: priceNum,
                oldPrice: oldPriceNum,
                stock: Number(productForm.stock) || 0,
                image: productForm.image.trim() || '/images/cosrx.jpeg',
                description:
                  productForm.description.trim() || 'Authentic beauty essential.',
              }
            : p
        )
      );
      showToast('Product updated');
    } else {
      const created = {
        id: Date.now(),
        name: productForm.name.trim(),
        brand: productForm.brand.trim() || 'Lush & Luxe',
        category: productForm.category,
        concern: 'Featured',
        badge: productForm.badge || 'New',
        price: priceNum,
        oldPrice: oldPriceNum,
        stock: Number(productForm.stock) || 10,
        image: productForm.image.trim() || '/images/cosrx.jpeg',
        description:
          productForm.description.trim() || 'Authentic beauty essential.',
      };
      setProducts((prev) => [created, ...prev]);
      showToast('New product added');
    }
    resetProductForm();
  };

  const activeSlide = HERO_SLIDES[slideIndex];

  return (
    <div className="min-h-screen bg-pink-50/40 text-gray-900">
      {/* Top Promo & Admin Bar */}
      <div className="bg-gradient-to-r from-pink-700 to-rose-600 px-4 py-2 text-xs text-white">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-2">
          <p>
            Use code <strong>{promoCode}</strong> for 10% off your first order!
          </p>
          <div className="flex items-center gap-4">
            <span>Hotline: +8801XXXXXXXXX</span>
            <button
              type="button"
              onClick={() => navigate('admin')}
              className="rounded bg-white/15 px-2.5 py-1 font-medium hover:bg-white/25"
            >
              Admin Panel
            </button>
          </div>
        </div>
      </div>

      {/* Header */}
      <header className="sticky top-0 z-20 border-b bg-white/95 backdrop-blur">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-4 py-3.5">
          <div className="flex items-center gap-3">
            {view !== 'home' && (
              <button
                type="button"
                onClick={goBack}
                className="rounded-lg border px-3 py-1.5 text-sm font-medium hover:bg-gray-100"
              >
                ← Back
              </button>
            )}
            <button type="button" onClick={resetToHome} className="text-left">
              <div className="text-lg font-bold text-pink-600">Lush &amp; Luxe by Moon</div>
              <div className="text-[11px] text-gray-500">Chattogram • Authentic Beauty</div>
            </button>
          </div>

          <div className="order-3 w-full md:order-2 md:w-96">
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
                if (view !== 'shop' && view !== 'home') setView('shop');
              }}
              placeholder="Search makeup, skincare, brands..."
              className="w-full rounded-full border border-pink-200 bg-pink-50/50 px-4 py-2 text-sm outline-none focus:border-pink-500"
            />
          </div>

          <div className="order-2 flex items-center gap-2 md:order-3">
            <button
              type="button"
              onClick={() => navigate('shop', { category: 'All' })}
              className="rounded-lg px-3 py-2 text-sm font-medium hover:bg-pink-50"
            >
              Shop All
            </button>
            <button
              type="button"
              onClick={() => navigate('wishlist')}
              className="rounded-lg border px-3 py-2 text-sm font-medium hover:bg-pink-50"
            >
              ♡ {wishlist.length}
            </button>
            <button
              type="button"
              onClick={() => navigate('cart')}
              className="rounded-lg bg-pink-600 px-4 py-2 text-sm font-medium text-white hover:bg-pink-700"
            >
              Cart ({cartCount})
            </button>
          </div>
        </div>
      </header>

      {toast && (
        <div className="fixed bottom-5 right-5 z-50 rounded-xl bg-gray-900 px-4 py-2.5 text-sm text-white shadow-lg">
          {toast}
        </div>
      )}

      <main className="mx-auto max-w-6xl px-4 py-6">
        {/* HOME VIEW */}
        {view === 'home' && (
          <>
            <section className="relative overflow-hidden rounded-2xl bg-gradient-to-r from-pink-600 via-rose-500 to-pink-500 p-8 text-white shadow-sm md:p-12">
              <div className="max-w-xl">
                <h1 className="text-3xl font-bold md:text-4xl">{activeSlide.title}</h1>
                <p className="mt-2 text-sm text-pink-100 md:text-base">
                  {activeSlide.subtitle}
                </p>
                <div className="mt-6 flex items-center gap-3">
                  <button
                    type="button"
                    onClick={() => navigate('shop', { category: 'All' })}
                    className="rounded-full bg-white px-6 py-2.5 text-sm font-semibold text-pink-600 hover:bg-pink-50"
                  >
                    {activeSlide.cta}
                  </button>
                  <button
                    type="button"
                    onClick={() => setSlideIndex((i) => (i + 1) % HERO_SLIDES.length)}
                    className="rounded-full border border-white/60 px-4 py-2 text-sm hover:bg-white/10"
                  >
                    Next Slide →
                  </button>
                </div>
              </div>
            </section>

            <section className="mt-8">
              <h2 className="mb-3 text-lg font-bold">Shop by Category</h2>
              <div className="flex gap-2.5 overflow-x-auto pb-2">
                {CATEGORIES.filter((c) => c !== 'All').map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => navigate('shop', { category: cat })}
                    className="shrink-0 rounded-xl border border-pink-200 bg-white px-4 py-2.5 text-sm font-medium text-pink-700 hover:bg-pink-50"
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </section>

            <section className="mt-8">
              <div className="mb-4 flex items-center justify-between">
                <h2 className="text-xl font-bold">Deals You Cannot Miss</h2>
                <button
                  type="button"
                  onClick={() => navigate('shop', { category: 'All' })}
                  className="text-sm font-semibold text-pink-600 hover:underline"
                >
                  View All →
                </button>
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
                {products.map((product) => (
                  <div
                    key={product.id}
                    className="group relative flex flex-col justify-between rounded-2xl border bg-white p-4 shadow-sm transition hover:shadow-md"
                  >
                    <div>
                      <div className="mb-3 flex items-center justify-between">
                        <span className="rounded-full bg-pink-100 px-2.5 py-0.5 text-[11px] font-semibold text-pink-700">
                          {product.badge || 'Offer'}
                        </span>
                        <button
                          type="button"
                          onClick={() => toggleWishlist(product.id)}
                          className="text-lg text-pink-600"
                          aria-label="Wishlist"
                        >
                          {wishlist.includes(product.id) ? '♥' : '♡'}
                        </button>
                      </div>

                      <div
                        onClick={() => navigate('product', { product })}
                        className="cursor-pointer"
                      >
                        <img
                          src={product.image}
                          alt={product.name}
                          className="mb-3 h-40 w-full rounded-xl bg-pink-50 object-cover"
                        />
                        <p className="text-xs font-medium text-pink-600">{product.brand}</p>
                        <h3 className="mt-0.5 line-clamp-2 font-semibold">{product.name}</h3>
                      </div>
                    </div>

                    <div className="mt-4 flex items-center justify-between">
                      <div>
                        <span className="font-bold text-gray-900">৳{product.price}</span>
                        {product.oldPrice && (
                          <span className="ml-2 text-xs text-gray-400 line-through">
                            ৳{product.oldPrice}
                          </span>
                        )}
                      </div>
                      <button
                        type="button"
                        onClick={() => addToCart(product)}
                        className="rounded-lg bg-pink-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-pink-700"
                      >
                        Add
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </section>
          </>
        )}

        {/* SHOP VIEW */}
        {view === 'shop' && (
          <div>
            <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
              <h1 className="text-2xl font-bold">
                {selectedCategory === 'All' ? 'All Products' : selectedCategory}
              </h1>
              <div className="flex flex-wrap gap-2">
                {CATEGORIES.map((cat) => (
                  <button
                    key={cat}
                    type="button"
                    onClick={() => setSelectedCategory(cat)}
                    className={`rounded-full px-3.5 py-1.5 text-xs font-semibold ${
                      selectedCategory === cat
                        ? 'bg-pink-600 text-white'
                        : 'border bg-white text-gray-700 hover:bg-pink-50'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            {filteredProducts.length === 0 ? (
              <div className="rounded-2xl border bg-white p-10 text-center text-gray-500">
                No products matched your search.
              </div>
            ) : (
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-4">
                {filteredProducts.map((product) => (
                  <div
                    key={product.id}
                    className="flex flex-col justify-between rounded-2xl border bg-white p-4 shadow-sm"
                  >
                    <div
                      onClick={() => navigate('product', { product })}
                      className="cursor-pointer"
                    >
                      <img
                        src={product.image}
                        alt={product.name}
                        className="mb-3 h-40 w-full rounded-xl bg-pink-50 object-cover"
                      />
                      <p className="text-xs font-medium text-pink-600">{product.brand}</p>
                      <h3 className="mt-0.5 line-clamp-2 font-semibold">{product.name}</h3>
                    </div>
                    <div className="mt-4 flex items-center justify-between">
                      <span className="font-bold">৳{product.price}</span>
                      <button
                        type="button"
                        onClick={() => addToCart(product)}
                        className="rounded-lg bg-pink-600 px-3 py-1.5 text-xs font-semibold text-white hover:bg-pink-700"
                      >
                        Add to Cart
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* PRODUCT DETAIL VIEW */}
        {view === 'product' && selectedProduct && (
          <div className="grid grid-cols-1 gap-8 rounded-2xl border bg-white p-6 md:grid-cols-2">
            <img
              src={selectedProduct.image}
              alt={selectedProduct.name}
              className="h-80 w-full rounded-xl bg-pink-50 object-cover md:h-96"
            />
            <div className="flex flex-col justify-center">
              <span className="text-xs font-semibold uppercase tracking-wide text-pink-600">
                {selectedProduct.brand} • {selectedProduct.category}
              </span>
              <h1 className="mt-1 text-2xl font-bold">{selectedProduct.name}</h1>
              <div className="mt-3 flex items-baseline gap-3">
                <span className="text-2xl font-bold text-gray-900">
                  ৳{selectedProduct.price}
                </span>
                {selectedProduct.oldPrice && (
                  <span className="text-sm text-gray-400 line-through">
                    ৳{selectedProduct.oldPrice}
                  </span>
                )}
              </div>
              <p className="mt-4 text-gray-600">{selectedProduct.description}</p>

              <div className="mt-6 flex flex-wrap gap-3">
                <button
                  type="button"
                  onClick={() => addToCart(selectedProduct)}
                  className="rounded-xl bg-pink-600 px-6 py-2.5 text-sm font-semibold text-white hover:bg-pink-700"
                >
                  Add to Cart
                </button>
                <button
                  type="button"
                  onClick={() => {
                    addToCart(selectedProduct);
                    navigate('checkout');
                  }}
                  className="rounded-xl bg-gray-900 px-6 py-2.5 text-sm font-semibold text-white hover:bg-gray-800"
                >
                  Buy Now
                </button>
                <button
                  type="button"
                  onClick={goBack}
                  className="rounded-xl border px-5 py-2.5 text-sm font-medium hover:bg-gray-100"
                >
                  Back to Shop
                </button>
              </div>
            </div>
          </div>
        )}

        {/* WISHLIST VIEW */}
        {view === 'wishlist' && (
          <div className="rounded-2xl border bg-white p-6">
            <h1 className="text-xl font-bold">Wishlist ({wishlist.length})</h1>
            {wishlist.length === 0 ? (
              <p className="mt-4 text-gray-500">Your wishlist is empty.</p>
            ) : (
              <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {products
                  .filter((p) => wishlist.includes(p.id))
                  .map((product) => (
                    <div key={product.id} className="rounded-xl border p-3">
                      <img
                        src={product.image}
                        alt={product.name}
                        className="mb-2 h-36 w-full rounded-lg object-cover"
                      />
                      <h3 className="text-sm font-semibold">{product.name}</h3>
                      <p className="mt-1 text-sm font-bold">৳{product.price}</p>
                      <button
                        type="button"
                        onClick={() => addToCart(product)}
                        className="mt-2 w-full rounded-lg bg-pink-600 py-1.5 text-xs font-semibold text-white"
                      >
                        Add to Cart
                      </button>
                    </div>
                  ))}
              </div>
            )}
          </div>
        )}

        {/* CART VIEW */}
        {view === 'cart' && (
          <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
            <div className="rounded-2xl border bg-white p-6 lg:col-span-2">
              <h1 className="text-xl font-bold">Shopping Cart</h1>
              {cart.length === 0 ? (
                <p className="mt-4 text-gray-500">Your cart is currently empty.</p>
              ) : (
                <div className="mt-4 divide-y">
                  {cart.map((item) => (
                    <div
                      key={item.id}
                      className="flex flex-wrap items-center justify-between gap-4 py-4"
                    >
                      <div className="flex items-center gap-3">
                        <img
                          src={item.image}
                          alt={item.name}
                          className="h-16 w-16 rounded-lg object-cover"
                        />
                        <div>
                          <h3 className="font-semibold">{item.name}</h3>
                          <p className="text-sm text-gray-500">৳{item.price}</p>
                        </div>
                      </div>
                      <div className="flex items-center gap-2">
                        <button
                          type="button"
                          onClick={() => updateQty(item.id, -1)}
                          className="h-8 w-8 rounded border font-bold"
                        >
                          -
                        </button>
                        <span className="w-6 text-center text-sm font-semibold">
                          {item.qty}
                        </span>
                        <button
                          type="button"
                          onClick={() => updateQty(item.id, 1)}
                          className="h-8 w-8 rounded border font-bold"
                        >
                          +
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="h-fit rounded-2xl border bg-white p-6">
              <h2 className="text-lg font-bold">Order Summary</h2>
              <div className="mt-4 space-y-2 text-sm">
                <div className="flex justify-between">
                  <span>Subtotal</span>
                  <span>৳{subtotal}</span>
                </div>
                <div className="flex justify-between text-emerald-600">
                  <span>Discount</span>
                  <span>-৳{discount}</span>
                </div>
                <div className="flex justify-between">
                  <span>Delivery</span>
                  <span>৳{deliveryFee}</span>
                </div>
                <div className="flex justify-between border-t pt-2 text-base font-bold">
                  <span>Total</span>
                  <span>৳{total}</span>
                </div>
              </div>

              <div className="mt-4 flex gap-2">
                <input
                  value={couponInput}
                  onChange={(e) => setCouponInput(e.target.value)}
                  placeholder={`Promo (${promoCode})`}
                  className="w-full rounded-lg border px-3 py-2 text-sm"
                />
                <button
                  type="button"
                  onClick={() => {
                    setAppliedCoupon(couponInput.trim());
                    showToast('Promo code applied');
                  }}
                  className="rounded-lg border px-3 py-2 text-sm font-semibold"
                >
                  Apply
                </button>
              </div>

              <button
                type="button"
                disabled={cart.length === 0}
                onClick={() => navigate('checkout')}
                className="mt-4 w-full rounded-xl bg-pink-600 py-2.5 text-sm font-semibold text-white disabled:opacity-50"
              >
                Proceed to Checkout
              </button>
            </div>
          </div>
        )}

        {/* CHECKOUT VIEW */}
        {view === 'checkout' && (
          <form
            onSubmit={handleCheckoutSubmit}
            className="mx-auto max-w-xl space-y-4 rounded-2xl border bg-white p-6"
          >
            <h1 className="text-xl font-bold">Checkout</h1>
            <input
              required
              value={customer.name}
              onChange={(e) => setCustomer({ ...customer, name: e.target.value })}
              placeholder="Full Name"
              className="w-full rounded-lg border px-3.5 py-2.5 text-sm"
            />
            <input
              required
              value={customer.phone}
              onChange={(e) => setCustomer({ ...customer, phone: e.target.value })}
              placeholder="Phone Number (01XXXXXXXXX)"
              className="w-full rounded-lg border px-3.5 py-2.5 text-sm"
            />
            <textarea
              required
              rows={3}
              value={customer.address}
              onChange={(e) => setCustomer({ ...customer, address: e.target.value })}
              placeholder="Delivery Address"
              className="w-full rounded-lg border px-3.5 py-2.5 text-sm"
            />
            <select
              value={customer.payment}
              onChange={(e) => setCustomer({ ...customer, payment: e.target.value })}
              className="w-full rounded-lg border px-3.5 py-2.5 text-sm"
            >
              <option>Cash on Delivery</option>
              <option>bKash</option>
              <option>Nagad</option>
            </select>
            <div className="flex items-center justify-between pt-2 text-base font-bold">
              <span>Payable Total</span>
              <span>৳{total}</span>
            </div>
            <button
              type="submit"
              className="w-full rounded-xl bg-pink-600 py-3 text-sm font-semibold text-white hover:bg-pink-700"
            >
              Place Order
            </button>
          </form>
        )}

        {/* SUCCESS VIEW */}
        {view === 'success' && lastOrder && (
          <div className="mx-auto max-w-lg rounded-2xl border bg-white p-8 text-center">
            <h1 className="text-2xl font-bold text-emerald-600">Order Confirmed!</h1>
            <p className="mt-2 text-sm text-gray-600">
              Order ID: <strong>{lastOrder.id}</strong> • Total: <strong>৳{lastOrder.total}</strong>
            </p>
            <button
              type="button"
              onClick={resetToHome}
              className="mt-6 rounded-xl bg-pink-600 px-6 py-2.5 text-sm font-semibold text-white"
            >
              Continue Shopping
            </button>
          </div>
        )}

        {/* ADMIN PANEL VIEW */}
        {view === 'admin' && (
          <div className="rounded-2xl border bg-white p-6">
            {!adminUnlocked ? (
              <div className="mx-auto max-w-sm space-y-3 py-6">
                <h1 className="text-xl font-bold">Admin Login</h1>
                <input
                  type="password"
                  value={adminPassInput}
                  onChange={(e) => setAdminPassInput(e.target.value)}
                  placeholder="Enter admin passcode (moon123)"
                  className="w-full rounded-lg border px-3.5 py-2 text-sm"
                />
                <button
                  type="button"
                  onClick={() => {
                    if (adminPassInput === ADMIN_PASSCODE) {
                      setAdminUnlocked(true);
                    } else {
                      showToast('Wrong passcode');
                    }
                  }}
                  className="w-full rounded-lg bg-pink-600 py-2 text-sm font-semibold text-white"
                >
                  Unlock Panel
                </button>
              </div>
            ) : (
              <div>
                <div className="flex flex-wrap items-center justify-between gap-3 border-b pb-4">
                  <h1 className="text-xl font-bold">Admin Panel</h1>
                  <div className="flex gap-2">
                    {['products', 'orders', 'settings'].map((tab) => (
                      <button
                        key={tab}
                        type="button"
                        onClick={() => setAdminTab(tab)}
                        className={`rounded-lg px-3.5 py-1.5 text-sm font-medium capitalize ${
                          adminTab === tab
                            ? 'bg-pink-600 text-white'
                            : 'border hover:bg-gray-50'
                        }`}
                      >
                        {tab}
                      </button>
                    ))}
                  </div>
                </div>

                {adminTab === 'products' && (
                  <div className="mt-5 space-y-6">
                    <form
                      onSubmit={handleSaveProduct}
                      className="grid grid-cols-1 gap-3 rounded-xl bg-pink-50/60 p-4 sm:grid-cols-3"
                    >
                      <input
                        value={productForm.name}
                        onChange={(e) =>
                          setProductForm({ ...productForm, name: e.target.value })
                        }
                        placeholder="Product Name"
                        className="rounded-lg border bg-white px-3 py-2 text-sm"
                      />
                      <input
                        value={productForm.brand}
                        onChange={(e) =>
                          setProductForm({ ...productForm, brand: e.target.value })
                        }
                        placeholder="Brand"
                        className="rounded-lg border bg-white px-3 py-2 text-sm"
                      />
                      <select
                        value={productForm.category}
                        onChange={(e) =>
                          setProductForm({ ...productForm, category: e.target.value })
                        }
                        className="rounded-lg border bg-white px-3 py-2 text-sm"
                      >
                        {CATEGORIES.filter((c) => c !== 'All').map((c) => (
                          <option key={c}>{c}</option>
                        ))}
                      </select>
                      <input
                        type="number"
                        value={productForm.price}
                        onChange={(e) =>
                          setProductForm({ ...productForm, price: e.target.value })
                        }
                        placeholder="Price (৳)"
                        className="rounded-lg border bg-white px-3 py-2 text-sm"
                      />
                      <input
                        type="number"
                        value={productForm.oldPrice}
                        onChange={(e) =>
                          setProductForm({ ...productForm, oldPrice: e.target.value })
                        }
                        placeholder="Old Price (optional)"
                        className="rounded-lg border bg-white px-3 py-2 text-sm"
                      />
                      <input
                        value={productForm.image}
                        onChange={(e) =>
                          setProductForm({ ...productForm, image: e.target.value })
                        }
                        placeholder="/images/cosrx.jpeg"
                        className="rounded-lg border bg-white px-3 py-2 text-sm"
                      />
                      <input
                        value={productForm.description}
                        onChange={(e) =>
                          setProductForm({ ...productForm, description: e.target.value })
                        }
                        placeholder="Short description"
                        className="rounded-lg border bg-white px-3 py-2 text-sm sm:col-span-2"
                      />
                      <div className="flex gap-2">
                        <button
                          type="submit"
                          className="flex-1 rounded-lg bg-pink-600 px-4 py-2 text-sm font-semibold text-white"
                        >
                          {editingId !== null ? 'Update Product' : '+ Add Product'}
                        </button>
                        {editingId !== null && (
                          <button
                            type="button"
                            onClick={resetProductForm}
                            className="rounded-lg border bg-white px-3 py-2 text-sm"
                          >
                            Cancel
                          </button>
                        )}
                      </div>
                    </form>

                    <div className="divide-y">
                      {products.map((p) => (
                        <div
                          key={p.id}
                          className="flex flex-wrap items-center justify-between gap-3 py-2.5 text-sm"
                        >
                          <div className="flex items-center gap-3">
                            <img
                              src={p.image}
                              alt={p.name}
                              className="h-10 w-10 rounded object-cover"
                            />
                            <span>
                              <strong>{p.name}</strong> — ৳{p.price}
                            </span>
                          </div>
                          <div className="flex items-center gap-3">
                            <button
                              type="button"
                              onClick={() => startEditProduct(p)}
                              className="text-xs font-semibold text-pink-600 hover:underline"
                            >
                              Edit
                            </button>
                            <button
                              type="button"
                              onClick={() =>
                                setProducts((prev) => prev.filter((x) => x.id !== p.id))
                              }
                              className="text-xs font-semibold text-rose-600 hover:underline"
                            >
                              Delete
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}

                {adminTab === 'orders' && (
                  <div className="mt-5 space-y-3">
                    {orders.length === 0 ? (
                      <p className="text-sm text-gray-500">No orders yet.</p>
                    ) : (
                      orders.map((ord) => (
                        <div
                          key={ord.id}
                          className="flex flex-wrap items-center justify-between gap-2 rounded-xl border p-4 text-sm"
                        >
                          <div>
                            <strong>{ord.id}</strong> • {ord.customer.name} ({ord.customer.phone})
                            <div className="text-xs text-gray-500">{ord.customer.address}</div>
                          </div>
                          <div className="flex items-center gap-3">
                            <span className="font-bold">৳{ord.total}</span>
                            <select
                              value={ord.status}
                              onChange={(e) =>
                                setOrders((prev) =>
                                  prev.map((x) =>
                                    x.id === ord.id ? { ...x, status: e.target.value } : x
                                  )
                                )
                              }
                              className="rounded border px-2 py-1 text-xs"
                            >
                              <option>Pending</option>
                              <option>Confirmed</option>
                              <option>Delivered</option>
                            </select>
                          </div>
                        </div>
                      ))
                    )}
                  </div>
                )}

                {adminTab === 'settings' && (
                  <div className="mt-5 max-w-sm space-y-3">
                    <label className="block text-sm font-medium">Promo Code</label>
                    <input
                      value={promoCode}
                      onChange={(e) => setPromoCode(e.target.value.toUpperCase())}
                      className="w-full rounded-lg border px-3 py-2 text-sm"
                    />
                  </div>
                )}
              </div>
            )}
          </div>
        )}
      </main>
    </div>
  );
}
