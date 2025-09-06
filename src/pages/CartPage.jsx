import React from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useCart } from '../contexts/CartContext.jsx';
import { toast } from 'react-hot-toast';

const CartPage = () => {
  const { items, removeItem, clear, totalItems, totalPrice } = useCart();
  const navigate = useNavigate();

  const handleCheckout = async () => {
    if (items.length === 0) return;
    try {
      await new Promise(resolve => setTimeout(resolve, 500));
      const orderId = Math.random().toString(36).slice(2, 8).toUpperCase();
  
      // Read user email from localStorage (set by AuthContext)
      const userRaw = localStorage.getItem('user');
      const user = userRaw ? JSON.parse(userRaw) : null;
      const email = user?.email || '';
  
      // Persist order locally for dashboard
      const ordersRaw = localStorage.getItem('orders');
      const orders = ordersRaw ? JSON.parse(ordersRaw) : [];
      const savedOrder = {
        orderId,
        email,
        items: items.map(i => ({
          id: i._id,
          name: i.name,
          image: i.images?.[0]?.url || i.imageUrl || '',
          price: i.price,
          quantity: i.quantity || 1,
        })),
        createdAt: new Date().toISOString()
      };
      localStorage.setItem('orders', JSON.stringify([savedOrder, ...orders]));
  
      toast.success('Order placed successfully');
  
      // Pass details so success page can email without refetch
      navigate(`/order-success/${orderId}`, {
        state: {
          email,
          items: savedOrder.items.map(i => ({ name: i.name, image: i.image })),
          address: null,
        }
      });
  
      // Clear cart AFTER navigate to prevent empty-state flashes
      clear();
    } catch (e) {
      toast.error('Unable to complete checkout');
    }
  };

  return (
    <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <h1 className="text-3xl font-bold mb-6">Your Cart</h1>

      {items.length === 0 ? (
        <div className="bg-white rounded-xl p-8 text-center shadow">
          <p className="text-gray-600 mb-4">Your cart is empty.</p>
          <Link to="/" className="text-yellow-700 font-semibold hover:underline">Continue shopping</Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 space-y-4">
            {items.map(item => (
              <div key={item._id} className="bg-white rounded-xl p-4 shadow flex items-center gap-4">
                <img
                  src={item.images?.[0]?.url || 'https://via.placeholder.com/80'}
                  alt={item.name}
                  className="w-20 h-20 object-cover rounded"
                />
                <div className="flex-1">
                  <h3 className="font-semibold text-gray-900">{item.name}</h3>
                  <p className="text-gray-600 text-sm">Qty: {item.quantity || 1}</p>
                </div>
                <div className="text-right">
                  <p className="font-bold text-yellow-700">${(item.price || 0).toLocaleString()}</p>
                  <button
                    onClick={() => removeItem(item._id)}
                    className="text-sm text-red-600 hover:underline mt-1"
                  >
                    Remove
                  </button>
                </div>
              </div>
            ))}
          </div>
          <div className="bg-white rounded-xl p-6 shadow h-fit">
            <h2 className="text-xl font-semibold mb-4">Summary</h2>
            <div className="flex justify-between text-gray-700 mb-2">
              <span>Items</span>
              <span>{totalItems}</span>
            </div>
            <div className="flex justify-between text-gray-900 font-bold text-lg">
              <span>Total</span>
              <span>${totalPrice.toLocaleString()}</span>
            </div>
            <button onClick={handleCheckout} className="w-full mt-6 bg-yellow-600 text-white py-2 rounded-lg hover:bg-yellow-700">Checkout</button>
            <button onClick={clear} className="w-full mt-2 bg-gray-100 text-gray-800 py-2 rounded-lg hover:bg-gray-200">Clear Cart</button>
          </div>
        </div>
      )}
    </div>
  );
};

export default CartPage;


