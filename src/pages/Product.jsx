import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { motion } from 'framer-motion';
import { useAuth } from '../context/AuthContext';
import Button from '../components/common/Button';

const Product = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const { currentUser } = useAuth();
  
  const [game, setGame] = useState(null);
  const [loading, setLoading] = useState(true);
  const [selectedEdition, setSelectedEdition] = useState('standard');
  const [selectedRegion, setSelectedRegion] = useState('global');
  const [quantity, setQuantity] = useState(1);

  // Mock game data
  useEffect(() => {
    const mockGame = {
      id: parseInt(id) || 1,
      title: 'Cyberpunk 2077',
      developer: 'CD Projekt RED',
      description: 'Cyberpunk 2077 is an open-world, action-adventure story set in Night City, a megalopolis obsessed with power, glamour and body modification. You play as V, a mercenary outlaw going after a one-of-a-kind implant that is the key to immortality.',
      longDescription: 'Cyberpunk 2077 is an open-world, action-adventure story set in Night City, a megalopolis obsessed with power, glamour and body modification. You play as V, a mercenary outlaw going after a one-of-a-kind implant that is the key to immortality.',
      price: 29.99,
      originalPrice: 59.99,
      discount: 50,
      rating: 4.5,
      reviewCount: 1247,
      platforms: ['PC', 'PlayStation', 'Xbox'],
      category: 'RPG',
      genre: 'RPG',
      releaseDate: '2020-12-10',
      image: '/api/placeholder/600/800',
      screenshots: [
        '/api/placeholder/600/400',
        '/api/placeholder/600/400',
        '/api/placeholder/600/400'
      ],
      editions: {
        standard: { name: 'Standard Edition', price: 29.99, originalPrice: 59.99 },
        deluxe: { name: 'Deluxe Edition', price: 39.99, originalPrice: 79.99 },
        ultimate: { name: 'Ultimate Edition', price: 49.99, originalPrice: 99.99 }
      },
      regions: {
        global: 'Global',
        eu: 'Europe',
        mena: 'MENA'
      },
      systemRequirements: {
        minimum: {
          os: 'Windows 10 64-bit',
          processor: 'Intel Core i5-3570K or AMD FX-8310',
          memory: '8 GB RAM',
          graphics: 'NVIDIA GeForce GTX 780 or AMD RX 470',
          storage: '70 GB'
        },
        recommended: {
          os: 'Windows 10 64-bit',
          processor: 'Intel Core i7-4790 or AMD Ryzen 3 3200G',
          memory: '12 GB RAM',
          graphics: 'NVIDIA GeForce GTX 1060 or AMD RX 590',
          storage: '70 GB'
        }
      }
    };

    setTimeout(() => {
      setGame(mockGame);
      setLoading(false);
    }, 1000);
  }, [id]);

  const handleAddToCart = () => {
    // Add to cart logic here
    console.log('Adding to cart:', {
      gameId: game.id,
      edition: selectedEdition,
      region: selectedRegion,
      quantity
    });
    // Navigate to checkout or show success message
  };

  const handleBuyNow = () => {
    handleAddToCart();
    navigate('/checkout');
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-secondary-900 flex items-center justify-center">
        <div className="text-center">
          <div className="loading-spinner mx-auto mb-4"></div>
          <p className="text-soft-white">Loading game details...</p>
        </div>
      </div>
    );
  }

  if (!game) {
    return (
      <div className="min-h-screen bg-secondary-900 flex items-center justify-center">
        <div className="text-center">
          <div className="text-6xl mb-4">🎮</div>
          <h2 className="text-2xl font-semibold text-soft-white mb-4">Game Not Found</h2>
          <Button onClick={() => navigate('/browse')}>Browse Games</Button>
        </div>
      </div>
    );
  }

  const currentEdition = game.editions[selectedEdition];
  const currentRegion = game.regions[selectedRegion];

  return (
    <div className="min-h-screen bg-secondary-900">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Breadcrumb */}
        <nav className="mb-8">
          <div className="flex items-center space-x-2 text-secondary-400">
            <button onClick={() => navigate('/')} className="hover:text-accent transition-colors">
              Home
            </button>
            <span>/</span>
            <button onClick={() => navigate('/browse')} className="hover:text-accent transition-colors">
              Games
            </button>
            <span>/</span>
            <span className="text-soft-white">{game.title}</span>
          </div>
        </nav>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {/* Left Column - Images */}
          <div>
            {/* Main Image */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              className="mb-6"
            >
              <img
                src={game.image}
                alt={game.title}
                className="w-full aspect-[3/4] object-cover rounded-xl"
              />
            </motion.div>

            {/* Screenshots */}
            <div className="grid grid-cols-3 gap-4">
              {game.screenshots.map((screenshot, index) => (
                <motion.img
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: index * 0.1 }}
                  src={screenshot}
                  alt={`${game.title} screenshot ${index + 1}`}
                  className="w-full aspect-video object-cover rounded-lg cursor-pointer hover:opacity-80 transition-opacity"
                />
              ))}
            </div>
          </div>

          {/* Right Column - Game Info */}
          <div>
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
            >
              {/* Category */}
              <div className="text-accent font-medium mb-2 uppercase tracking-wide">
                {game.category}
              </div>

              {/* Title */}
              <h1 className="text-4xl font-heading font-bold text-soft-white mb-4">
                {game.title}
              </h1>

              {/* Developer */}
              <p className="text-secondary-400 text-lg mb-6">
                by {game.developer}
              </p>

              {/* Rating */}
              <div className="flex items-center space-x-4 mb-6">
                <div className="flex items-center space-x-1">
                  <div className="flex space-x-1">
                    {[...Array(5)].map((_, i) => (
                      <svg
                        key={i}
                        className={`w-5 h-5 ${
                          i < Math.floor(game.rating) ? 'text-yellow-400 fill-current' : 'text-gray-400'
                        }`}
                        viewBox="0 0 20 20"
                      >
                        <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z"/>
                      </svg>
                    ))}
                  </div>
                  <span className="text-soft-white font-medium">{game.rating}</span>
                </div>
                <span className="text-secondary-400">({game.reviewCount.toLocaleString()} reviews)</span>
              </div>

              {/* Platforms */}
              <div className="flex flex-wrap gap-2 mb-6">
                {game.platforms.map((platform) => (
                  <span
                    key={platform}
                    className="bg-secondary-700 text-soft-white px-3 py-1 rounded-full text-sm"
                  >
                    {platform}
                  </span>
                ))}
              </div>

              {/* Price */}
              <div className="flex items-center space-x-4 mb-8">
                <span className="text-3xl font-bold text-accent">
                  ${currentEdition.price.toFixed(2)}
                </span>
                {currentEdition.originalPrice > currentEdition.price && (
                  <span className="text-xl text-secondary-500 line-through">
                    ${currentEdition.originalPrice.toFixed(2)}
                  </span>
                )}
                <span className="text-secondary-400">DZD</span>
              </div>

              {/* Edition Selection */}
              <div className="mb-6">
                <h3 className="text-lg font-semibold text-soft-white mb-3">Edition</h3>
                <div className="grid grid-cols-1 gap-2">
                  {Object.entries(game.editions).map(([key, edition]) => (
                    <label key={key} className="flex items-center p-3 rounded-lg border border-secondary-700 hover:border-accent transition-colors cursor-pointer">
                      <input
                        type="radio"
                        name="edition"
                        value={key}
                        checked={selectedEdition === key}
                        onChange={(e) => setSelectedEdition(e.target.value)}
                        className="mr-3 text-accent focus:ring-accent"
                      />
                      <div className="flex-1">
                        <div className="text-soft-white font-medium">{edition.name}</div>
                        <div className="text-secondary-400">${edition.price}</div>
                      </div>
                    </label>
                  ))}
                </div>
              </div>

              {/* Region Selection */}
              <div className="mb-6">
                <h3 className="text-lg font-semibold text-soft-white mb-3">Region</h3>
                <select
                  value={selectedRegion}
                  onChange={(e) => setSelectedRegion(e.target.value)}
                  className="search-input w-full"
                >
                  {Object.entries(game.regions).map(([key, region]) => (
                    <option key={key} value={key} className="bg-secondary-800">
                      {region}
                    </option>
                  ))}
                </select>
              </div>

              {/* Quantity */}
              <div className="mb-8">
                <h3 className="text-lg font-semibold text-soft-white mb-3">Quantity</h3>
                <div className="flex items-center space-x-4">
                  <button
                    onClick={() => setQuantity(Math.max(1, quantity - 1))}
                    className="w-10 h-10 bg-secondary-700 text-soft-white rounded-lg hover:bg-secondary-600 transition-colors"
                  >
                    -
                  </button>
                  <span className="text-soft-white font-medium text-lg w-12 text-center">
                    {quantity}
                  </span>
                  <button
                    onClick={() => setQuantity(quantity + 1)}
                    className="w-10 h-10 bg-secondary-700 text-soft-white rounded-lg hover:bg-secondary-600 transition-colors"
                  >
                    +
                  </button>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row gap-4 mb-8">
                <Button
                  variant="accent"
                  size="lg"
                  onClick={handleBuyNow}
                  className="flex-1"
                >
                  Buy Now
                </Button>
                <Button
                  variant="outline"
                  size="lg"
                  onClick={handleAddToCart}
                  className="flex-1"
                >
                  Add to Cart
                </Button>
              </div>

              {/* Activation Guide */}
              <div className="glass-card p-6">
                <h3 className="text-lg font-semibold text-soft-white mb-3">How to Activate</h3>
                <ol className="text-secondary-300 space-y-2 text-sm">
                  <li>1. Purchase the game and receive your key via email</li>
                  <li>2. Download the appropriate platform (Steam, Epic Games, etc.)</li>
                  <li>3. Create an account or log in to your existing account</li>
                  <li>4. Navigate to the "Activate Product" or "Redeem Code" section</li>
                  <li>5. Enter your game key and follow the instructions</li>
                  <li>6. Download and enjoy your game!</li>
                </ol>
              </div>
            </motion.div>
          </div>
        </div>

        {/* Description */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="mt-16"
        >
          <h2 className="text-2xl font-heading font-bold text-soft-white mb-6">About This Game</h2>
          <div className="glass-card p-8">
            <p className="text-secondary-300 leading-relaxed text-lg">
              {game.longDescription}
            </p>
          </div>
        </motion.div>

        {/* System Requirements */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="mt-12"
        >
          <h2 className="text-2xl font-heading font-bold text-soft-white mb-6">System Requirements</h2>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="glass-card p-6">
              <h3 className="text-lg font-semibold text-soft-white mb-4">Minimum</h3>
              <div className="space-y-2 text-secondary-300">
                <div><strong>OS:</strong> {game.systemRequirements.minimum.os}</div>
                <div><strong>Processor:</strong> {game.systemRequirements.minimum.processor}</div>
                <div><strong>Memory:</strong> {game.systemRequirements.minimum.memory}</div>
                <div><strong>Graphics:</strong> {game.systemRequirements.minimum.graphics}</div>
                <div><strong>Storage:</strong> {game.systemRequirements.minimum.storage}</div>
              </div>
            </div>
            <div className="glass-card p-6">
              <h3 className="text-lg font-semibold text-soft-white mb-4">Recommended</h3>
              <div className="space-y-2 text-secondary-300">
                <div><strong>OS:</strong> {game.systemRequirements.recommended.os}</div>
                <div><strong>Processor:</strong> {game.systemRequirements.recommended.processor}</div>
                <div><strong>Memory:</strong> {game.systemRequirements.recommended.memory}</div>
                <div><strong>Graphics:</strong> {game.systemRequirements.recommended.graphics}</div>
                <div><strong>Storage:</strong> {game.systemRequirements.recommended.storage}</div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Product;