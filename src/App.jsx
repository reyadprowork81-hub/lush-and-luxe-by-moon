import React, { useState, useEffect, useMemo } from 'react';
import {
  Search, ShoppingBag, Heart, User, Menu, X, ChevronLeft, ChevronRight,
  Star, Trash2, Plus, Minus, CheckCircle, AlertCircle, Shield, Settings,
  Package, Users, LayoutDashboard, FileText, Tag, Phone, MapPin, Truck,
  CreditCard, ArrowLeft, Edit3, Eye, EyeOff, LogOut
} from 'lucide-react';

const INITIAL_SETTINGS = {
  brandName: 'Lush & Luxe by Moon',
  primaryColor: '#db2777',
  address: '1 no Road Khulshi, Chattogram',
  phone: '+8801846874781',
  email: 'support@lushandluxe.com.bd',
  deliveryDhaka: 70,
  deliveryOutside: 130,
};

const INITIAL_BANNERS = [
  {
    id: 1,
    title: 'Eid Glow & Glam Sale',
    subtitle: 'Up to 40% Off on authentic K-Beauty & Luxury Skincare',
    cta: 'Shop Now',
    bg: 'from-pink-600 to-rose-500',
  },
  {
    id: 2,
    title: 'Buy 1 Get 1 Free',
    subtitle: 'Exclusive combo offers on Serums, Lipsticks & Hair Care',
    cta: 'Explore Offers',
    bg: 'from-purple-600 to-pink-600',
  },
  {
    id: 3,
    title: '100% Authentic Products',
    subtitle: 'Direct delivery from Chattogram to all over Bangladesh',
    cta: 'Browse Brands',
    bg: 'from-rose-600 to-amber-500',
  },
];

const CATEGORIES = [
  'Makeup', 'Skin', 'Hair', 'K-Beauty', 'Mom & Baby', 'Fragrance', 'Undergarments', 'Tools & Accessories'
];

const CONCERNS = [
  'Acne', 'Anti-Aging', 'Dandruff', 'Dry Skin', 'Hair Fall', 'Oil Control', 'Pore Care', 'Spot Treatment', 'Sun Protection'
];

const INITIAL_PRODUCTS = [
  { id: 1, name: 'COSRX Snail Mucin 96% Power Repairing Essence', brand: 'COSRX', category: 'K-Beauty', concern: 'Dry Skin', price: 1450, oldPrice: 1850, stock: 25, rating: 4.9, reviews: 124, tag: 'BOGO', desc: 'Deeply hydrating essence with 96% snail secretion filtrate for glowing, healthy skin.' },
  { id: 2, name: 'The Ordinary Niacinamide 10% + Zinc 1%', brand: 'The Ordinary', category: 'Skin', concern: 'Oil Control', price: 1150, oldPrice: 1400, stock: 40, rating: 4.8, reviews: 98, tag: 'Offers', desc: 'High-strength vitamin and mineral blemish formula to reduce pore appearance and excess oil.' },
  { id: 3, name: 'Maybelline SuperStay Matte Ink Liquid Lipstick', brand: 'Maybelline', category: 'Makeup', concern: 'Spot Treatment', price: 890, oldPrice: 1050, stock: 30, rating: 4.7, reviews: 76, tag: 'Combo', desc: 'Up to 16-hour saturated matte finish with precision arrow applicator.' },
  { id: 4, name: 'Beauty of Joseon Relief Sun: Rice + Probiotics SPF50+', brand: 'Beauty of Joseon', category: 'K-Beauty', concern: 'Sun Protection', price: 1550, oldPrice: 1900, stock: 18, rating: 4.9, reviews: 210, tag: 'Offers', desc: 'Lightweight organic sunscreen that leaves zero white cast and nourishes skin.' },
  { id: 5, name: 'L\u2019Oreal Paris Extraordinary Oil Serum', brand: 'L\u2019Oreal', category: 'Hair', concern: 'Hair Fall', price: 950, oldPrice: 1200, stock: 22, rating: 4.6, reviews: 54, tag: 'Clearance Sale', desc: 'Nourishing hair serum for silky smooth, frizz-free hair protection.' },
  { id: 6, name: 'CeraVe Foaming Facial Cleanser 236ml', brand: 'CeraVe', category: 'Skin', concern: 'Acne', price: 1750, oldPrice: 2100, stock: 15, rating: 4.8, reviews: 89, tag: 'Offers', desc: 'Gentle foaming gel cleanser with ceramides and niacinamide for normal to oily skin.' },
  { id: 7, name: 'MAC Retro Matte Lipstick - Ruby Woo', brand: 'MAC', category: 'Makeup', concern: 'Anti-Aging', price: 2950, oldPrice: 3400, stock: 10, rating: 4.9, reviews: 65, tag: 'BOGO', desc: 'Iconic vivid blue-red matte lipstick with intense color payoff.' },
  { id: 8, name: 'Some By Mi AHA BHA PHA 30 Days Miracle Toner', brand: 'Some By Mi', category: 'K-Beauty', concern: 'Pore Care', price: 1350, oldPrice: 1650, stock: 20, rating: 4.7, reviews: 112, tag: 'Combo', desc: 'Gentle exfoliating toner with tea tree extract for clearer, smoother skin.' },
];

