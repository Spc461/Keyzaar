import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import ProductCard from './ProductCard';

const GameGrid = ({ games = [], title = "Browse Games", showFilters = true }) => {
  const [currentPage, setCurrentPage] = useState(1);
  const [sortBy, setSortBy] = useState('popularity');
  const [filterPlatform, setFilterPlatform] = useState('All');
  const [filterGenre, setFilterGenre] = useState('All');
  const [priceRange, setPriceRange] = useState([0, 100]);
  const [showSidebar, setShowSidebar] = useState(false);

  const gamesPerPage = 12;

  // Mock games data if none provided
  const mockGames = [
    {
      id: 1,
      title: 'Cyberpunk 2077',
      developer: 'CD Projekt RED',
      price: 29.99,
      originalPrice: 59.99,
      discount: 50,
      rating: 4.5,
      reviewCount: 1247,
      platforms: ['PC', 'PlayStation', 'Xbox'],
      image: '/api/placeholder/300/400',
      category: 'RPG',
      genre: 'RPG'
    },
    {
      id: 2,
      title: 'The Witcher 3: Wild Hunt',
      developer: 'CD Projekt RED',
      price: 19.99,
      originalPrice: 39.99,
      discount: 50,
      rating: 4.8,
      reviewCount: 2341,
      platforms: ['PC', 'PlayStation', 'Xbox', 'Nintendo'],
      image: '/api/placeholder/300/400',
      category: 'RPG',
      genre: 'RPG'
    },
    {
      id: 3,
      title: 'Call of Duty: Modern Warfare',
      developer: 'Infinity Ward',
      price: 44.99,
      originalPrice: 59.99,
      discount: 25,
      rating: 4.2,
      reviewCount: 856,
      platforms: ['PC', 'PlayStation', 'Xbox'],
      image: '/api/placeholder/300/400',
      category: 'FPS',
      genre: 'Action'
    },
    {
      id: 4,
      title: 'Assassin\'s Creed Valhalla',
      developer: 'Ubisoft',
      price: 34.99,
      originalPrice: 59.99,
      discount: 42,
      rating: 4.1,
      reviewCount: 642,
      platforms: ['PC', 'PlayStation', 'Xbox'],
      image: '/api/placeholder/300/400',
      category: 'Action',
      genre: 'Adventure'
    },
    {
      id: 5,
      title: 'FIFA 24',
      developer: 'EA Sports',
      price: 39.99,
      originalPrice: 69.99,
      discount: 43,
      rating: 3.9,
      reviewCount: 423,
      platforms: ['PC', 'PlayStation', 'Xbox'],
      image: '/api/placeholder/300/400',
      category: 'Sports',
      genre: 'Sports'
    },
    {
      id: 6,
      title: 'Minecraft',
      developer: 'Mojang Studios',
      price: 26.95,
      originalPrice: 26.95,
      discount: 0,
      rating: 4.7,
      reviewCount: 5672,
      platforms: ['PC', 'PlayStation', 'Xbox', 'Nintendo'],
      image: '/api/placeholder/300/400',
      category: 'Sandbox',
      genre: 'Adventure'
    },
    {
      id: 7,
      title: 'Red Dead Redemption 2',
      developer: 'Rockstar Games',
      price: 47.99,
      originalPrice: 59.99,
      discount: 20,
      rating: 4.9,
      reviewCount: 1876,
      platforms: ['PC', 'PlayStation', 'Xbox'],
      image: '/api/placeholder/300/400',
      category: 'Action',
      genre: 'Adventure'
    },
    {
      id: 8,
      title: 'God of War',
      developer: 'Santa Monica Studio',
      price: 19.99,
      originalPrice: 49.99,
      discount: 60,
      rating: 4.8,
      reviewCount: 1567,
      platforms: ['PC', 'PlayStation'],
      image: '/api/placeholder/300/400',
      category: 'Action',
      genre: 'Adventure'
    }
  ];

  const allGames = games.length > 0 ? games : mockGames;

  // Get unique platforms and genres for filters
  const platforms = useMemo(() => {
    const allPlatforms = allGames.flatMap(game => game.platforms);
    return ['All', ...Array.from(new Set(allPlatforms))];
  }, [allGames]);

  const genres = useMemo(() => {
    const allGenres = allGames.map(game => game.genre || game.category);
    return ['All', ...Array.from(new Set(allGenres))];
  }, [allGames]);

  // Filter and sort games
  const filteredAndSortedGames = useMemo(() => {
    let filtered = allGames.filter(game => {
      const platformMatch = filterPlatform === 'All' || game.platforms.includes(filterPlatform);
      const genreMatch = filterGenre === 'All' || (game.genre === filterGenre || game.category === filterGenre);
      const priceMatch = game.price >= priceRange[0] && game.price <= priceRange[1];
      
      return platformMatch && genreMatch && priceMatch;
    });

    // Sort games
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
      case 'discount':
        filtered.sort((a, b) => b.discount - a.discount);
        break;
      case 'popularity':
      default:
        filtered.sort((a, b) => b.reviewCount - a.reviewCount);
        break;
    }

    return filtered;
  }, [allGames, filterPlatform, filterGenre, priceRange, sortBy]);

  // Pagination
  const totalPages = Math.ceil(filteredAndSortedGames.length / gamesPerPage);
  const startIndex = (currentPage - 1) * gamesPerPage;
  const paginatedGames = filteredAndSortedGames.slice(startIndex, startIndex + gamesPerPage);

  const handlePageChange = (page) => {
    setCurrentPage(page);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const resetFilters = () => {
    setFilterPlatform('All');
    setFilterGenre('All');
    setPriceRange([0, 100]);
    setSortBy('popularity');
    setCurrentPage(1);
  };

  return (
    <div className="min-h-screen bg-secondary-900">
      {/* Header */}
      <div className="bg-secondary-800/50 border-b border-secondary-700">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="flex flex-col lg:flex-row lg:items-center lg:justify-between">
            <div className="mb-4 lg:mb-0">
              <h1 className="text-3xl font-heading font-bold text-soft-white mb-2">
                {title}
              </h1>
              <p className="text-secondary-400">
                {filteredAndSortedGames.length} games found
              </p>
            </div>

            {/* Mobile Filter Toggle */}
            <div className="flex items-center space-x-4">
              <button
                onClick={() => setShowSidebar(!showSidebar)}
                className="lg:hidden btn-secondary flex items-center space-x-2"
              >
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 4a1 1 0 011-1h16a1 1 0 011 1v2.586a1 1 0 01-.293.707l-6.414 6.414a1 1 0 00-.293.707V17l-4 4v-6.586a1 1 0 00-.293-.707L3.293 7.207A1 1 0 013 6.5V4z" />
                </svg>
                <span>Filters</span>
              </button>

              {/* Sort Dropdown */}
              <div className="relative">
                <select
                  value={sortBy}
                  onChange={(e) => setSortBy(e.target.value)}
                  className="search-input appearance-none pr-8"
                >
                  <option value="popularity">Most Popular</option>
                  <option value="newest">Newest</option>
                  <option value="price-low">Price: Low to High</option>
                  <option value="price-high">Price: High to Low</option>
                  <option value="rating">Highest Rated</option>
                  <option value="discount">Best Discount</option>
                </select>
                <div className="absolute inset-y-0 right-0 flex items-center pr-2 pointer-events-none">
                  <svg className="h-4 w-4 text-secondary-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                  </svg>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex flex-col lg:flex-row gap-8">
          {/* Sidebar Filters */}
          <AnimatePresence>
            {(showSidebar || window.innerWidth >= 1024) && (
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -20 }}
                className="lg:w-64 flex-shrink-0"
              >
                <div className="glass-card p-6 sticky top-24">
                  <div className="flex items-center justify-between mb-6">
                    <h3 className="text-lg font-semibold text-soft-white">Filters</h3>
                    <button
                      onClick={resetFilters}
                      className="text-accent text-sm hover:underline"
                    >
                      Reset
                    </button>
                  </div>

                  {/* Platform Filter */}
                  <div className="mb-6">
                    <h4 className="text-sm font-medium text-soft-white mb-3">Platform</h4>
                    <div className="space-y-2">
                      {platforms.map(platform => (
                        <label key={platform} className="flex items-center">
                          <input
                            type="radio"
                            name="platform"
                            value={platform}
                            checked={filterPlatform === platform}
                            onChange={(e) => setFilterPlatform(e.target.value)}
                            className="mr-3 text-accent focus:ring-accent"
                          />
                          <span className="text-secondary-300 text-sm">{platform}</span>
                        </label>
                      ))}
                    </div>
                  </div>

                  {/* Genre Filter */}
                  <div className="mb-6">
                    <h4 className="text-sm font-medium text-soft-white mb-3">Genre</h4>
                    <div className="space-y-2">
                      {genres.map(genre => (
                        <label key={genre} className="flex items-center">
                          <input
                            type="radio"
                            name="genre"
                            value={genre}
                            checked={filterGenre === genre}
                            onChange={(e) => setFilterGenre(e.target.value)}
                            className="mr-3 text-accent focus:ring-accent"
                          />
                          <span className="text-secondary-300 text-sm">{genre}</span>
                        </label>
                      ))}
                    </div>
                  </div>

                  {/* Price Range */}
                  <div className="mb-6">
                    <h4 className="text-sm font-medium text-soft-white mb-3">
                      Price Range: ${priceRange[0]} - ${priceRange[1]}
                    </h4>
                    <div className="space-y-3">
                      <input
                        type="range"
                        min="0"
                        max="100"
                        value={priceRange[0]}
                        onChange={(e) => setPriceRange([parseInt(e.target.value), priceRange[1]])}
                        className="w-full accent-accent"
                      />
                      <input
                        type="range"
                        min="0"
                        max="100"
                        value={priceRange[1]}
                        onChange={(e) => setPriceRange([priceRange[0], parseInt(e.target.value)])}
                        className="w-full accent-accent"
                      />
                    </div>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Games Grid */}
          <div className="flex-1">
            {paginatedGames.length > 0 ? (
              <>
                <motion.div
                  layout
                  className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
                >
                  <AnimatePresence>
                    {paginatedGames.map((game, index) => (
                      <motion.div
                        key={game.id}
                        layout
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -20 }}
                        transition={{ delay: index * 0.05 }}
                      >
                        <ProductCard game={game} />
                      </motion.div>
                    ))}
                  </AnimatePresence>
                </motion.div>

                {/* Pagination */}
                {totalPages > 1 && (
                  <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="mt-12 flex justify-center"
                  >
                    <div className="flex space-x-2">
                      {/* Previous Button */}
                      <button
                        onClick={() => handlePageChange(currentPage - 1)}
                        disabled={currentPage === 1}
                        className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                          currentPage === 1
                            ? 'bg-secondary-700 text-secondary-400 cursor-not-allowed'
                            : 'bg-secondary-700 text-soft-white hover:bg-accent hover:text-secondary-900'
                        }`}
                      >
                        Previous
                      </button>

                      {/* Page Numbers */}
                      {Array.from({ length: Math.min(5, totalPages) }, (_, i) => {
                        let pageNum;
                        if (totalPages <= 5) {
                          pageNum = i + 1;
                        } else if (currentPage <= 3) {
                          pageNum = i + 1;
                        } else if (currentPage >= totalPages - 2) {
                          pageNum = totalPages - 4 + i;
                        } else {
                          pageNum = currentPage - 2 + i;
                        }

                        return (
                          <button
                            key={pageNum}
                            onClick={() => handlePageChange(pageNum)}
                            className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                              currentPage === pageNum
                                ? 'bg-accent text-secondary-900'
                                : 'bg-secondary-700 text-soft-white hover:bg-accent hover:text-secondary-900'
                            }`}
                          >
                            {pageNum}
                          </button>
                        );
                      })}

                      {/* Next Button */}
                      <button
                        onClick={() => handlePageChange(currentPage + 1)}
                        disabled={currentPage === totalPages}
                        className={`px-4 py-2 rounded-lg font-medium transition-colors ${
                          currentPage === totalPages
                            ? 'bg-secondary-700 text-secondary-400 cursor-not-allowed'
                            : 'bg-secondary-700 text-soft-white hover:bg-accent hover:text-secondary-900'
                        }`}
                      >
                        Next
                      </button>
                    </div>
                  </motion.div>
                )}
              </>
            ) : (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="text-center py-16"
              >
                <div className="text-6xl mb-4">🎮</div>
                <h3 className="text-xl font-semibold text-soft-white mb-2">
                  No games found
                </h3>
                <p className="text-secondary-400 mb-6">
                  Try adjusting your filters to find more games.
                </p>
                <button
                  onClick={resetFilters}
                  className="glow-button"
                >
                  Reset Filters
                </button>
              </motion.div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default GameGrid;