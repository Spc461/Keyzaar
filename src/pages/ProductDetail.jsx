import React, { useState } from 'react'
import { useParams, Link, useNavigate } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import { motion } from 'framer-motion'
import { SAMPLE_PRODUCTS, PLATFORM_EMOJIS } from '../utils/constants'

const ProductDetail = () => {
  const { id } = useParams()
  const { t, i18n } = useTranslation()
  const navigate = useNavigate()
  const isRTL = i18n.language === 'ar'

  // Find product
  const product = SAMPLE_PRODUCTS.find(p => p.id === parseInt(id))

  const [selectedVariant, setSelectedVariant] = useState(product?.variants[0])
  const [quantity, setQuantity] = useState(1)
  const [isWishlisted, setIsWishlisted] = useState(false)

  if (!product) {
    return (
      <div className="min-h-screen bg-highlight flex items-center justify-center" dir={isRTL ? 'rtl' : 'ltr'}>
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center"
        >
          <div className="text-6xl mb-4">🎮</div>
          <h1 className="text-3xl font-bold text-secondary mb-4">Product Not Found</h1>
          <Link
            to="/products"
            className="inline-block bg-primary text-white font-bold px-6 py-3 rounded-lg hover:shadow-lg transition"
          >
            Back to Products
          </Link>
        </motion.div>
      </div>
    )
  }

  const stars = Array(Math.floor(product.rating)).fill(0)
  const hasHalfStar = product.rating % 1 !== 0

  const handleAddToCart = () => {
    // TODO: Implement add to cart
    console.log('Added to cart:', {
      productId: product.id,
      variantId: selectedVariant.id,
      quantity,
    })
  }

  return (
    <div className="min-h-screen bg-highlight" dir={isRTL ? 'rtl' : 'ltr'}>
      {/* Breadcrumb */}
      <div className="container mx-auto px-4 py-4">
        <Link to="/products" className="text-primary hover:text-accent transition">
          ← {t('products.allProducts')}
        </Link>
      </div>

      {/* Product Detail */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="container mx-auto px-4 pb-12"
      >
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="flex items-center justify-center"
          >
            <div className="relative w-full aspect-square md:aspect-auto md:h-96 rounded-lg overflow-hidden bg-gray-200 shadow-lg">
              <img
                src={product.coverImage}
                alt={product.title}
                className="w-full h-full object-cover"
              />
              {product.featured && (
                <div className="absolute top-4 left-4 bg-accent text-secondary px-4 py-2 rounded-lg font-bold">
                  ⭐ Featured
                </div>
              )}
            </div>
          </motion.div>

          {/* Details */}
          <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}>
            {/* Title */}
            <h1 className="text-4xl font-bold text-secondary mb-2">{product.title}</h1>

            {/* Developer */}
            <p className="text-gray-600 mb-4">by {product.developer}</p>

            {/* Platform & Genre */}
            <div className="flex gap-2 mb-6 flex-wrap">
              <span className="bg-primary text-white px-4 py-2 rounded-lg font-bold flex items-center gap-2">
                {PLATFORM_EMOJIS[product.platform]} {product.platform}
              </span>
              <span className="bg-gray-200 text-secondary px-4 py-2 rounded-lg font-bold">
                {product.genre}
              </span>
            </div>

            {/* Rating */}
            <div className="flex items-center gap-4 mb-6">
              <div className="flex gap-0.5">
                {stars.map((_, i) => (
                  <span key={i} className="text-2xl">★</span>
                ))}
                {hasHalfStar && <span className="text-2xl">⯨</span>}
              </div>
              <span className="text-gray-600 font-bold">
                {product.rating} ({product.reviews} reviews)
              </span>
            </div>

            {/* Divider */}
            <hr className="my-6" />

            {/* Variants */}
            <div className="mb-6">
              <h3 className="font-bold text-secondary mb-3">{t('products.edition')}</h3>
              <div className="grid grid-cols-2 gap-2">
                {product.variants.map(variant => (
                  <motion.button
                    key={variant.id}
                    onClick={() => setSelectedVariant(variant)}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    className={`py-2 px-4 rounded-lg font-bold transition ${
                      selectedVariant.id === variant.id
                        ? 'bg-primary text-white shadow-lg'
                        : 'bg-gray-200 text-secondary hover:bg-gray-300'
                    }`}
                  >
                    <div className="text-sm">{variant.edition}</div>
                    <div className="text-xs opacity-75">{variant.price.toLocaleString()} DZD</div>
                  </motion.button>
                ))}
              </div>
            </div>

            {/* Region Info */}
            <div className="mb-6">
              <p className="text-gray-600 text-sm">
                <span className="font-bold">{t('products.region')}:</span> {selectedVariant.region}
              </p>
              {selectedVariant.stock > 0 && (
                <p className="text-green-600 font-bold text-sm">
                  ✓ {selectedVariant.stock} {t('products.inStock')}
                </p>
              )}
            </div>

            {/* Price */}
            <div className="mb-6">
              <p className="text-gray-600 text-sm mb-2">Price:</p>
              <p className="text-4xl font-bold gradient-text">
                {selectedVariant.price.toLocaleString()} DZD
              </p>
            </div>

            {/* Quantity */}
            <div className="mb-6 flex items-center gap-4">
              <span className="text-secondary font-bold">{t('common.loading')}:</span>
              <div className="flex items-center gap-2 border-2 border-gray-200 rounded-lg">
                <button
                  onClick={() => setQuantity(Math.max(1, quantity - 1))}
                  className="px-3 py-2 hover:bg-gray-100"
                >
                  −
                </button>
                <span className="px-4 font-bold">{quantity}</span>
                <button
                  onClick={() => setQuantity(quantity + 1)}
                  className="px-3 py-2 hover:bg-gray-100"
                >
                  +
                </button>
              </div>
            </div>

            {/* Actions */}
            <div className="flex gap-3 mb-8">
              <motion.button
                onClick={handleAddToCart}
                disabled={selectedVariant.stock === 0}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="flex-1 bg-primary text-white font-bold py-4 px-6 rounded-lg hover:shadow-lg transition disabled:opacity-50 disabled:cursor-not-allowed text-lg"
              >
                {t('products.addToCart')}
              </motion.button>

              <motion.button
                onClick={() => setIsWishlisted(!isWishlisted)}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                className={`px-6 py-4 rounded-lg font-bold text-2xl transition ${
                  isWishlisted
                    ? 'bg-red-100 text-red-500'
                    : 'bg-gray-100 text-gray-400 hover:bg-gray-200'
                }`}
              >
                ❤️
              </motion.button>
            </div>

            {/* System Requirements */}
            <div className="bg-gray-100 rounded-lg p-4 mb-6">
              <h4 className="font-bold text-secondary mb-2">{t('seller.systemRequirements')}</h4>
              <p className="text-sm text-gray-600">{product.systemRequirements}</p>
            </div>

            {/* Activation Guide */}
            <div className="bg-accent bg-opacity-10 border-2 border-accent rounded-lg p-4">
              <h4 className="font-bold text-secondary mb-2">{t('products.activationGuide')}</h4>
              <p className="text-sm text-gray-700 whitespace-pre-line">
                {product.activationGuide}
              </p>
            </div>
          </motion.div>
        </div>

        {/* Description Section */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mt-12 bg-white rounded-lg p-8 shadow-md"
        >
          <h2 className="text-2xl font-bold text-secondary mb-4">About This Game</h2>
          <p className="text-gray-700 leading-relaxed">
            {product.description ||
              `Experience ${product.title} on ${product.platform}. This ${product.genre} game from ${product.developer} has been rated ${product.rating}/5 by ${product.reviews} players. Available in multiple editions and regions for your convenience.`}
          </p>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8">
            <div className="bg-gray-50 rounded-lg p-4 text-center">
              <p className="text-gray-600 text-sm mb-2">Release Date</p>
              <p className="font-bold text-secondary">
                {new Date(product.releaseDate).toLocaleDateString()}
              </p>
            </div>
            <div className="bg-gray-50 rounded-lg p-4 text-center">
              <p className="text-gray-600 text-sm mb-2">Publisher</p>
              <p className="font-bold text-secondary">{product.publisher}</p>
            </div>
            <div className="bg-gray-50 rounded-lg p-4 text-center">
              <p className="text-gray-600 text-sm mb-2">Metacritic</p>
              <p className="font-bold text-secondary">{product.metacriticScore}/100</p>
            </div>
            <div className="bg-gray-50 rounded-lg p-4 text-center">
              <p className="text-gray-600 text-sm mb-2">Variants</p>
              <p className="font-bold text-secondary">{product.variants.length}</p>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </div>
  )
}

export default ProductDetail
