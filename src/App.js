import React, { useEffect, useState } from 'react';
import Navbar from './components/Navbar';
import CartList from './components/CartList';
import './App.css';

function App() {
  const [products, setProducts] = useState([]); // setiap item: {id, title, price, image, qty}
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const controller = new AbortController();
    async function fetchProducts() {
      try {
        setLoading(true);
        const res = await fetch('https://fakestoreapi.com/products?limit=5', { signal: controller.signal });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const data = await res.json();
        // tambahkan qty default = 1
        const withQty = data.map(p => ({ ...p, qty: 1 }));
        setProducts(withQty);
      } catch (err) {
        if (err.name !== 'AbortError') {
          console.error(err);
          setError('Gagal mengambil produk. Cek koneksi.');
        }
      } finally {
        setLoading(false);
      }
    }
    fetchProducts();
    return () => controller.abort();
  }, []);

  // increment/decrement safely (functional update)
  const increment = (id) => {
    setProducts(prev => prev.map(p => p.id === id ? { ...p, qty: (p.qty || 0) + 1 } : p));
  };
  const decrement = (id) => {
    setProducts(prev => prev.map(p => p.id === id ? { ...p, qty: Math.max(0, (p.qty || 0) - 1) } : p));
  };
  const setQty = (id, qty) => {
    const safe = Number.isFinite(qty) ? Math.max(0, Math.floor(qty)) : 0;
    setProducts(prev => prev.map(p => p.id === id ? { ...p, qty: safe } : p));
  };

  const totalItems = products.reduce((acc, p) => acc + (p.qty || 0), 0);
  const grandTotal = products.reduce((acc, p) => acc + ((p.price || 0) * (p.qty || 0)), 0);

  return (
    <div className="app">
      <Navbar totalItems={totalItems} />
      <main className="main-container">
        <h2>Cart</h2>
        {loading && <p>Loading produk...</p>}
        {error && <p className="error">{error}</p>}
        {!loading && !error && (
          <>
            <CartList
              products={products}
              onInc={increment}
              onDec={decrement}
              onSetQty={setQty}
            />
            <div className="summary">
              <div>Items: {totalItems}</div>
              <div>Total: {formatCurrency(grandTotal)}</div>
            </div>
          </>
        )}
      </main>
    </div>
  );
}

function formatCurrency(num) {
  return new Intl.NumberFormat('en-US', { style: 'currency', currency: 'USD' }).format(num);
}

export default App;
