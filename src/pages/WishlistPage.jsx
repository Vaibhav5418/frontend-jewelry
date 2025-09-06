import React from 'react';
import { Link } from 'react-router-dom';
import { useWishlist } from '../contexts/WishlistContext.jsx';

const WishlistPage = () => {
  const { items, remove, clear } = useWishlist();

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-10">
      <h1 className="text-3xl font-bold mb-6">Your Wishlist</h1>

      {items.length === 0 ? (
        <div className="bg-white rounded-xl p-8 text-center shadow">
          <p className="text-gray-600 mb-4">Your wishlist is empty.</p>
          <Link to="/" className="text-yellow-700 font-semibold hover:underline">Browse products</Link>
        </div>
      ) : (
        <>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {items.map(item => (
              <div key={item._id} className="bg-white rounded-xl p-4 shadow">
                <img
                  src={item.images?.[0]?.url || 'https://via.placeholder.com/300x300?text=No+Image'}
                  alt={item.name}
                  className="w-full h-48 object-cover rounded"
                />
                <h3 className="mt-3 font-semibold text-gray-900 line-clamp-2">{item.name}</h3>
                <p className="text-yellow-700 font-bold">${(item.price || 0).toLocaleString()}</p>
                <div className="mt-3 flex gap-2">
                  <Link to={`/jewelry/${item._id}`} className="flex-1 py-2 rounded bg-gray-100 hover:bg-gray-200 text-center">View</Link>
                  <button onClick={() => remove(item._id)} className="px-3 py-2 rounded bg-red-50 text-red-600 hover:bg-red-100">Remove</button>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-6">
            <button onClick={clear} className="px-4 py-2 rounded bg-gray-100 hover:bg-gray-200">Clear wishlist</button>
          </div>
        </>
      )}
    </div>
  );
};

export default WishlistPage;


