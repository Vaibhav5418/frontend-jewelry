import React, { useEffect } from 'react';
import { Link, useParams, useLocation } from 'react-router-dom';
import api from '../config/api';

const OrderSuccess = () => {
  const { orderId } = useParams();
  const location = useLocation();

  useEffect(() => {
    const state = location.state || {};
    const userRaw = localStorage.getItem('user');
    const user = userRaw ? JSON.parse(userRaw) : null;
  
    const email = state.email || user?.email || '';
    let items = state.items;
  
    // Fallback to cart items if not provided in state
    if (!items || !Array.isArray(items) || items.length === 0) {
      try {
        const cartRaw = localStorage.getItem('cart');
        const cartItems = cartRaw ? JSON.parse(cartRaw) : [];
        items = cartItems.map(i => ({
          name: i.name,
          image: i.images?.[0]?.url || i.imageUrl || ''
        }));
      } catch {
        items = [];
      }
    }
  
    // Persist order to localStorage if missing (safety, in case user came directly)
    try {
      const ordersRaw = localStorage.getItem('orders');
      const orders = ordersRaw ? JSON.parse(ordersRaw) : [];
      const exists = orders.some(o => o.orderId === orderId);
      if (!exists) {
        const toSave = {
          orderId,
          email,
          items,
          createdAt: new Date().toISOString()
        };
        localStorage.setItem('orders', JSON.stringify([toSave, ...orders]));
      }
    } catch {}
  
    // Clear cart after success
    try {
      localStorage.setItem('cart', JSON.stringify([]));
    } catch {}
  
    if (!email || items.length === 0) return;
  
    const payload = {
      email,
      orderId,
      items: items.map(it => ({ name: it.name, image: it.image })),
      address: state.address || null,
    };
  
    api.post('/orders/confirm', payload).catch(() => {
      // ignore to keep page stable
    });
  }, [orderId, location.state]);
  
  return (
    <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-16 text-center">
      <div className="bg-white rounded-2xl shadow p-10">
        <h1 className="text-3xl font-bold text-green-600 mb-2">Thank you!</h1>
        <p className="text-gray-700 mb-6">Your order has been placed successfully.</p>
        <p className="text-gray-500 mb-8">Order ID: <span className="font-mono">{orderId}</span></p>
        <div className="flex gap-3 justify-center">
          <Link to="/" className="px-6 py-2 rounded bg-yellow-600 text-white hover:bg-yellow-700">Continue Shopping</Link>
          <Link to="/cart" className="px-6 py-2 rounded bg-gray-100 text-gray-800 hover:bg-gray-200">View Cart</Link>
        </div>
      </div>
    </div>
  );
};

export default OrderSuccess;


