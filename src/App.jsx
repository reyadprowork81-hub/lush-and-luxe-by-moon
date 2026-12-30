import React, { useEffect, useState } from 'react';

const INITIAL_PRODUCTS = [
  {
    id: 1,
    name: 'COSRX Advanced Snail 96 Mucin Essence',
    brand: 'COSRX',
    category: 'K-Beauty',
    price: 1850,
    image: '/images/cosrx.jpeg',
    description: 'Hydrating and repairing essence for glowing skin.',
  },
  {
    id: 2,
    name: 'The Ordinary Niacinamide 10% + Zinc 1%',
    brand: 'The Ordinary',
    category: 'Skin',
    price: 1250,
    image: '/images/ordinary.jpeg',
    description: 'Helps control oil and minimize pores.',
  },
  {
    id: 3,
    name: 'Maybelline SuperStay Matte Ink',
    brand: 'Maybelline',
    category: 'Makeup',
    price: 950,
    image: '/images/maybelline.jpeg',
    description: 'Long-lasting liquid matte lip color.',
  },
  {
    id: 4,
    name: 'Beauty of Joseon Relief Sun SPF50+',
    brand: 'Beauty of Joseon',
    category: 'K-Beauty',
    price: 1450,
    image: '/images/boj.jpeg',
    description: 'Lightweight rice and probiotics sunscreen.',
  },
  {
    id: 5,
    name: 'L’Oreal Elseve Extraordinary Oil',
    brand: "L'Oreal",
    category: 'Hair',
    price: 1150,
    image: '/images/loreal.jpeg',
    description: 'Nourishing serum for silky smooth hair.',
  },
  {
    id: 6,
    name: 'CeraVe Foaming Facial Cleanser',
    brand: 'CeraVe',
    category: 'Skin',
    price: 1950,
    image: '/images/cerave.jpeg',
    description: 'Gentle cleanser for normal to oily skin.',
  },
  {
    id: 7,
    name: 'MAC Retro Matte Lipstick',
    brand: 'MAC',
    category: 'Makeup',
    price: 2650,
    image: '/images/mac.jpeg',
    description: 'Iconic rich pigment matte lipstick.',
  },
  {
    id: 8,
    name: 'SOME BY MI 30 Days Miracle Toner',
    brand: 'SOME BY MI',
    category: 'Skin',
    price: 1650,
    image: '/images/somebymi.jpeg',
    description: 'AHA BHA PHA exfoliating toner.',
  },
];

export default function App() {
  const [products] = useState(INITIAL_PRODUCTS);
  const [view, setView] = useState('home');
  const [historyStack, setHistoryStack] = useState([]);
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [cart, setCart] = useState([]);

  const navigate = (nextView, product = null) => {
    if (product) setSelectedProduct(product);
    if (nextView === view && !product) return;

    setHistoryStack((prev) => [...prev, { view, product: selectedProduct }]);
    setView(nextView);
    window.history.pushState({ view: nextView }, '', '');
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
      return prev.slice(0, -1);
    });
  };

  useEffect(() => {
    const handlePopState = () => {
      goBack();
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  });

  const addToCart = (product) => {
    setCart((prev) => [...prev, product]);
  };

  return (
    <div className="min-h-screen bg-pink-50/40 text-gray-900">
      <header className="sticky top-0 z-20 flex items-center justify-between border-b bg-white px-6 py-4">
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
          <button
            type="button"
            onClick={() => {
              setHistoryStack([]);
              setView('home');
            }}
            className="text-lg font-bold text-pink-600"
          >
            Lush &amp; Luxe by Moon
          </button>
        </div>

        <button
          type="button"
          onClick={() => navigate('cart')}
          className="rounded-lg bg-pink-600 px-4 py-2 text-sm font-medium text-white hover:bg-pink-700"
        >
          Cart ({cart.length})
        </button>
      </header>

      <main className="mx-auto max-w-6xl px-6 py-8">
        {view === 'home' && (
          <>
            <section className="mb-8 rounded-2xl bg-gradient-to-r from-pink-600 to-rose-500 p-8 text-white">
              <h1 className="text-3xl font-bold">Eid Glow &amp; Glam Sale</h1>
              <p className="mt-2 text-pink-100">
                Authentic K-Beauty, skincare, and makeup essentials.
              </p>
            </section>

            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
              {products.map((product) => (
                <div
                  key={product.id}
                  onClick={() => navigate('product', product)}
                  className="cursor-pointer rounded-xl border bg-white p-4 shadow-sm transition hover:shadow-md"
                >
                  <img
                    src={product.image}
                    alt={product.name}
                    className="mb-3 h-36 w-full rounded-lg object-cover"
                  />
                  <p className="text-xs font-medium text-pink-600">{product.brand}</p>
                  <h2 className="mt-1 line-clamp-2 font-semibold">{product.name}</h2>
                  <p className="mt-2 font-bold text-gray-900">৳{product.price}</p>
                </div>
              ))}
            </div>
          </>
        )}

        {view === 'product' && selectedProduct && (
          <div className="grid grid-cols-1 gap-8 rounded-2xl border bg-white p-6 md:grid-cols-2">
            <img
              src={selectedProduct.image}
              alt={selectedProduct.name}
              className="h-80 w-full rounded-xl object-cover"
            />
            <div className="flex flex-col justify-center">
              <p className="text-sm font-medium text-pink-600">{selectedProduct.brand}</p>
              <h1 className="mt-1 text-2xl font-bold">{selectedProduct.name}</h1>
              <p className="mt-3 text-xl font-bold">৳{selectedProduct.price}</p>
              <p className="mt-4 text-gray-600">{selectedProduct.description}</p>

              <div className="mt-6 flex gap-3">
                <button
                  type="button"
                  onClick={() => addToCart(selectedProduct)}
                  className="rounded-lg bg-pink-600 px-5 py-2.5 font-medium text-white hover:bg-pink-700"
                >
                  Add to Cart
                </button>
                <button
                  type="button"
                  onClick={goBack}
                  className="rounded-lg border px-5 py-2.5 font-medium hover:bg-gray-100"
                >
                  Back
                </button>
              </div>
            </div>
          </div>
        )}

        {view === 'cart' && (
          <div className="rounded-2xl border bg-white p-6">
            <h1 className="text-xl font-bold">Your Cart</h1>
            {cart.length === 0 ? (
              <p className="mt-4 text-gray-500">Cart is empty.</p>
            ) : (
              <ul className="mt-4 divide-y">
                {cart.map((item, idx) => (
                  <li key={`${item.id}-${idx}`} className="flex items-center justify-between py-3">
                    <span>{item.name}</span>
                    <span className="font-semibold">৳{item.price}</span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        )}
      </main>
    </div>
  );
}
