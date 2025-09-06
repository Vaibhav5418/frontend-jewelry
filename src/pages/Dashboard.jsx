import React, { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { User, ShoppingBag, Heart, LogOut, Edit3, Check, X, Star } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useWishlist } from '../contexts/WishlistContext.jsx';

const Dashboard = () => {
  const { user, logout } = useAuth();
  const [activeTab, setActiveTab] = useState('profile');
  const [phoneNumber, setPhoneNumber] = useState(() => {
    // Load phone number from localStorage on component mount
    const savedPhone = localStorage.getItem('userPhoneNumber');
    return savedPhone || '';
  });
  const [isEditingPhone, setIsEditingPhone] = useState(false);

  const handleLogout = async () => {
    try {
      await logout();
    } catch (error) {
      console.error('Logout failed:', error);
    }
  };

  const handlePhoneSave = () => {
    setIsEditingPhone(false);
    // Save phone number to localStorage
    localStorage.setItem('userPhoneNumber', phoneNumber);
    // Here you can add logic to save phone number to backend if needed
  };

  const handlePhoneCancel = () => {
    setIsEditingPhone(false);
    setPhoneNumber(''); // Reset to empty if canceling
  };

  // Parse display name to get first and last name
  const getNames = () => {
    if (user?.displayName) {
      const names = user.displayName.split(' ');
      return {
        firstName: names[0] || '',
        lastName: names.slice(1).join(' ') || ''
      };
    }
    return { firstName: '', lastName: '' };
  };

  const { firstName, lastName } = getNames();
  const { items: wishlistItems, remove: removeWishlistItem } = useWishlist();

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
      <div className="max-w-7xl mx-auto py-8 px-4 sm:px-6 lg:px-8">
        {/* Header Section */}
        <div className="mb-8">
          <div className="bg-white/80 backdrop-blur-sm shadow-xl rounded-2xl border border-white/20">
            <div className="px-6 py-8 sm:px-8">
              <div className="flex flex-col sm:flex-row items-center space-y-4 sm:space-y-0 sm:space-x-6">
                <div className="relative group">
                  {user?.photoURL ? (
                    <div className="relative">
                      <img 
                        src={user.photoURL} 
                        alt="Profile" 
                        referrerPolicy="no-referrer"
                        className="h-20 w-20 rounded-full object-cover ring-4 ring-white shadow-lg transition-transform group-hover:scale-105"
                      />
                      <div className="absolute -bottom-1 -right-1 h-6 w-6 bg-green-400 rounded-full border-3 border-white"></div>
                    </div>
                  ) : (
                    <div className="h-20 w-20 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center ring-4 ring-white shadow-lg transition-transform group-hover:scale-105">
                      <User className="h-10 w-10 text-white" />
                      <div className="absolute -bottom-1 -right-1 h-6 w-6 bg-green-400 rounded-full border-3 border-white"></div>
                    </div>
                  )}
                </div>
                <div className="text-center sm:text-left flex-1">
                  <h1 className="text-3xl sm:text-4xl font-bold bg-gradient-to-r from-gray-900 via-indigo-800 to-purple-800 bg-clip-text text-transparent">
                    Welcome back, {firstName || 'User'}! ✨
                  </h1>
                  <p className="text-lg text-gray-600 mt-1">{user?.email}</p>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Main Content */}
        <div className="bg-white/80 backdrop-blur-sm shadow-xl rounded-2xl border border-white/20 overflow-hidden">
          {/* Navigation Tabs */}
          <div className="bg-gradient-to-r from-indigo-50 to-purple-50 border-b border-indigo-100">
            <nav className="px-6 sm:px-8">
              <div className="flex space-x-8 overflow-x-auto">
                {[
                  { id: 'profile', name: 'Profile', icon: User, color: 'indigo' },
                  { id: 'orders', name: 'Orders', icon: ShoppingBag, color: 'blue' },
                  { id: 'wishlist', name: 'Wishlist', icon: Heart, color: 'pink' },
                ].map((tab) => (
                  <button
                    key={tab.id}
                    onClick={() => setActiveTab(tab.id)}
                    className={`${
                      activeTab === tab.id
                        ? `border-${tab.color}-500 text-${tab.color}-700 bg-white/50`
                        : 'border-transparent text-gray-600 hover:text-gray-800 hover:border-gray-300'
                    } whitespace-nowrap py-4 px-1 border-b-3 font-semibold text-sm flex items-center space-x-2 transition-all duration-200 rounded-t-lg`}
                  >
                    <tab.icon className={`h-5 w-5 ${activeTab === tab.id ? `text-${tab.color}-600` : ''}`} />
                    <span>{tab.name}</span>
                  </button>
                ))}
              </div>
            </nav>
          </div>

          {/* Tab Content */}
          <div className="px-6 py-8 sm:px-8 min-h-96">
            {activeTab === 'profile' && (
              <div className="space-y-8">
                <div className="flex items-center space-x-3">
                  <User className="h-6 w-6 text-indigo-600" />
                  <h3 className="text-2xl font-bold text-gray-900">Personal Information</h3>
                </div>
                
                <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
                  {/* First Name */}
                  <div className="bg-gradient-to-br from-blue-50 to-indigo-50 p-6 rounded-xl border border-blue-100">
                    <label className="block text-sm font-semibold text-gray-700 mb-2">First Name</label>
                    <p className="text-lg font-medium text-gray-900">{firstName || 'Not provided'}</p>
                  </div>

                  {/* Last Name */}
                  <div className="bg-gradient-to-br from-purple-50 to-pink-50 p-6 rounded-xl border border-purple-100">
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Last Name</label>
                    <p className="text-lg font-medium text-gray-900">{lastName || 'Not provided'}</p>
                  </div>

                  {/* Email */}
                  <div className="bg-gradient-to-br from-green-50 to-emerald-50 p-6 rounded-xl border border-green-100">
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Email Address</label>
                    <p className="text-lg font-medium text-gray-900 break-words">{user?.email}</p>
                  </div>

                  {/* Phone */}
                  <div className="bg-gradient-to-br from-orange-50 to-amber-50 p-6 rounded-xl border border-orange-100">
                    <label className="block text-sm font-semibold text-gray-700 mb-2">Phone Number</label>
                    {isEditingPhone ? (
                      <div className="space-y-3">
                        <input
                          type="tel"
                          value={phoneNumber}
                          onChange={(e) => setPhoneNumber(e.target.value)}
                          placeholder="Enter phone number"
                          className="block w-full px-4 py-3 border-2 border-orange-200 rounded-lg shadow-sm focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition-all duration-200"
                        />
                        <div className="flex space-x-3">
                          <button
                            onClick={handlePhoneSave}
                            className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-lg text-white bg-green-600 hover:bg-green-700 focus:ring-2 focus:ring-green-500 transition-all duration-200"
                          >
                            <Check className="h-4 w-4 mr-1" />
                            Save
                          </button>
                          <button
                            onClick={handlePhoneCancel}
                            className="inline-flex items-center px-4 py-2 border-2 border-gray-300 text-sm font-medium rounded-lg text-gray-700 bg-white hover:bg-gray-50 focus:ring-2 focus:ring-gray-500 transition-all duration-200"
                          >
                            <X className="h-4 w-4 mr-1" />
                            Cancel
                          </button>
                        </div>
                      </div>
                    ) : (
                      <div className="flex items-center justify-between">
                        <p className="text-lg font-medium text-gray-900">
                          {phoneNumber || 'Not provided'}
                        </p>
                        <button
                          onClick={() => setIsEditingPhone(true)}
                          className="inline-flex items-center px-3 py-1 bg-orange-100 text-orange-700 hover:bg-orange-200 text-sm font-medium rounded-lg transition-all duration-200"
                        >
                          <Edit3 className="h-3 w-3 mr-1" />
                          {phoneNumber ? 'Edit' : 'Add'}
                        </button>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            )}

            {activeTab === 'orders' && (
              <div>
                <div className="flex items-center space-x-3 mb-8">
                  <ShoppingBag className="h-6 w-6 text-blue-600" />
                  <h3 className="text-2xl font-bold text-gray-900">Your Orders</h3>
                </div>
                
                {(() => {
                  let userEmail = user?.email || '';
                  let orders = [];
                  try {
                    const raw = localStorage.getItem('orders');
                    orders = raw ? JSON.parse(raw) : [];
                  } catch {
                    orders = [];
                  }
                  const myOrders = userEmail ? orders.filter(o => o.email === userEmail) : orders;

                  if (!myOrders.length) {
                    return (
                      <div className="text-center py-16">
                        <div className="mx-auto w-24 h-24 bg-gradient-to-br from-blue-100 to-indigo-100 rounded-full flex items-center justify-center mb-6">
                          <ShoppingBag className="h-12 w-12 text-blue-500" />
                        </div>
                        <h3 className="text-xl font-semibold text-gray-900 mb-2">No orders yet</h3>
                        <p className="text-gray-600 mb-8 max-w-md mx-auto">Start shopping to see your order history here. Discover amazing jewelry pieces!</p>
                        <Link
                          to="/"
                          className="inline-flex items-center px-8 py-3 border border-transparent text-base font-medium rounded-xl text-white bg-gradient-to-r from-blue-600 to-indigo-600 hover:from-blue-700 hover:to-indigo-700 focus:ring-4 focus:ring-blue-200 transition-all duration-200 transform hover:scale-105"
                        >
                          <ShoppingBag className="h-5 w-5 mr-2" />
                          Start Shopping
                        </Link>
                      </div>
                    );
                  }

                  return (
                    <div className="space-y-6">
                      {myOrders.map((o, index) => (
                        <div key={o.orderId} className="bg-gradient-to-r from-white to-blue-50 border-2 border-blue-100 rounded-xl p-6 hover:shadow-lg transition-all duration-300">
                          <div className="flex items-center justify-between mb-4">
                            <div>
                              <p className="text-sm font-semibold text-gray-600 mb-1">Order #{index + 1}</p>
                              <p className="font-mono text-lg font-bold text-blue-800 bg-blue-100 px-3 py-1 rounded-lg inline-block">{o.orderId}</p>
                            </div>
                            <div className="text-right">
                              <p className="text-sm text-gray-500">Order Date</p>
                              <p className="text-sm font-semibold text-gray-800">
                                {new Date(o.createdAt).toLocaleDateString()}
                              </p>
                              <p className="text-xs text-gray-500">
                                {new Date(o.createdAt).toLocaleTimeString()}
                              </p>
                            </div>
                          </div>
                          
                          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                            {o.items?.map((it, idx) => (
                              <div key={idx} className="flex items-center gap-4 bg-white rounded-lg p-4 border border-gray-100 hover:border-blue-200 transition-all duration-200">
                                <div className="relative">
                                  <img
                                    src={it.image || 'https://via.placeholder.com/64'}
                                    alt={it.name}
                                    className="w-16 h-16 object-cover rounded-lg shadow-md"
                                  />
                                  <div className="absolute -top-2 -right-2 bg-blue-500 text-white text-xs font-bold rounded-full w-6 h-6 flex items-center justify-center">
                                    {idx + 1}
                                  </div>
                                </div>
                                <div className="flex-1">
                                  <p className="font-semibold text-gray-900 text-sm line-clamp-2">{it.name}</p>
                                  <p className="text-blue-600 font-bold text-sm mt-1">${it.price || 'N/A'}</p>
                                </div>
                              </div>
                            ))}
                          </div>
                        </div>
                      ))}
                    </div>
                  );
                })()}
              </div>
            )}

            {activeTab === 'wishlist' && (
              <div>
                <div className="flex items-center space-x-3 mb-8">
                  <Heart className="h-6 w-6 text-pink-600" />
                  <h3 className="text-2xl font-bold text-gray-900">Your Wishlist</h3>
                </div>

                {(!wishlistItems || wishlistItems.length === 0) ? (
                  <div className="text-center py-16">
                    <div className="mx-auto w-24 h-24 bg-gradient-to-br from-pink-100 to-rose-100 rounded-full flex items-center justify-center mb-6">
                      <Heart className="h-12 w-12 text-pink-500" />
                    </div>
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">No items in wishlist</h3>
                    <p className="text-gray-600 mb-8 max-w-md mx-auto">Save your favorite jewelry pieces to your wishlist for easy access later.</p>
                    <Link
                      to="/"
                      className="inline-flex items-center px-8 py-3 border border-transparent text-base font-medium rounded-xl text-white bg-gradient-to-r from-pink-600 to-rose-600 hover:from-pink-700 hover:to-rose-700 focus:ring-4 focus:ring-pink-200 transition-all duration-200 transform hover:scale-105"
                    >
                      <Heart className="h-5 w-5 mr-2" />
                      Browse Jewelry
                    </Link>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                    {wishlistItems.map((item, index) => (
                      <div key={item._id} className="group bg-white rounded-xl border-2 border-gray-100 hover:border-pink-200 overflow-hidden transition-all duration-300 hover:shadow-xl transform hover:-translate-y-1">
                        <div className="relative">
                          <img
                            src={item.images?.[0]?.url || 'https://via.placeholder.com/300x300?text=No+Image'}
                            alt={item.name}
                            className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                          />
                          <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-sm rounded-full p-2">
                            <Heart className="h-5 w-5 text-pink-500 fill-current" />
                          </div>
                          <div className="absolute top-3 left-3 bg-pink-500 text-white text-xs font-bold px-2 py-1 rounded-full">
                            #{index + 1}
                          </div>
                        </div>
                        
                        <div className="p-5">
                          <div className="mb-3">
                            <h4 className="font-bold text-gray-900 text-lg line-clamp-2 mb-2">{item.name}</h4>
                            <div className="flex items-center space-x-2">
                              <p className="text-2xl font-bold text-amber-600">${(item.price || 0).toLocaleString()}</p>
                              <div className="flex items-center space-x-1">
                                {[...Array(5)].map((_, i) => (
                                  <Star key={i} className="h-4 w-4 text-yellow-400 fill-current" />
                                ))}
                              </div>
                            </div>
                          </div>
                          
                          <button
                            onClick={() => removeWishlistItem(item._id)}
                            className="w-full px-4 py-3 rounded-lg bg-red-50 text-red-600 hover:bg-red-100 font-semibold text-sm border border-red-200 hover:border-red-300 transition-all duration-200 flex items-center justify-center space-x-2"
                          >
                            <X className="h-4 w-4" />
                            <span>Remove from Wishlist</span>
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            )}
          </div>

          {/* Logout Section */}
          <div className="px-6 py-6 sm:px-8 border-t border-gray-200 bg-gradient-to-r from-red-50 to-pink-50">
            <div className="flex items-center justify-between">
              <div>
                <h4 className="text-sm font-semibold text-gray-900">Account Settings</h4>
                <p className="text-sm text-gray-600">Manage your account preferences</p>
              </div>
              <button
                onClick={handleLogout}
                className="inline-flex items-center px-6 py-3 border-2 border-red-200 text-sm font-semibold rounded-xl text-red-700 bg-white hover:bg-red-50 hover:border-red-300 focus:ring-4 focus:ring-red-100 transition-all duration-200"
              >
                <LogOut className="h-4 w-4 mr-2" />
                Logout Securely
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;