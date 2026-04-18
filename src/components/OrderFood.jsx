import React, { useState, useEffect } from 'react';
import {
  FaUtensils, FaPaperPlane, FaCheckCircle,
  FaHistory, FaTrash, FaShoppingCart
} from 'react-icons/fa';
import './OrderFood.css';

/* ── Menu ─────────────────────────────────────────────────────────── */
const MENU = [
  { id: 1, name: 'Classic Burger',    emoji: '🍔', price: 180, category: 'Mains'   },
  { id: 2, name: 'Margherita Pizza',  emoji: '🍕', price: 220, category: 'Mains'   },
  { id: 3, name: 'Grilled Sandwich',  emoji: '🥪', price: 130, category: 'Mains'   },
  { id: 4, name: 'Chicken Tacos',     emoji: '🌮', price: 160, category: 'Mains'   },
  { id: 5, name: 'Loaded Fries',      emoji: '🍟', price: 90,  category: 'Snacks'  },
  { id: 6, name: 'Nachos & Salsa',    emoji: '🧆', price: 110, category: 'Snacks'  },
  { id: 7, name: 'Vanilla Ice Cream', emoji: '🍦', price: 70,  category: 'Desserts'},
  { id: 8, name: 'Chocolate Sundae',  emoji: '🍫', price: 95,  category: 'Desserts'},
  { id: 9, name: 'Fresh Lemonade',    emoji: '🍋', price: 60,  category: 'Drinks'  },
  { id: 10, name: 'Cold Coffee',      emoji: '☕', price: 80,  category: 'Drinks'  },
];

const CATEGORIES = ['All', ...new Set(MENU.map(m => m.category))];

const STORAGE_KEY = 'stadium_orders';

/**
 * OrderFood — Full food ordering form with cart, order history
 * persisted to localStorage.
 */
