import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { 
  Search, 
  ShoppingBag, 
  Menu, 
  X, 
  User, 
  LogOut,
  Crown,
  Gem,
  Heart,
  ShoppingCart
} from 'lucide-react';

const Navbar = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');

  const handleSearch = (e) => {
    e.preventDefault();
    if (searchQuery.trim()) {
      navigate(`/search?q=${encodeURIComponent(searchQuery.trim())}`);
      setSearchQuery('');
      setIsMenuOpen(false);
    }
  };

  const handleLogout = async () => {
    await logout();
    navigate('/');
    setIsMenuOpen(false);
  };

  const categories = [
    { name: 'Jewelry', path: '/#jewelry', icon: Gem },
  ];

  const jewelryCategories = [
    { name: 'Chain', path: '/category/chain', icon: Gem },
    { name: 'Necklace', path: '/category/necklace', icon: Gem },
    { name: 'Bangles', path: '/category/bangles', icon: Gem },
    { name: 'Bracelets', path: '/category/bracelets', icon: Gem },
    { name: 'Nose Studs', path: '/category/nose-studs', icon: Gem },
    { name: 'Rings', path: '/category/rings', icon: Gem },
    { name: 'Earrings', path: '/category/earrings', icon: Gem },
    { name: 'Jhumka', path: '/category/jhumka', icon: Gem },
    { name: 'Locket', path: '/category/locket', icon: Gem },
    { name: 'Kada', path: '/category/kada', icon: Gem },
    { name: 'Payal', path: '/category/payal', icon: Gem },
  ];

  const firstColumnCategories = jewelryCategories.slice(0, 6);
  const secondColumnCategories = jewelryCategories.slice(6);

  return (
    <nav className="bg-white shadow-lg sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* Logo */}
          <Link to="/" className="flex items-center space-x-2">
            <div className="w-10 h-10 bg-gradient-to-r from-yellow-400 to-yellow-600 rounded-full flex items-center justify-center">
              <Gem className="w-6 h-6 text-white" />
            </div>
            <span className="text-2xl font-bold text-gray-800">JewelryHub</span>
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center space-x-8">
            <div className="relative group">
              <button className="text-gray-700 hover:text-yellow-600 px-3 py-2 rounded-md text-sm font-medium transition-colors inline-flex items-center">
                Jewelry
              </button>
              <div className="absolute left-1/2 -translate-x-1/2 mt-2 bg-white rounded-md shadow-2xl border border-gray-100 p-3 z-50 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
                <div className="grid grid-cols-2 gap-x-4 gap-y-1 min-w-[28rem]">
                  <div>
                    {firstColumnCategories.map((item) => (
                      <Link
                        key={item.name}
                        to={item.path}
                        className="flex items-center px-2 py-2 text-sm text-gray-700 rounded hover:bg-gray-100 whitespace-nowrap"
                      >
                        <item.icon className="w-4 h-4 mr-2 text-yellow-600" />
                        {item.name}
                      </Link>
                    ))}
                  </div>
                  <div>
                    {secondColumnCategories.map((item) => (
                      <Link
                        key={item.name}
                        to={item.path}
                        className="flex items-center px-2 py-2 text-sm text-gray-700 rounded hover:bg-gray-100 whitespace-nowrap"
                      >
                        <item.icon className="w-4 h-4 mr-2 text-yellow-600" />
                        {item.name}
                      </Link>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Search Bar */}
          <div className="hidden md:flex flex-1 max-w-md mx-8">
            <form onSubmit={handleSearch} className="w-full">
              <div className="relative">
                <input
                  type="text"
                  placeholder="Search jewelry..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-yellow-500 focus:border-transparent"
                />
                <Search className="absolute left-3 top-2.5 h-5 w-5 text-gray-400" />
              </div>
            </form>
          </div>

          {/* User Menu */}
          <div className="hidden md:flex items-center space-x-4">
            {user ? (
              <div className="flex items-center space-x-4">
                {user.role === 'admin' || user.role === 'shop_owner' ? (
                  <Link
                    to="/admin"
                    className="bg-yellow-600 text-white px-4 py-2 rounded-lg hover:bg-yellow-700 transition-colors"
                  >
                    Admin Panel
                  </Link>
                ) : (
                  <>
                    <Link
                      to="/wishlist"
                      className="text-gray-700 hover:text-yellow-600 p-2 rounded-md transition-colors"
                      aria-label="Wishlist"
                      title="Wishlist"
                    >
                      <Heart className="w-5 h-5" />
                    </Link>
                    <Link
                      to="/cart"
                      className="text-gray-700 hover:text-yellow-600 p-2 rounded-md transition-colors"
                      aria-label="Cart"
                      title="Cart"
                    >
                      <ShoppingCart className="w-5 h-5" />
                    </Link>
                    <Link
                      to="/dashboard"
                      className="text-gray-700 hover:text-yellow-600 px-3 py-2 rounded-md text-sm font-medium transition-colors"
                    >
                      Dashboard
                    </Link>
                  </>
                )}
                <div className="relative group">
                  <button className="flex items-center space-x-2 text-gray-700 hover:text-yellow-600 transition-colors">
                    {user.photoURL ? (
                      <img
                        src={user.photoURL}
                        alt={user.displayName}
                        referrerPolicy="no-referrer"
                        className="w-8 h-8 rounded-full"
                      />
                    ) : (
                      <User className="w-8 h-8" />
                    )}
                    <span className="text-sm font-medium">{user.displayName}</span>
                  </button>
                  <div className="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg py-1 z-50 opacity-0 invisible group-hover:opacity-100 group-hover:visible transition-all duration-200">
                    <button
                      onClick={handleLogout}
                      className="flex items-center w-full px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                    >
                      <LogOut className="w-4 h-4 mr-2" />
                      Logout
                    </button>
                  </div>
                </div>
              </div>
            ) : (
              <div className="flex items-center space-x-4">
                <Link
                  to="/login"
                  className="bg-yellow-600 text-white px-4 py-2 rounded-lg hover:bg-yellow-700 transition-colors"
                >
                  Login with Google
                </Link>
              </div>
            )}
          </div>

          {/* Mobile menu button */}
          <div className="md:hidden">
            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="text-gray-700 hover:text-yellow-600"
            >
              {isMenuOpen ? (
                <X className="w-6 h-6" />
              ) : (
                <Menu className="w-6 h-6" />
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile menu */}
      {isMenuOpen && (
        <div className="md:hidden">
          <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3 bg-white border-t">
            {/* Mobile Search */}
            <form onSubmit={handleSearch} className="px-3 pb-3">
              <div className="relative">
                <input
                  type="text"
                  placeholder="Search jewelry..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-yellow-500 focus:border-transparent"
                />
                <Search className="absolute left-3 top-2.5 h-5 w-5 text-gray-400" />
              </div>
            </form>

            {/* Mobile Categories */}
            <div className="px-3 py-2">
              <div className="text-gray-900 font-medium mb-1">Jewelry</div>
              <div className="space-y-1">
                {jewelryCategories.map((item) => (
                  <Link
                    key={item.name}
                    to={item.path}
                    onClick={() => setIsMenuOpen(false)}
                    className="flex items-center text-gray-700 hover:text-yellow-600 px-2 py-2 rounded-md text-base font-medium"
                  >
                    <item.icon className="w-4 h-4 mr-2 text-yellow-600" />
                    {item.name}
                  </Link>
                ))}
              </div>
            </div>

            {/* Mobile User Menu */}
            {user ? (
              <div className="pt-4 border-t border-gray-200">
                <div className="flex items-center px-3 py-2">
                  {user.photoURL ? (
                    <img
                      src={user.photoURL}
                      alt={user.displayName}
                      referrerPolicy="no-referrer"
                      className="w-8 h-8 rounded-full mr-3"
                    />
                  ) : (
                    <User className="w-8 h-8 mr-3" />
                  )}
                  <span className="text-sm font-medium text-gray-700">
                    {user.displayName}
                  </span>
                </div>
                {user.role === 'admin' || user.role === 'shop_owner' ? (
                  <Link
                    to="/admin"
                    onClick={() => setIsMenuOpen(false)}
                    className="block px-3 py-2 text-base font-medium text-yellow-600 hover:text-yellow-700"
                  >
                    Admin Panel
                  </Link>
                ) : (
                  <>
                    <div className="flex items-center gap-2 px-3 py-2">
                      <Link
                        to="/wishlist"
                        onClick={() => setIsMenuOpen(false)}
                        className="text-gray-700 hover:text-yellow-600"
                        aria-label="Wishlist"
                        title="Wishlist"
                      >
                        <Heart className="w-5 h-5" />
                      </Link>
                      <Link
                        to="/cart"
                        onClick={() => setIsMenuOpen(false)}
                        className="text-gray-700 hover:text-yellow-600"
                        aria-label="Cart"
                        title="Cart"
                      >
                        <ShoppingCart className="w-5 h-5" />
                      </Link>
                      <Link
                        to="/dashboard"
                        onClick={() => setIsMenuOpen(false)}
                        className="ml-2 text-base font-medium text-gray-700 hover:text-yellow-600"
                      >
                        Dashboard
                      </Link>
                    </div>
                  </>
                )}
                <button
                  onClick={handleLogout}
                  className="flex items-center w-full px-3 py-2 text-base font-medium text-gray-700 hover:text-yellow-600"
                >
                  <LogOut className="w-4 h-4 mr-2" />
                  Logout
                </button>
              </div>
            ) : (
              <div className="pt-4 border-t border-gray-200 space-y-2">
                <Link
                  to="/login"
                  onClick={() => setIsMenuOpen(false)}
                  className="block px-3 py-2 text-base font-medium text-yellow-600 hover:text-yellow-700"
                >
                  Login with Google
                </Link>
              </div>
            )}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
