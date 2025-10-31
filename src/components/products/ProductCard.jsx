import React, { useState } from 'react'
import { Link } from 'react-router-dom'
import { motion } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import { useCart } from '../../context/CartContext'
import { PLATFORM_EMOJIS } from '../../utils/constants'

const ProductCard = ({ product }) => {
  const { t } = useTranslation()
  const { addToCart } = useCart()
  const [isWishlisted, setIsWishlisted] = useState(false)

  const handleAddToCart = (e) => {
    e.preventDefault()
    // Add the first variant to cart
    const defaultVariant = product.variants[0]
    addToCart(product, defaultVariant, 1)
  }

  const handleWishlist = (e) => {
    e.preventDefault()
    setIsWishlisted(!isWishlisted)
    // TODO: Implement wishlist logic
  }

  const lowestPrice = product.variants.reduce((min, v) =>
    v.price < min ? v.price : min,
    product.basePrice
  )

  const stars = Array(Math.floor(product.rating)).fill(0)
  const hasHalfStar = product.rating % 1 !== 0

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      whileHover={{ y: -10 }}
      className="bg-white rounded-xl overflow-hidden shadow-md hover:shadow-xl hover:glow-effect transition-all cursor-pointer"
    >
      {/* Image Container */}
      <Link to={`/products/${product.id}`} className="relative overflow-hidden h-60 bg-gray-200">
        <motion.img
          src={product.coverImage}
          alt={product.title}
          className="w-full h-full object-cover"
          whileHover={{ scale: 1.1 }}
          transition={{ duration: 0.3 }}
        />

        {/* Platform Badge */}
        <div className="absolute top-3 right-3 bg-primary text-white px-3 py-1 rounded-full text-sm font-bold flex items-center gap-1">
          <span>{PLATFORM_EMOJIS[product.platform]}</span>
          <span className="hidden sm:inline">{product.platform}</span>
        </div>

        {/* Featured Badge */}
        {product.featured && (
          <div className="absolute top-3 left-3 bg-accent text-secondary px-3 py-1 rounded-full text-xs font-bold">
            ⭐ Featured
          </div>
        )}

        {/* Stock Status */}
        {!product.inStock && (
          <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center">
            <span className="text-white text-lg font-bold">Out of Stock</span>
          </div>
        )}
      </Link>

      {/* Content */}
      <div className="p-4">
        {/* Title */}
        <Link to={`/products/${product.id}`}>
          <h3 className="text-sm font-bold text-secondary line-clamp-2 hover:text-primary transition-colors">
            {product.title}
          </h3>
        </Link>

        {/* Developer */}
        <p className="text-xs text-gray-500 mt-1">{product.developer}</p>

        {/* Genre Tag */}
        <div className="mt-2 flex flex-wrap gap-1">
          <span className="inline-block bg-gray-100 text-gray-700 text-xs px-2 py-1 rounded">
            {product.genre}
          </span>
        </div>

        {/* Rating */}
        <div className="flex items-center gap-2 mt-3">
          <div className="flex gap-0.5">
            {stars.map((_, i) => (
              <span key={i} className="text-yellow-400">★</span>
            ))}
            {hasHalfStar && <span className="text-yellow-400">⯨</span>}
          </div>
          <span className="text-xs text-gray-600">
            ({product.reviews})
          </span>
        </div>

        {/* Price */}
        <div className="mt-3 mb-3">
          <p className="text-xs text-gray-600">From</p>
          <p className="text-lg font-bold gradient-text">
            {lowestPrice.toLocaleString()} DZD
          </p>
        </div>

        {/* Editions Info */}
        {product.variants.length > 1 && (
          <p className="text-xs text-accent mb-3">
            {product.variants.length} {t('products.edition')}s available
          </p>
        )}

        {/* Actions */}
        <div className="flex gap-2 mt-4">
          <motion.button
            onClick={handleAddToCart}
            disabled={!product.inStock}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="flex-1 bg-primary text-white font-bold py-2 rounded-lg hover:shadow-lg transition disabled:opacity-50 disabled:cursor-not-allowed text-sm"
          >
            {t('products.addToCart')}
          </motion.button>

          <motion.button
            onClick={handleWishlist}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.9 }}
            className={`px-3 py-2 rounded-lg font-bold text-lg transition ${
              isWishlisted
                ? 'bg-red-100 text-red-500'
                : 'bg-gray-100 text-gray-400 hover:bg-gray-200'
            }`}
          >
            ❤️
          </motion.button>
        </div>
      </div>
    </motion.div>
  )
}

export default ProductCard
