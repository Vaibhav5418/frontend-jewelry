import React from 'react';
import { Link } from 'react-router-dom';
import { useQuery } from 'react-query';
import { motion } from 'framer-motion';
import { 
  Sparkles, 
  Crown, 
  Gem, 
  Star,
  ArrowRight,
  ShoppingBag,
  Heart,
  ShoppingCart,
  Award,
  Shield,
  Truck
} from 'lucide-react';
import api from '../config/api';
import JewelryCard from '../components/JewelryCard';

const Home = () => {
  const { data: featuredJewelry, isLoading } = useQuery(
    'featuredJewelry',
    () => api.get('/jewelry/featured/items').then(res => res.data),
    { staleTime: 5 * 60 * 1000 }
  );

  const categories = [
    { name: 'Chain', path: '/category/chain', icon: Gem, description: 'Classic chains in many styles', color: 'from-rose-400 via-pink-500 to-fuchsia-500' },
    { name: 'Necklace', path: '/category/necklace', icon: Gem, description: 'Elegant necklaces for every look', color: 'from-blue-400 via-cyan-500 to-teal-500' },
    { name: 'Bangles', path: '/category/bangles', icon: Gem, description: 'Stylish bangles to stack', color: 'from-purple-400 via-violet-500 to-indigo-500' },
    { name: 'Bracelets', path: '/category/bracelets', icon: Gem, description: 'Charming bracelets for your wrist', color: 'from-emerald-400 via-green-500 to-teal-500' },
    { name: 'Nose Studs', path: '/category/nose-studs', icon: Gem, description: 'Delicate nose studs', color: 'from-amber-400 via-yellow-500 to-orange-500' },
    { name: 'Rings', path: '/category/rings', icon: Gem, description: 'Rings for every occasion', color: 'from-sky-400 via-blue-500 to-indigo-500' },
    { name: 'Earrings', path: '/category/earrings', icon: Gem, description: 'Beautiful earrings for daily wear', color: 'from-pink-400 via-rose-500 to-red-500' },
    { name: 'Jhumka', path: '/category/jhumka', icon: Gem, description: 'Traditional jhumka styles', color: 'from-teal-400 via-cyan-500 to-blue-500' },
    { name: 'Locket', path: '/category/locket', icon: Gem, description: 'Timeless lockets', color: 'from-indigo-400 via-purple-500 to-pink-500' },
    { name: 'Kada', path: '/category/kada', icon: Gem, description: 'Bold kada designs', color: 'from-red-400 via-orange-500 to-yellow-500' },
    { name: 'Payal', path: '/category/payal', icon: Gem, description: 'Graceful anklets (payal)', color: 'from-lime-400 via-green-500 to-emerald-500' },
  ];

  const materials = [
    {
      name: 'Gold',
      path: '/category/gold',
      description: 'Luxurious gold jewelry',
      image: 'https://images.unsplash.com/photo-1611591437281-460bfbe1220a?w=400&h=300&fit=crop'
    },
    {
      name: 'Silver',
      path: '/category/silver',
      description: 'Elegant silver jewelry',
      image: 'https://images.unsplash.com/photo-1605100804763-247f67b3557e?w=400&h=300&fit=crop'
    }
  ];

  const features = [
    { icon: Award, title: 'Premium Quality', desc: 'Certified authentic materials' },
    { icon: Shield, title: 'Lifetime Warranty', desc: 'Complete protection coverage' },
    { icon: Truck, title: 'Free Shipping', desc: 'On orders over $200' }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-slate-50">
      {/* Hero Section with Enhanced Design */}
      <section className="relative min-h-screen flex items-center overflow-hidden">
        {/* Animated Background */}
        <div className="absolute inset-0 bg-gradient-to-br from-yellow-400 via-orange-400 to-rose-500"></div>
        <div className="absolute inset-0 bg-gradient-to-tl from-purple-600/20 via-transparent to-blue-600/20"></div>
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-1/4 left-1/4 w-96 h-96 bg-white rounded-full blur-3xl animate-pulse"></div>
          <div className="absolute bottom-1/4 right-1/4 w-64 h-64 bg-yellow-200 rounded-full blur-2xl animate-bounce"></div>
        </div>

        {/* Floating Elements */}
        <div className="absolute top-20 left-20">
          <Sparkles className="w-8 h-8 text-white/40 animate-pulse" />
        </div>
        <div className="absolute top-32 right-32">
          <Crown className="w-6 h-6 text-white/30 animate-bounce" />
        </div>
        <div className="absolute bottom-40 left-16">
          <Star className="w-7 h-7 text-yellow-200/50 animate-spin" />
        </div>


        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 z-10">
          <div className="text-center">
            <motion.div
              initial={{ opacity: 0, scale: 0.5 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8 }}
              className="mb-6"
            >
              <Gem className="w-16 h-16 mx-auto text-white/80 mb-4" />
            </motion.div>
            
            <motion.h1 
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="text-5xl md:text-7xl font-bold mb-6 text-white"
            >
              Discover
              <span className="block bg-gradient-to-r from-yellow-200 to-orange-200 bg-clip-text text-transparent">
                Exquisite Jewelry
              </span>
              <span className="block text-4xl md:text-5xl font-light mt-2 text-white/90">
                Collection
              </span>
            </motion.h1>
            
            <motion.p 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.4 }}
              className="text-xl md:text-2xl mb-12 max-w-4xl mx-auto text-white/90 leading-relaxed"
            >
              From timeless classics to modern designs, explore our curated collection 
              <span className="block mt-2">of fine jewelry crafted with passion and precision</span>
            </motion.p>
            
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.6 }}
              className="flex flex-col sm:flex-row gap-6 justify-center"
            >
              <Link
                to="/category/rings"
                className="group relative bg-white text-gray-900 px-10 py-4 rounded-2xl font-bold hover:bg-gray-50 transition-all duration-300 flex items-center justify-center shadow-2xl hover:shadow-3xl transform hover:-translate-y-1"
              >
                <ShoppingBag className="w-5 h-5 mr-3 group-hover:scale-110 transition-transform" />
                Shop Now
                <div className="absolute inset-0 rounded-2xl bg-gradient-to-r from-yellow-400/20 to-rose-400/20 opacity-0 group-hover:opacity-100 transition-opacity"></div>
              </Link>
            </motion.div>

            {/* Trust Indicators */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8, delay: 0.8 }}
              className="flex flex-wrap justify-center gap-8 mt-16 text-white/80"
            >
              {features.map((feature, index) => (
                <div key={index} className="flex items-center gap-3 backdrop-blur-sm bg-white/10 rounded-full px-6 py-3">
                  <feature.icon className="w-5 h-5" />
                  <span className="font-medium">{feature.title}</span>
                </div>
              ))}
            </motion.div>
          </div>
        </div>

        {/* Scroll Indicator */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2 text-white/60 animate-bounce">
          <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center">
            <div className="w-1 h-3 bg-white/50 rounded-full mt-2 animate-pulse"></div>
          </div>
        </div>
      </section>

      {/* For Women / For Men Section with Enhanced Cards */}
      <section className="py-20 bg-gradient-to-b from-gray-50 to-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-gray-800 to-gray-600 bg-clip-text text-transparent mb-6">
              Shop by Audience
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
              Discover pieces curated specially for women and men
            </p>
          </motion.div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            <motion.div
              initial={{ opacity: 0, x: -50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="group"
            >
              <Link to="/category/women">
                <div className="relative h-80 rounded-3xl overflow-hidden shadow-2xl group-hover:shadow-3xl transition-all duration-500">
                  <img
                    src="https://images.unsplash.com/photo-1519741497674-611481863552?w=1200&h=800&fit=crop"
                    alt="For Women"
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent group-hover:from-black/40 transition-all duration-300" />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-center text-white transform group-hover:-translate-y-2 transition-transform duration-300">
                      <h3 className="text-4xl font-bold mb-3">For Women</h3>
                      <p className="text-lg opacity-90 mb-4">Elegant, timeless, and expressive</p>
                      <div className="w-20 h-1 bg-white/60 mx-auto rounded-full"></div>
                    </div>
                  </div>
                  <div className="absolute top-6 right-6 bg-white/20 backdrop-blur-sm rounded-full p-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <ArrowRight className="w-5 h-5 text-white" />
                  </div>
                </div>
              </Link>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 50 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="group"
            >
              <Link to="/category/men">
                <div className="relative h-80 rounded-3xl overflow-hidden shadow-2xl group-hover:shadow-3xl transition-all duration-500">
                  <img
                    src="https://images.unsplash.com/photo-1520975922136-c1e63b469a2d?w=1200&h=800&fit=crop"
                    alt="For Men"
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent group-hover:from-black/40 transition-all duration-300" />
                  <div className="absolute inset-0 flex items-center justify-center">
                    <div className="text-center text-white transform group-hover:-translate-y-2 transition-transform duration-300">
                      <h3 className="text-4xl font-bold mb-3">For Men</h3>
                      <p className="text-lg opacity-90 mb-4">Bold, refined, and modern</p>
                      <div className="w-20 h-1 bg-white/60 mx-auto rounded-full"></div>
                    </div>
                  </div>
                  <div className="absolute top-6 right-6 bg-white/20 backdrop-blur-sm rounded-full p-3 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <ArrowRight className="w-5 h-5 text-white" />
                  </div>
                </div>
              </Link>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Enhanced Categories Section */}
      <section id="jewelry" className="py-20 bg-white relative">
        <div className="absolute inset-0 bg-gradient-to-br from-blue-50/30 via-transparent to-purple-50/30"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-gray-800 to-gray-600 bg-clip-text text-transparent mb-6">
              Explore by Category
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
              Find the perfect piece for every occasion and style preference
            </p>
          </motion.div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
            {categories.map((category, index) => (
              <motion.div
                key={category.name}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                whileHover={{ y: -8 }}
                className="group"
              >
                <Link to={category.path}>
                  <div className={`relative bg-gradient-to-br ${category.color} p-8 rounded-3xl text-white text-center shadow-xl group-hover:shadow-2xl transition-all duration-500 overflow-hidden`}>
                    {/* Background Pattern */}
                    <div className="absolute inset-0 opacity-10">
                      <div className="absolute top-0 right-0 w-20 h-20 bg-white rounded-full -translate-y-10 translate-x-10"></div>
                      <div className="absolute bottom-0 left-0 w-16 h-16 bg-white rounded-full translate-y-8 -translate-x-8"></div>
                    </div>
                    
                    <div className="relative z-10">
                      <div className="mb-4 transform group-hover:scale-110 transition-transform duration-300">
                        <category.icon className="w-12 h-12 mx-auto" />
                      </div>
                      <h3 className="text-xl font-bold mb-3">{category.name}</h3>
                      <p className="text-sm opacity-90 leading-relaxed">{category.description}</p>
                    </div>
                    
                    {/* Hover Effect */}
                    <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity duration-300 rounded-3xl"></div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Enhanced Materials Section */}
      <section className="py-20 bg-gradient-to-br from-gray-50 via-white to-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-gray-800 to-gray-600 bg-clip-text text-transparent mb-6">
              Premium Materials
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
              Choose from our selection of high-quality materials
            </p>
          </motion.div>
          
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
            {materials.map((material, index) => (
              <motion.div
                key={material.name}
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8, delay: index * 0.2 }}
                whileHover={{ y: -5 }}
                className="group"
              >
                <Link to={material.path}>
                  <div className="relative bg-white rounded-3xl overflow-hidden shadow-2xl group-hover:shadow-3xl transition-all duration-500">
                    <div className="relative h-80 overflow-hidden">
                      <img
                        src={material.image}
                        alt={material.name}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent"></div>
                      
                      {/* Content Overlay */}
                      <div className="absolute inset-0 flex items-end">
                        <div className="p-8 text-white w-full">
                          <h3 className="text-3xl font-bold mb-3 transform group-hover:-translate-y-2 transition-transform duration-300">
                            {material.name}
                          </h3>
                          <p className="text-lg opacity-90 mb-4 transform group-hover:-translate-y-2 transition-transform duration-300 delay-75">
                            {material.description}
                          </p>
                          <div className="w-16 h-1 bg-white/60 rounded-full transform group-hover:w-24 transition-all duration-300 delay-100"></div>
                        </div>
                      </div>
                      
                      {/* Hover Icon */}
                      <div className="absolute top-6 right-6 bg-white/20 backdrop-blur-sm rounded-full p-3 opacity-0 group-hover:opacity-100 transition-all duration-300 transform translate-x-4 group-hover:translate-x-0">
                        <ArrowRight className="w-5 h-5 text-white" />
                      </div>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Enhanced Featured Jewelry Section */}
      <section className="py-20 bg-white relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-yellow-50/50 via-transparent to-rose-50/50"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl md:text-5xl font-bold bg-gradient-to-r from-gray-800 to-gray-600 bg-clip-text text-transparent mb-6">
              Featured Collection
            </h2>
            <p className="text-xl text-gray-600 max-w-2xl mx-auto leading-relaxed">
              Discover our handpicked selection of the finest jewelry pieces
            </p>
          </motion.div>
          
          {isLoading ? (
            <div className="flex justify-center">
              <div className="relative">
                <div className="animate-spin rounded-full h-16 w-16 border-4 border-gray-200 border-t-yellow-600"></div>
                <div className="absolute inset-0 rounded-full bg-gradient-to-r from-yellow-400 to-rose-400 opacity-20 animate-pulse"></div>
              </div>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
              {featuredJewelry?.map((item, index) => (
                <motion.div
                  key={item._id}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, delay: index * 0.1 }}
                  whileHover={{ y: -5 }}
                >
                  <JewelryCard jewelry={item} />
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </section>

    </div>
  );
};

export default Home;