const INITIAL_ORDERS = [
  { id: 'ORD-1001', customer: 'Nusrat Jahan', phone: '01711223344', address: 'Agrabad, Chattogram', total: 2600, status: 'Confirmed', payment: 'bKash (Test)', date: '2026-12-30' },
  { id: 'ORD-1002', customer: 'Farhana Akter', phone: '01819887766', address: 'Dhanmondi, Dhaka', total: 1550, status: 'Pending', payment: 'Cash on Delivery', date: '2026-12-30' },
];

export default function App() {
  const [settings, setSettings] = useState(() => {
    const saved = localStorage.getItem('ll_settings');
    return saved ? JSON.parse(saved) : INITIAL_SETTINGS;
  });
  const [products, setProducts] = useState(() => {
    const saved = localStorage.getItem('ll_products');
    return saved ? JSON.parse(saved) : INITIAL_PRODUCTS;
  });
  const [orders, setOrders] = useState(() => {
    const saved = localStorage.getItem('ll_orders');
    return saved ? JSON.parse(saved) : INITIAL_ORDERS;
  });
  const [banners, setBanners] = useState(INITIAL_BANNERS);

  const [view, setView] = useState('home'); // home, shop, product, cart, checkout, admin
  const [adminTab, setAdminTab] = useState('dashboard');
  const [adminRole, setAdminRole] = useState('Super Admin');
  const [activeSlide, setActiveSlide] = useState(0);
  const [selectedCategory, setSelectedCategory] = useState('All');
  const [selectedConcern, setSelectedConcern] = useState('All');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [cart, setCart] = useState([]);
  const [wishlist, setWishlist] = useState([]);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [coupon, setCoupon] = useState('');
  const [discountApplied, setDiscountApplied] = useState(0);
  const [toast, setToast] = useState(null);

  // Checkout state
  const [checkoutForm, setCheckoutForm] = useState({
    name: '', phone: '', address: '', district: 'Chattogram', payment: 'Cash on Delivery'
  });

  // New Product form in Admin
  const [newProduct, setNewProduct] = useState({
    name: '', brand: '', category: 'Skin', concern: 'Acne', price: '', oldPrice: '', stock: 10, desc: ''
  });

  useEffect(() => {
    document.title = `${settings.brandName} | Beauty & Cosmetics Bangladesh`;
    localStorage.setItem('ll_settings', JSON.stringify(settings));
  }, [settings]);

  useEffect(() => {
    localStorage.setItem('ll_products', JSON.stringify(products));
  }, [products]);

  useEffect(() => {
    localStorage.setItem('ll_orders', JSON.stringify(orders));
  }, [orders]);

  useEffect(() => {
    const timer = setInterval(() => {
      setActiveSlide((prev) => (prev + 1) % banners.length);
    }, 4500);
    return () => clearInterval(timer);
  }, [banners.length]);

  const showToast = (msg, type = 'success') => {
    setToast({ msg, type });
    setTimeout(() => setToast(null), 3000);
  };

  const addToCart = (product) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.id === product.id);
      if (existing) {
        return prev.map((item) => item.id === product.id ? { ...item, qty: item.qty + 1 } : item);
      }
      return [...prev, { ...product, qty: 1 }];
    });
    showToast(`${product.name} added to bag!`);
  };

  const toggleWishlist = (id) => {
    setWishlist((prev) => prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]);
  };

  const filteredProducts = useMemo(() => {
    return products.filter((p) => {
      const matchCat = selectedCategory === 'All' || p.category === selectedCategory;
      const matchCon = selectedConcern === 'All' || p.concern === selectedConcern;
      const matchSearch = p.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          p.brand.toLowerCase().includes(searchQuery.toLowerCase());
      return matchCat && matchCon && matchSearch;
    });
  }, [products, selectedCategory, selectedConcern, searchQuery]);

  const cartSubtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const deliveryCharge = checkoutForm.district === 'Dhaka' ? Number(settings.deliveryDhaka) : Number(settings.deliveryOutside);
  const cartTotal = Math.max(0, cartSubtotal - discountApplied) + (cart.length > 0 ? deliveryCharge : 0);

  const handleApplyCoupon = () => {
    if (coupon.trim().toUpperCase() === 'LUXE10') {
      const disc = Math.round(cartSubtotal * 0.1);
      setDiscountApplied(disc);
      showToast('Coupon LUXE10 applied! 10% off.');
    } else {
      showToast('Invalid coupon code. Try LUXE10', 'error');
    }
  };

  const handlePlaceOrder = (e) => {
    e.preventDefault();
    if (!checkoutForm.name || !checkoutForm.phone || !checkoutForm.address) {
      showToast('Please fill in all required fields', 'error');
      return;
    }
    const order = {
      id: `ORD-${Math.floor(1000 + Math.random() * 9000)}`,
      customer: checkoutForm.name,
      phone: checkoutForm.phone,
      address: `${checkoutForm.address}, ${checkoutForm.district}`,
      total: cartTotal,
      status: 'Pending',
      payment: checkoutForm.payment,
      date: new Date().toISOString().split('T')[0],
    };
    setOrders([order, ...orders]);
    setCart([]);
    setDiscountApplied(0);
    setCoupon('');
    showToast(`Order ${order.id} placed successfully!`);
    setView('home');
  };

  const handleAddProduct = (e) => {
    e.preventDefault();
    if (!newProduct.name || !newProduct.price) return;
    const item = {
      ...newProduct,
      id: Date.now(),
      price: Number(newProduct.price),
      oldPrice: Number(newProduct.oldPrice) || Number(newProduct.price) + 200,
      stock: Number(newProduct.stock) || 10,
      rating: 5.0,
      reviews: 0,
      tag: 'Offers',
    };
    setProducts([item, ...products]);
    setNewProduct({ name: '', brand: '', category: 'Skin', concern: 'Acne', price: '', oldPrice: '', stock: 10, desc: '' });
    showToast('Product added to live store!');
  };

  const deleteProduct = (id) => {
    setProducts(products.filter((p) => p.id !== id));
    showToast('Product removed');
  };

  const updateOrderStatus = (id, status) => {
    setOrders(orders.map((o) => o.id === id ? { ...o, status } : o));
    showToast(`Order ${id} marked as ${status}`);
  };

  return (
    <div className="min-h-screen bg-white text-gray-900 flex flex-col">
      {/* Toast Notification */}
      {toast && (
        <div className={`fixed top-4 right-4 z-50 flex items-center gap-2 px-4 py-3 rounded-lg shadow-lg text-white text-sm font-medium ${toast.type === 'error' ? 'bg-red-600' : 'bg-emerald-600'}`}>
          {toast.type === 'error' ? <AlertCircle size={18} /> : <CheckCircle size={18} />}
          {toast.msg}
        </div>
      )}

      {/* Top Announcement Bar */}
      <div style={{ backgroundColor: settings.primaryColor }} className="text-white text-xs py-2 px-4 text-center flex flex-wrap items-center justify-between gap-2">
        <span>Use code <strong>LUXE10</strong> for 10% off your first order!</span>
        <div className="flex items-center gap-4">
          <span className="hidden sm:inline">Hotline: {settings.phone}</span>
          <button
            onClick={() => setView(view === 'admin' ? 'home' : 'admin')}
            className="bg-white/20 hover:bg-white/30 px-2.5 py-0.5 rounded text-xs font-semibold flex items-center gap-1"
          >
            <Shield size={12} /> {view === 'admin' ? 'Back to Store' : 'Admin Panel'}
          </button>
        </div>
      </div>

      {/* Main Header (Storefront) */}
      {view !== 'admin' && (
        <header className="sticky top-0 z-40 bg-white border-b border-gray-200 shadow-sm">
          <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="lg:hidden p-1">
                {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
              </button>
              <button onClick={() => { setView('home'); setSelectedCategory('All'); setSelectedConcern('All'); }} className="text-left">
                <h1 style={{ color: settings.primaryColor }} className="text-xl sm:text-2xl font-extrabold tracking-tight leading-none">
                  {settings.brandName}
                </h1>
                <p className="text-[10px] text-gray-500 hidden sm:block">{settings.address}</p>
              </button>
            </div>

            {/* Search Bar */}
            <div className="hidden md:flex flex-1 max-w-md relative">
              <Search size={18} className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                placeholder="Search makeup, skincare, brands..."
                value={searchQuery}
                onChange={(e) => { setSearchQuery(e.target.value); if (view !== 'shop') setView('shop'); }}
                className="w-full pl-10 pr-4 py-2 bg-gray-100 rounded-full text-sm focus:outline-none focus:ring-2 focus:ring-pink-400"
              />
            </div>

            {/* Actions */}
            <div className="flex items-center gap-3 sm:gap-5">
              <button onClick={() => setView('shop')} className="hidden lg:block text-sm font-medium hover:text-pink-600">Shop All</button>
              <button onClick={() => showToast(`${wishlist.length} items in wishlist`)} className="relative p-1 hover:text-pink-600">
                <Heart size={22} />
                {wishlist.length > 0 && <span className="absolute -top-1 -right-1 bg-pink-600 text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center">{wishlist.length}</span>}
              </button>
              <button onClick={() => setView('cart')} className="relative p-1 hover:text-pink-600 flex items-center gap-1">
                <ShoppingBag size={22} />
                <span style={{ backgroundColor: settings.primaryColor }} className="absolute -top-1 -right-1 text-white text-[10px] w-4 h-4 rounded-full flex items-center justify-center">
                  {cart.reduce((s, i) => s + i.qty, 0)}
                </span>
              </button>
            </div>
          </div>

          {/* Mobile Menu */}
          {mobileMenuOpen && (
            <div className="lg:hidden border-t border-gray-100 bg-white px-4 py-3 space-y-2">
              <input
                type="text"
                placeholder="Search products..."
                value={searchQuery}
                onChange={(e) => { setSearchQuery(e.target.value); setView('shop'); }}
                className="w-full px-3 py-2 bg-gray-100 rounded-lg text-sm"
              />
              <div className="flex flex-wrap gap-2 pt-2">
                {CATEGORIES.map((c) => (
                  <button key={c} onClick={() => { setSelectedCategory(c); setView('shop'); setMobileMenuOpen(false); }} className="text-xs px-3 py-1.5 bg-pink-50 text-pink-700 rounded-full">
                    {c}
                  </button>
                ))}
              </div>
            </div>
          )}
        </header>
      )}

      {/* Main Content Area */}
      <main className="flex-1">
        {/* HOME VIEW */}
        {view === 'home' && (
          <div>
            {/* Hero Slider */}
            <div className={`relative bg-gradient-to-r ${banners[activeSlide].bg} text-white py-14 sm:py-24 px-6 transition-all duration-500`}>
              <div className="max-w-5xl mx-auto text-center space-y-4">
                <h2 className="text-3xl sm:text-5xl font-extrabold">{banners[activeSlide].title}</h2>
                <p className="text-base sm:text-lg text-white/90 max-w-2xl mx-auto">{banners[activeSlide].subtitle}</p>
                <button
                  onClick={() => setView('shop')}
                  className="mt-4 px-8 py-3 bg-white text-gray-900 font-bold rounded-full shadow hover:bg-gray-100 transition"
                >
                  {banners[activeSlide].cta}
                </button>
              </div>
              <button onClick={() => setActiveSlide((prev) => (prev - 1 + banners.length) % banners.length)} className="absolute left-3 top-1/2 -translate-y-1/2 bg-black/20 p-2 rounded-full hover:bg-black/40">
                <ChevronLeft size={20} />
              </button>
              <button onClick={() => setActiveSlide((prev) => (prev + 1) % banners.length)} className="absolute right-3 top-1/2 -translate-y-1/2 bg-black/20 p-2 rounded-full hover:bg-black/40">
                <ChevronRight size={20} />
              </button>
            </div>

            {/* Shop by Category */}
            <section className="max-w-7xl mx-auto px-4 py-10">
              <h3 className="text-xl font-bold mb-5 text-center">Shop by Category</h3>
              <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-3">
                {CATEGORIES.map((cat) => (
                  <button
                    key={cat}
                    onClick={() => { setSelectedCategory(cat); setSelectedConcern('All'); setView('shop'); }}
                    className="p-4 border border-gray-200 rounded-xl hover:border-pink-400 hover:shadow-sm transition text-center bg-gray-50/50"
                  >
                    <div style={{ color: settings.primaryColor }} className="font-semibold text-sm">{cat}</div>
                  </button>
                ))}
              </div>
            </section>

            {/* Limited Time Offers Grid */}
            <section className="max-w-7xl mx-auto px-4 py-6">
              <div className="flex items-center justify-between mb-6">
                <h3 className="text-xl font-bold">Deals You Cannot Miss</h3>
                <button onClick={() => setView('shop')} style={{ color: settings.primaryColor }} className="text-sm font-semibold hover:underline">
                  View All →
                </button>
              </div>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {products.slice(0, 8).map((product) => (
                  <div key={product.id} className="border border-gray-200 rounded-xl p-3 flex flex-col justify-between hover:shadow-md transition relative">
                    {product.tag && (
                      <span style={{ backgroundColor: settings.primaryColor }} className="absolute top-2 left-2 text-white text-[10px] font-bold px-2 py-0.5 rounded">
                        {product.tag}
                      </span>
                    )}
                    <button onClick={() => toggleWishlist(product.id)} className="absolute top-2 right-2 text-gray-400 hover:text-pink-600">
                      <Heart size={18} fill={wishlist.includes(product.id) ? '#db2777' : 'none'} className={wishlist.includes(product.id) ? 'text-pink-600' : ''} />
                    </button>
                    <div onClick={() => { setSelectedProduct(product); setView('product'); }} className="cursor-pointer mt-5">
                      <div className="h-36 bg-pink-50 rounded-lg flex items-center justify-center mb-3">
                        <span className="text-pink-300 font-bold text-xs text-center px-2">{product.brand}</span>
                      </div>
                      <p className="text-xs text-gray-500">{product.brand}</p>
                      <h4 className="font-semibold text-sm line-clamp-2 min-h-[2.5rem]">{product.name}</h4>
                      <div className="flex items-center gap-1 mt-1 text-amber-500 text-xs">
                        <Star size={12} fill="currentColor" /> {product.rating} <span className="text-gray-400">({product.reviews})</span>
                      </div>
                    </div>
                    <div className="mt-3 pt-3 border-t border-gray-100 flex items-center justify-between">
                      <div>
                        <span className="font-bold text-sm">৳{product.price}</span>
                        <span className="text-xs text-gray-400 line-through ml-1.5">৳{product.oldPrice}</span>
                      </div>
                      <button
                        onClick={() => addToCart(product)}
                        style={{ backgroundColor: settings.primaryColor }}
                        className="text-white text-xs px-3 py-1.5 rounded-lg font-medium hover:opacity-90"
                      >
                        Add
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Shop by Concern */}
            <section className="max-w-7xl mx-auto px-4 py-10">
              <h3 className="text-xl font-bold mb-5 text-center">Shop by Concern</h3>
              <div className="flex flex-wrap justify-center gap-2.5">
                {CONCERNS.map((con) => (
                  <button
                    key={con}
                    onClick={() => { setSelectedConcern(con); setSelectedCategory('All'); setView('shop'); }}
                    className="px-4 py-2 rounded-full border border-gray-300 text-sm hover:bg-pink-50 hover:border-pink-400 transition"
                  >
                    {con}
                  </button>
                ))}
              </div>
            </section>
          </div>
        )}

        {/* SHOP VIEW */}
        {view === 'shop' && (
          <div className="max-w-7xl mx-auto px-4 py-8">
            <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
              <div>
                <h2 className="text-2xl font-bold">
                  {selectedCategory !== 'All' ? selectedCategory : selectedConcern !== 'All' ? selectedConcern : 'All Products'}
                </h2>
                <p className="text-sm text-gray-500">{filteredProducts.length} products found</p>
              </div>
              <div className="flex flex-wrap gap-2">
                <select value={selectedCategory} onChange={(e) => setSelectedCategory(e.target.value)} className="border rounded-lg px-3 py-2 text-sm">
                  <option value="All">All Categories</option>
                  {CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
                </select>
                <select value={selectedConcern} onChange={(e) => setSelectedConcern(e.target.value)} className="border rounded-lg px-3 py-2 text-sm">
                  <option value="All">All Concerns</option>
                  {CONCERNS.map((c) => <option key={c} value={c}>{c}</option>)}
                </select>
              </div>
            </div>

            {filteredProducts.length === 0 ? (
              <div className="text-center py-16 text-gray-500">No products matched your filter.</div>
            ) : (
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                {filteredProducts.map((product) => (
                  <div key={product.id} className="border border-gray-200 rounded-xl p-3 flex flex-col justify-between">
                    <div onClick={() => { setSelectedProduct(product); setView('product'); }} className="cursor-pointer">
                      <div className="h-36 bg-pink-50 rounded-lg flex items-center justify-center mb-3">
                        <span className="text-pink-300 font-bold text-xs">{product.brand}</span>
                      </div>
                      <p className="text-xs text-gray-500">{product.brand}</p>
                      <h4 className="font-semibold text-sm line-clamp-2">{product.name}</h4>
                    </div>
                    <div className="mt-3 pt-3 border-t flex items-center justify-between">
                      <span className="font-bold text-sm">৳{product.price}</span>
                      <button onClick={() => addToCart(product)} style={{ backgroundColor: settings.primaryColor }} className="text-white text-xs px-3 py-1.5 rounded-lg">
                        Add to Bag
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* PRODUCT DETAIL */}
        {view === 'product' && selectedProduct && (
          <div className="max-w-5xl mx-auto px-4 py-8">
            <button onClick={() => setView('shop')} className="flex items-center gap-1 text-sm text-gray-600 mb-6 hover:text-gray-900">
              <ArrowLeft size={16} /> Back to Shop
            </button>
            <div className="grid md:grid-cols-2 gap-8">
              <div className="bg-pink-50 rounded-2xl h-80 flex items-center justify-center">
                <span className="text-pink-400 font-bold text-xl">{selectedProduct.brand}</span>
              </div>
              <div className="space-y-4">
                <p className="text-sm font-semibold text-pink-600">{selectedProduct.brand} • {selectedProduct.category}</p>
                <h2 className="text-2xl font-bold">{selectedProduct.name}</h2>
                <div className="flex items-center gap-2 text-amber-500 text-sm">
                  <Star size={16} fill="currentColor" /> {selectedProduct.rating} ({selectedProduct.reviews} reviews)
                </div>
                <div className="flex items-baseline gap-3">
                  <span className="text-3xl font-extrabold">৳{selectedProduct.price}</span>
                  <span className="text-lg text-gray-400 line-through">৳{selectedProduct.oldPrice}</span>
                </div>
                <p className="text-gray-600 text-sm leading-relaxed">{selectedProduct.desc}</p>
                <p className="text-xs font-medium text-emerald-700">In Stock: {selectedProduct.stock} available</p>
                <button
                  onClick={() => addToCart(selectedProduct)}
                  style={{ backgroundColor: settings.primaryColor }}
                  className="w-full py-3 rounded-xl text-white font-bold hover:opacity-90"
                >
                  Add to Shopping Bag
                </button>
              </div>
            </div>
          </div>
        )}

        {/* CART VIEW */}
        {view === 'cart' && (
          <div className="max-w-4xl mx-auto px-4 py-8">
            <h2 className="text-2xl font-bold mb-6">Shopping Bag</h2>
            {cart.length === 0 ? (
              <div className="text-center py-12 bg-gray-50 rounded-xl">
                <p className="text-gray-500 mb-4">Your bag is empty.</p>
                <button onClick={() => setView('shop')} style={{ backgroundColor: settings.primaryColor }} className="text-white px-6 py-2 rounded-full text-sm font-semibold">
                  Start Shopping
                </button>
              </div>
            ) : (
              <div className="grid md:grid-cols-3 gap-6">
                <div className="md:col-span-2 space-y-3">
                  {cart.map((item) => (
                    <div key={item.id} className="flex items-center justify-between border p-4 rounded-xl">
                      <div>
                        <h4 className="font-semibold text-sm">{item.name}</h4>
                        <p className="text-xs text-gray-500">৳{item.price} each</p>
                      </div>
                      <div className="flex items-center gap-3">
                        <div className="flex items-center border rounded-lg">
                          <button onClick={() => setCart(cart.map((c) => c.id === item.id ? { ...c, qty: Math.max(1, c.qty - 1) } : c))} className="px-2 py-1">-</button>
                          <span className="px-2 text-sm">{item.qty}</span>
                          <button onClick={() => setCart(cart.map((c) => c.id === item.id ? { ...c, qty: c.qty + 1 } : c))} className="px-2 py-1">+</button>
                        </div>
                        <button onClick={() => setCart(cart.filter((c) => c.id !== item.id))} className="text-red-500">
                          <Trash2 size={18} />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
                <div className="border p-5 rounded-xl space-y-4 h-fit bg-gray-50">
                  <h3 className="font-bold">Order Summary</h3>
                  <div className="flex gap-2">
                    <input type="text" placeholder="Coupon (LUXE10)" value={coupon} onChange={(e) => setCoupon(e.target.value)} className="flex-1 border rounded-lg px-2 py-1.5 text-xs" />
                    <button onClick={handleApplyCoupon} className="bg-gray-900 text-white text-xs px-3 rounded-lg">Apply</button>
                  </div>
                  <div className="text-sm space-y-1.5 border-t pt-3">
                    <div className="flex justify-between"><span>Subtotal</span><span>৳{cartSubtotal}</span></div>
                    {discountApplied > 0 && <div className="flex justify-between text-emerald-600"><span>Discount</span><span>-৳{discountApplied}</span></div>}
                    <div className="flex justify-between"><span>Delivery ({checkoutForm.district})</span><span>৳{deliveryCharge}</span></div>
                    <div className="flex justify-between font-bold text-base pt-2 border-t"><span>Total</span><span>৳{cartTotal}</span></div>
                  </div>
                  <button onClick={() => setView('checkout')} style={{ backgroundColor: settings.primaryColor }} className="w-full py-2.5 text-white font-bold rounded-lg text-sm">
                    Proceed to Checkout
                  </button>
                </div>
              </div>
            )}
          </div>
        )}

        {/* CHECKOUT VIEW */}
        {view === 'checkout' && (
          <div className="max-w-2xl mx-auto px-4 py-8">
            <h2 className="text-2xl font-bold mb-6">Checkout</h2>
            <form onSubmit={handlePlaceOrder} className="space-y-4 border p-6 rounded-xl">
              <div>
                <label className="block text-sm font-medium mb-1">Full Name *</label>
                <input required type="text" value={checkoutForm.name} onChange={(e) => setCheckoutForm({ ...checkoutForm, name: e.target.value })} className="w-full border rounded-lg px-3 py-2 text-sm" />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Phone Number *</label>
                <input required type="text" value={checkoutForm.phone} onChange={(e) => setCheckoutForm({ ...checkoutForm, phone: e.target.value })} className="w-full border rounded-lg px-3 py-2 text-sm" />
              </div>
              <div>
                <label className="block text-sm font-medium mb-1">Full Address *</label>
                <textarea required rows="2" value={checkoutForm.address} onChange={(e) => setCheckoutForm({ ...checkoutForm, address: e.target.value })} className="w-full border rounded-lg px-3 py-2 text-sm" />
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium mb-1">District</label>
                  <select value={checkoutForm.district} onChange={(e) => setCheckoutForm({ ...checkoutForm, district: e.target.value })} className="w-full border rounded-lg px-3 py-2 text-sm">
                    <option value="Chattogram">Chattogram (৳{settings.deliveryOutside})</option>
                    <option value="Dhaka">Dhaka (৳{settings.deliveryDhaka})</option>
                    <option value="Sylhet">Sylhet (৳{settings.deliveryOutside})</option>
                    <option value="Rajshahi">Rajshahi (৳{settings.deliveryOutside})</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium mb-1">Payment Method</label>
                  <select value={checkoutForm.payment} onChange={(e) => setCheckoutForm({ ...checkoutForm, payment: e.target.value })} className="w-full border rounded-lg px-3 py-2 text-sm">
                    <option value="Cash on Delivery">Cash on Delivery</option>
                    <option value="bKash (Test)">bKash (Test Mode)</option>
                    <option value="Nagad (Test)">Nagad (Test Mode)</option>
                    <option value="SSLCommerz Card (Test)">Card via SSLCommerz (Test)</option>
                  </select>
                </div>
              </div>
              <div className="bg-gray-50 p-4 rounded-lg flex justify-between font-bold">
                <span>Total Payable</span>
                <span>৳{cartTotal}</span>
              </div>
              <button type="submit" style={{ backgroundColor: settings.primaryColor }} className="w-full py-3 text-white font-bold rounded-xl">
                Confirm Order
              </button>
            </form>
          </div>
        )}

        {/* ADMIN PANEL */}
        {view === 'admin' && (
          <div className="min-h-screen flex flex-col md:flex-row bg-gray-100">
            <aside className="w-full md:w-64 bg-gray-900 text-white p-5 space-y-6">
              <div>
                <h2 className="text-lg font-bold">{settings.brandName}</h2>
                <p className="text-xs text-gray-400">Admin Dashboard</p>
              </div>
              <div className="space-y-1 text-sm">
                <button onClick={() => setAdminTab('dashboard')} className={`w-full flex items-center gap-2 px-3 py-2 rounded-lg ${adminTab === 'dashboard' ? 'bg-pink-600' : 'hover:bg-gray-800'}`}>
                  <LayoutDashboard size={16} /> Dashboard
                </button>
                <button onClick={() => setAdminTab('products')} className={`w-full flex items-center gap-2 px-3 py-2 rounded-lg ${adminTab === 'products' ? 'bg-pink-600' : 'hover:bg-gray-800'}`}>
                  <Package size={16} /> Products ({products.length})
                </button>
                <button onClick={() => setAdminTab('orders')} className={`w-full flex items-center gap-2 px-3 py-2 rounded-lg ${adminTab === 'orders' ? 'bg-pink-600' : 'hover:bg-gray-800'}`}>
                  <ShoppingBag size={16} /> Orders ({orders.length})
                </button>
                <button onClick={() => setAdminTab('settings')} className={`w-full flex items-center gap-2 px-3 py-2 rounded-lg ${adminTab === 'settings' ? 'bg-pink-600' : 'hover:bg-gray-800'}`}>
                  <Settings size={16} /> Settings
                </button>
              </div>
              <div className="pt-4 border-t border-gray-800">
                <label className="text-[11px] text-gray-400">Active Role</label>
                <select value={adminRole} onChange={(e) => setAdminRole(e.target.value)} className="w-full mt-1 bg-gray-800 text-white text-xs p-2 rounded">
                  <option>Super Admin</option>
                  <option>Manager</option>
                  <option>Staff</option>
                </select>
              </div>
            </aside>

            <div className="flex-1 p-6 space-y-6">
              {adminTab === 'dashboard' && (
                <div className="space-y-6">
                  <h3 className="text-xl font-bold">Dashboard Overview</h3>
                  <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                    <div className="bg-white p-4 rounded-xl shadow-sm">
                      <p className="text-xs text-gray-500">Total Products</p>
                      <p className="text-2xl font-bold mt-1">{products.length}</p>
                    </div>
                    <div className="bg-white p-4 rounded-xl shadow-sm">
                      <p className="text-xs text-gray-500">Total Orders</p>
                      <p className="text-2xl font-bold mt-1">{orders.length}</p>
                    </div>
                    <div className="bg-white p-4 rounded-xl shadow-sm">
                      <p className="text-xs text-gray-500">Total Sales</p>
                      <p className="text-2xl font-bold mt-1">৳{orders.reduce((s, o) => s + o.total, 0)}</p>
                    </div>
                    <div className="bg-white p-4 rounded-xl shadow-sm">
                      <p className="text-xs text-gray-500">Pending Orders</p>
                      <p className="text-2xl font-bold mt-1">{orders.filter((o) => o.status === 'Pending').length}</p>
                    </div>
                  </div>
                </div>
              )}

              {adminTab === 'products' && (
                <div className="space-y-6">
                  <h3 className="text-xl font-bold">Manage Products</h3>
                  <form onSubmit={handleAddProduct} className="bg-white p-5 rounded-xl shadow-sm grid grid-cols-1 md:grid-cols-3 gap-3">
                    <input required placeholder="Product Name" value={newProduct.name} onChange={(e) => setNewProduct({ ...newProduct, name: e.target.value })} className="border rounded px-3 py-2 text-sm" />
                    <input required placeholder="Brand" value={newProduct.brand} onChange={(e) => setNewProduct({ ...newProduct, brand: e.target.value })} className="border rounded px-3 py-2 text-sm" />
                    <input required type="number" placeholder="Price (BDT)" value={newProduct.price} onChange={(e) => setNewProduct({ ...newProduct, price: e.target.value })} className="border rounded px-3 py-2 text-sm" />
                    <select value={newProduct.category} onChange={(e) => setNewProduct({ ...newProduct, category: e.target.value })} className="border rounded px-3 py-2 text-sm">
                      {CATEGORIES.map((c) => <option key={c}>{c}</option>)}
                    </select>
                    <input placeholder="Description" value={newProduct.desc} onChange={(e) => setNewProduct({ ...newProduct, desc: e.target.value })} className="border rounded px-3 py-2 text-sm" />
                    <button type="submit" className="bg-pink-600 text-white font-semibold rounded px-4 py-2 text-sm hover:bg-pink-700">+ Add Product</button>
                  </form>

                  <div className="bg-white rounded-xl shadow-sm overflow-x-auto">
                    <table className="w-full text-sm text-left">
                      <thead className="bg-gray-50 border-b">
                        <tr>
                          <th className="p-3">Product</th>
                          <th className="p-3">Brand</th>
                          <th className="p-3">Category</th>
                          <th className="p-3">Price</th>
                          <th className="p-3">Action</th>
                        </tr>
                      </thead>
                      <tbody>
                        {products.map((p) => (
                          <tr key={p.id} className="border-b">
                            <td className="p-3 font-medium">{p.name}</td>
                            <td className="p-3">{p.brand}</td>
                            <td className="p-3">{p.category}</td>
                            <td className="p-3 font-semibold">৳{p.price}</td>
                            <td className="p-3">
                              <button onClick={() => deleteProduct(p.id)} className="text-red-600 hover:underline text-xs">Delete</button>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {adminTab === 'orders' && (
                <div className="space-y-4">
                  <h3 className="text-xl font-bold">Orders Management</h3>
                  <div className="bg-white rounded-xl shadow-sm overflow-x-auto">
                    <table className="w-full text-sm text-left">
                      <thead className="bg-gray-50 border-b">
                        <tr>
                          <th className="p-3">Order ID</th>
                          <th className="p-3">Customer</th>
                          <th className="p-3">Address</th>
                          <th className="p-3">Total</th>
                          <th className="p-3">Status</th>
                        </tr>
                      </thead>
                      <tbody>
                        {orders.map((o) => (
                          <tr key={o.id} className="border-b">
                            <td className="p-3 font-mono font-semibold">{o.id}</td>
                            <td className="p-3">{o.customer} ({o.phone})</td>
                            <td className="p-3">{o.address}</td>
                            <td className="p-3 font-bold">৳{o.total}</td>
                            <td className="p-3">
                              <select value={o.status} onChange={(e) => updateOrderStatus(o.id, e.target.value)} className="border rounded px-2 py-1 text-xs">
                                {['Pending', 'Confirmed', 'Packed', 'Shipped', 'Delivered', 'Cancelled'].map((s) => (
                                  <option key={s} value={s}>{s}</option>
                                ))}
                              </select>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>
              )}

              {adminTab === 'settings' && (
                <div className="bg-white p-6 rounded-xl shadow-sm max-w-xl space-y-4">
                  <h3 className="text-xl font-bold">Store Settings</h3>
                  <div>
                    <label className="block text-xs font-medium text-gray-500">Brand Name</label>
                    <input value={settings.brandName} onChange={(e) => setSettings({ ...settings, brandName: e.target.value })} className="w-full border rounded px-3 py-2 text-sm mt-1" />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-gray-500">Address</label>
                    <input value={settings.address} onChange={(e) => setSettings({ ...settings, address: e.target.value })} className="w-full border rounded px-3 py-2 text-sm mt-1" />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-gray-500">Contact Phone</label>
                    <input value={settings.phone} onChange={(e) => setSettings({ ...settings, phone: e.target.value })} className="w-full border rounded px-3 py-2 text-sm mt-1" />
                  </div>
                  <div>
                    <label className="block text-xs font-medium text-gray-500">Primary Brand Color</label>
                    <input type="color" value={settings.primaryColor} onChange={(e) => setSettings({ ...settings, primaryColor: e.target.value })} className="w-16 h-10 border rounded mt-1" />
                  </div>
                  <p className="text-xs text-emerald-600">Changes automatically sync to the live storefront!</p>
                </div>
              )}
            </div>
          </div>
        )}
      </main>

      {/* Footer */}
      {view !== 'admin' && (
        <footer className="bg-gray-900 text-gray-300 py-10 px-4 mt-12">
          <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <h4 className="text-white text-lg font-bold mb-2">{settings.brandName}</h4>
              <p className="text-sm text-gray-400 flex items-start gap-2"><MapPin size={16} className="shrink-0 mt-0.5" /> {settings.address}</p>
              <p className="text-sm text-gray-400 flex items-center gap-2 mt-2"><Phone size={16} /> {settings.phone}</p>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-2">Customer Care</h4>
              <ul className="text-sm space-y-1 text-gray-400">
                <li>100% Authentic Beauty Products</li>
                <li>Fast Delivery Across Bangladesh</li>
                <li>Cash on Delivery, bKash, Nagad & Cards</li>
              </ul>
            </div>
            <div>
              <h4 className="text-white font-semibold mb-2">Accepted Payments</h4>
              <p className="text-sm text-gray-400">bKash • Nagad • Visa • Mastercard • COD</p>
            </div>
          </div>
          <div className="text-center text-xs text-gray-500 border-t border-gray-800 mt-8 pt-6">
            © {new Date().getFullYear()} {settings.brandName}. All rights reserved.
          </div>
        </footer>
      )}
    </div>
  );
}
