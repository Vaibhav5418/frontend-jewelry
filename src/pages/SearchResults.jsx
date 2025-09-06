import React, { useState, useEffect } from 'react';
import { useSearchParams, Link } from 'react-router-dom';
import { Search, Filter, Grid, List, Star, Heart, ShoppingCart } from 'lucide-react';
import JewelryCard from '../components/JewelryCard';
import { useAuth } from '../contexts/AuthContext';
import toast from 'react-hot-toast';
import api from '../config/api';

const SearchResults = () => {
  const [searchParams] = useSearchParams();
  const { user } = useAuth();
  const [jewelry, setJewelry] = useState([]);
  const [filteredJewelry, setFilteredJewelry] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [viewMode, setViewMode] = useState('grid');
  const [showFilters, setShowFilters] = useState(false);
  
  const query = searchParams.get('q') || '';
  const category = searchParams.get('category') || '';

  // Filters state
  const [priceRange, setPriceRange] = useState([0, 10000]);
  const [selectedMaterials, setSelectedMaterials] = useState([]);
  const [selectedStones, setSelectedStones] = useState([]);
  const [selectedGenders, setSelectedGenders] = useState([]); // 'women' | 'men'
  const [sortBy, setSortBy] = useState('relevance');

  // Fetch from API with search/category and gender
  useEffect(() => {
    const fetchJewelry = async () => {
      try {
        setIsLoading(true);
        const genderParam = selectedGenders.length === 1 ? selectedGenders[0] : undefined;
        const response = await api.get('/jewelry', {
          params: {
            search: query || undefined,
            category: category || undefined,
            gender: genderParam,
          }
        });

        const items = response.data?.jewelry || [];
        setJewelry(items);
        setFilteredJewelry(items);
      } catch (error) {
        console.error('Failed to fetch jewelry', error);
        toast.error('Failed to load items');
        setJewelry([]);
        setFilteredJewelry([]);
      } finally {
        setIsLoading(false);
      }
    };

    fetchJewelry();
  }, [query, category, selectedGenders]);

  // Apply filters
  useEffect(() => {
    let filtered = [...jewelry];

    // Price filter
    filtered = filtered.filter(item => 
      item.price >= priceRange[0] && item.price <= priceRange[1]
    );

    // Gender filter
    if (selectedGenders.length > 0) {
      filtered = filtered.filter(item => 
        selectedGenders.includes((item.gender || '').toLowerCase())
      );
    }

    // Material filter
    if (selectedMaterials.length > 0) {
      filtered = filtered.filter(item => 
        selectedMaterials.includes(item.material)
      );
    }

    // Stone filter
    if (selectedStones.length > 0) {
      filtered = filtered.filter(item => 
        selectedStones.includes(item.stone)
      );
    }

    // Sort
    switch (sortBy) {
      case 'price-low':
        filtered.sort((a, b) => a.price - b.price);
        break;
      case 'price-high':
        filtered.sort((a, b) => b.price - a.price);
        break;
      case 'rating':
        filtered.sort((a, b) => b.rating - a.rating);
        break;
      case 'newest':
        filtered.sort((a, b) => b.id - a.id);
        break;
      default:
        // relevance - keep original order
        break;
    }

    setFilteredJewelry(filtered);
  }, [jewelry, priceRange, selectedMaterials, selectedStones, sortBy]);

  const handleMaterialToggle = (material) => {
    setSelectedMaterials(prev => 
      prev.includes(material) 
        ? prev.filter(m => m !== material)
        : [...prev, material]
    );
  };

  const handleStoneToggle = (stone) => {
    setSelectedStones(prev => 
      prev.includes(stone) 
        ? prev.filter(s => s !== stone)
        : [...prev, stone]
    );
  };

  const handleGenderToggle = (gender) => {
    setSelectedGenders(prev => 
      prev.includes(gender)
        ? prev.filter(g => g !== gender)
        : [...prev, gender]
    );
  };

  const clearFilters = () => {
    setPriceRange([0, 10000]);
    setSelectedMaterials([]);
    setSelectedStones([]);
    setSelectedGenders([]);
    setSortBy('relevance');
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="animate-spin rounded-full h-32 w-32 border-b-2 border-indigo-600"></div>
      </div>
    );
  }

  const materials = [...new Set(jewelry.map(item => item.material))];
  const stones = [...new Set(jewelry.map(item => item.stone))];
  const genders = ['women', 'men'];

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Search Header */}
        <div className="mb-8">
          <div className="flex items-center space-x-2 mb-4">
            <Search className="h-6 w-6 text-gray-400" />
            <h1 className="text-3xl font-bold text-gray-900">
              Search Results
            </h1>
          </div>
          
          {query && (
            <div className="flex items-center space-x-2 text-gray-600">
              <span>Searching for:</span>
              <span className="font-medium text-gray-900">"{query}"</span>
              {category && (
                <>
                  <span>in</span>
                  <span className="font-medium text-gray-900 capitalize">{category}</span>
                </>
              )}
            </div>
          )}
          
          <p className="text-gray-600 mt-2">
            {filteredJewelry.length} items found
          </p>
        </div>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Filters Sidebar */}
          <div className="lg:w-64">
            <div className="bg-white rounded-lg shadow p-6">
              <div className="flex items-center justify-between mb-4">
                <h3 className="text-lg font-semibold text-gray-900">Filters</h3>
                <button
                  onClick={() => setShowFilters(!showFilters)}
                  className="lg:hidden"
                >
                  <Filter className="h-5 w-5" />
                </button>
              </div>

              <div className={`lg:block ${showFilters ? 'block' : 'hidden'}`}>
                {/* Audience */}
                <div className="mb-6">
                  <h4 className="font-medium text-gray-900 mb-3">Audience</h4>
                  <div className="space-y-2">
                    {genders.map((g) => (
                      <label key={g} className="flex items-center capitalize">
                        <input
                          type="checkbox"
                          checked={selectedGenders.includes(g)}
                          onChange={() => handleGenderToggle(g)}
                          className="rounded border-gray-300 text-indigo-600 focus:ring-indigo-500"
                        />
                        <span className="ml-2 text-sm text-gray-700">{g}</span>
                      </label>
                    ))}
                  </div>
                </div>
                {/* Price Range */}
                <div className="mb-6">
                  <h4 className="font-medium text-gray-900 mb-3">Price Range</h4>
                  <div className="space-y-2">
                    <input
                      type="range"
                      min="0"
                      max="10000"
                      value={priceRange[1]}
                      onChange={(e) => setPriceRange([priceRange[0], parseInt(e.target.value)])}
                      className="w-full"
                    />
                    <div className="flex justify-between text-sm text-gray-600">
                      <span>${priceRange[0]}</span>
                      <span>${priceRange[1]}</span>
                    </div>
                  </div>
                </div>

                {/* Materials */}
                <div className="mb-6">
                  <h4 className="font-medium text-gray-900 mb-3">Materials</h4>
                  <div className="space-y-2">
                    {materials.map((material) => (
                      <label key={material} className="flex items-center">
                        <input
                          type="checkbox"
                          checked={selectedMaterials.includes(material)}
                          onChange={() => handleMaterialToggle(material)}
                          className="rounded border-gray-300 text-indigo-600 focus:ring-indigo-500"
                        />
                        <span className="ml-2 text-sm text-gray-700">{material}</span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Stones */}
                <div className="mb-6">
                  <h4 className="font-medium text-gray-900 mb-3">Stones</h4>
                  <div className="space-y-2">
                    {stones.map((stone) => (
                      <label key={stone} className="flex items-center">
                        <input
                          type="checkbox"
                          checked={selectedStones.includes(stone)}
                          onChange={() => handleStoneToggle(stone)}
                          className="rounded border-gray-300 text-indigo-600 focus:ring-indigo-500"
                        />
                        <span className="ml-2 text-sm text-gray-700">{stone}</span>
                      </label>
                    ))}
                  </div>
                </div>

                <button
                  onClick={clearFilters}
                  className="w-full text-sm text-indigo-600 hover:text-indigo-700 font-medium"
                >
                  Clear all filters
                </button>
              </div>
            </div>
          </div>

          {/* Main Content */}
          <div className="flex-1">
            {/* Toolbar */}
            <div className="bg-white rounded-lg shadow p-4 mb-6">
              <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                <div className="flex items-center space-x-4">
                  <span className="text-sm text-gray-700">Sort by:</span>
                  <select
                    value={sortBy}
                    onChange={(e) => setSortBy(e.target.value)}
                    className="border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
                  >
                    <option value="relevance">Relevance</option>
                    <option value="price-low">Price: Low to High</option>
                    <option value="price-high">Price: High to Low</option>
                    <option value="rating">Highest Rated</option>
                    <option value="newest">Newest</option>
                  </select>
                </div>

                <div className="flex items-center space-x-2">
                  <button
                    onClick={() => setViewMode('grid')}
                    className={`p-2 rounded-md ${
                      viewMode === 'grid' 
                        ? 'bg-indigo-100 text-indigo-600' 
                        : 'text-gray-400 hover:text-gray-600'
                    }`}
                  >
                    <Grid className="h-5 w-5" />
                  </button>
                  <button
                    onClick={() => setViewMode('list')}
                    className={`p-2 rounded-md ${
                      viewMode === 'list' 
                        ? 'bg-indigo-100 text-indigo-600' 
                        : 'text-gray-400 hover:text-gray-600'
                    }`}
                  >
                    <List className="h-5 w-5" />
                  </button>
                </div>
              </div>
            </div>

            {/* Results */}
            {filteredJewelry.length === 0 ? (
              <div className="text-center py-12">
                <Search className="mx-auto h-12 w-12 text-gray-400 mb-4" />
                <h3 className="text-lg font-medium text-gray-900 mb-2">No results found</h3>
                <p className="text-gray-500 mb-4">
                  Try adjusting your search terms or filters.
                </p>
                <Link
                  to="/"
                  className="inline-flex items-center px-4 py-2 border border-transparent shadow-sm text-sm font-medium rounded-md text-white bg-indigo-600 hover:bg-indigo-700"
                >
                  Browse All Jewelry
                </Link>
              </div>
            ) : (
              <div className={`grid gap-6 ${
                viewMode === 'grid' 
                  ? 'grid-cols-1 sm:grid-cols-2 lg:grid-cols-3' 
                  : 'grid-cols-1'
              }`}>
                {filteredJewelry.map((item) => (
                  <JewelryCard key={item.id} jewelry={item} viewMode={viewMode} />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default SearchResults;