const OrderFood = () => {
  const [activeCategory, setActiveCategory] = useState('All');
  const [cart,     setCart]     = useState([]);
  const [seat,     setSeat]     = useState('');
  const [notes,    setNotes]    = useState('');
  const [orders,   setOrders]   = useState(() => {
    try { return JSON.parse(localStorage.getItem(STORAGE_KEY)) || []; }
    catch { return []; }
  });
  const [confirmed, setConfirmed] = useState(null);
  const [seatError, setSeatError] = useState('');

  /* Persist orders */
  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(orders));
  }, [orders]);

  const filteredMenu = activeCategory === 'All'
    ? MENU
    : MENU.filter(m => m.category === activeCategory);

  const addToCart = (item) => {
    setCart(prev => {
      const exists = prev.find(c => c.id === item.id);
      return exists
        ? prev.map(c => c.id === item.id ? { ...c, qty: c.qty + 1 } : c)
        : [...prev, { ...item, qty: 1 }];
    });
  };

  const removeFromCart = (id) =>
    setCart(prev => prev.filter(c => c.id !== id));

  const changeQty = (id, delta) =>
    setCart(prev =>
      prev.map(c => c.id === id ? { ...c, qty: Math.max(1, c.qty + delta) } : c)
    );

  const cartTotal = cart.reduce((s, c) => s + c.price * c.qty, 0);

  const placeOrder = () => {
    if (!seat.trim()) { setSeatError('Please enter your seat number.'); return; }
    setSeatError('');
    const newOrder = {
      id:       Date.now(),
      items:    cart,
      seat:     seat.trim(),
      notes:    notes.trim(),
      total:    cartTotal,
      time:     new Date().toLocaleTimeString(),
      status:   'Preparing',
    };
    setOrders(prev => [newOrder, ...prev]);
    setConfirmed(newOrder);
    setCart([]);
    setSeat('');
    setNotes('');
    setTimeout(() => setConfirmed(null), 6000);
  };

  const clearHistory = () => {
    setOrders([]);
    localStorage.removeItem(STORAGE_KEY);
  };

  return (
    <div className="order-page">
      <h2 className="section-title"><FaUtensils /> Order Food</h2>
      <p className="section-sub">Order from your seat — straight to you in minutes.</p>

      {/* ── Confirmation toast ── */}
      {confirmed && (
        <div className="order-confirm animate-fade">
          <FaCheckCircle className="confirm-icon" />
          <div>
            <strong>Order Placed! 🎉</strong>
            <p>Delivering {confirmed.items.length} item(s) to Seat <strong>{confirmed.seat}</strong> — Total ₹{confirmed.total}</p>
          </div>
        </div>
      )}

      <div className="order-layout">
        {/* ── Left: menu ── */}
        <div className="order-menu-section">
          {/* Category tabs */}
          <div className="category-tabs">
            {CATEGORIES.map(cat => (
              <button
                key={cat}
                className={`cat-tab ${activeCategory === cat ? 'cat-tab--active' : ''}`}
                onClick={() => setActiveCategory(cat)}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Menu grid */}
          <div className="menu-grid">
            {filteredMenu.map(item => {
              const inCart = cart.find(c => c.id === item.id);
              return (
                <div key={item.id} className={`menu-card card ${inCart ? 'menu-card--selected' : ''}`}>
                  <div className="menu-emoji">{item.emoji}</div>
                  <div className="menu-info">
                    <div className="menu-name">{item.name}</div>
                    <div className="menu-price">₹{item.price}</div>
                  </div>
                  <button
                    className={`btn ${inCart ? 'btn-primary' : 'btn-outline'} menu-add-btn`}
                    onClick={() => addToCart(item)}
                  >
                    {inCart ? `+1 (${inCart.qty})` : '+ Add'}
                  </button>
                </div>
              );
            })}
          </div>
        </div>

        {/* ── Right: cart + form ── */}
        <div className="order-sidebar">
          <div className="card cart-card">
            <h3 className="cart-title"><FaShoppingCart /> Cart ({cart.length})</h3>

            {cart.length === 0
              ? <p className="cart-empty">Your cart is empty. Pick items from the menu!</p>
              : (
                <>
                  <div className="cart-items">
                    {cart.map(c => (
                      <div key={c.id} className="cart-item">
                        <span className="cart-emoji">{c.emoji}</span>
                        <span className="cart-item-name">{c.name}</span>
                        <div className="cart-qty-ctrl">
                          <button onClick={() => changeQty(c.id, -1)}>−</button>
                          <span>{c.qty}</span>
                          <button onClick={() => changeQty(c.id, +1)}>+</button>
                        </div>
                        <span className="cart-item-price">₹{c.price * c.qty}</span>
                        <button className="cart-remove" onClick={() => removeFromCart(c.id)}>
                          <FaTrash />
                        </button>
                      </div>
                    ))}
                  </div>
                  <div className="cart-total">Total: <strong>₹{cartTotal}</strong></div>
                </>
              )
            }

            {/* Seat & notes */}
            <div className="order-form">
              <label className="form-label">Seat Number *</label>
              <input
                className={`form-input ${seatError ? 'input-error' : ''}`}
                placeholder="e.g. A-12, Block B Row 5"
                value={seat}
                onChange={e => { setSeat(e.target.value); setSeatError(''); }}
              />
              {seatError && <p className="input-error-msg">{seatError}</p>}

              <label className="form-label" style={{ marginTop: 12 }}>Special Instructions</label>
              <textarea
                className="form-input form-textarea"
                placeholder="Extra sauce, no onions…"
                value={notes}
                onChange={e => setNotes(e.target.value)}
                rows={2}
              />

              <button
                className="btn btn-primary order-submit"
                onClick={placeOrder}
                disabled={cart.length === 0}
              >
                <FaPaperPlane /> Place Order — ₹{cartTotal}
              </button>
            </div>
          </div>

          {/* ── Order history ── */}
          {orders.length > 0 && (
            <div className="card history-card">
              <div className="history-header">
                <h3 className="cart-title"><FaHistory /> Past Orders</h3>
                <button className="btn btn-ghost" style={{ padding: '6px 12px', fontSize: '0.8rem' }} onClick={clearHistory}>
                  <FaTrash /> Clear
                </button>
              </div>
              <div className="history-list">
                {orders.slice(0, 5).map(o => (
                  <div key={o.id} className="history-item">
                    <div className="history-meta">
                      <span className="history-seat">Seat {o.seat}</span>
                      <span className="badge badge-purple">{o.status}</span>
                    </div>
                    <div className="history-detail">
                      {o.items.map(i => `${i.emoji}${i.name}×${i.qty}`).join('  ·  ')}
                    </div>
                    <div className="history-footer">
                      <span>₹{o.total}</span><span>{o.time}</span>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default OrderFood;
