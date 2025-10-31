import React, { useState } from 'react'
import { useTranslation } from 'react-i18next'
import { motion } from 'framer-motion'
import SearchBar from '../components/products/SearchBar'
import ProductFilters from '../components/products/ProductFilters'
import ProductGrid from '../components/products/ProductGrid'
import { useProducts } from '../hooks/useProducts'
import { PLATFORMS } from '../utils/constants'

const Products = () => {
  const { t, i18n } = useTranslation()
  const { products, searchTerm, setSearchTerm, filters, setFilters, totalResults } =
    useProducts()
  const [filtersOpen, setFiltersOpen] = useState(false)
  const [selectedPlatform, setSelectedPlatform] = useState(null)
  const isRTL = i18n.language === 'ar'

  const handlePlatformClick = (platform) => {
    setSelectedPlatform(selectedPlatform === platform ? null : platform)
    // Update filters to show only selected platform
    if (selectedPlatform === platform) {
      setFilters({ ...filters, platforms: [] })
    } else {
      setFilters({ ...filters, platforms: [platform] })
    }
  }

  const displayedProducts =
    selectedPlatform && products.length > 0
      ? products.filter(p => p.platform === selectedPlatform)
      : products

  return (
    <div className="min-h-screen bg-highlight" dir={isRTL ? 'rtl' : 'ltr'}>
      {/* Hero Section */}
      <motion.section
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="bg-gradient-to-r from-secondary via-neutral-800 to-secondary text-highlight py-8 md:py-12"
      >
        <div className="container mx-auto px-4">
          <h1 className="text-4xl md:text-5xl font-bold mb-4 gradient-text">
            {t('products.allProducts')}
          </h1>
          <p className="text-gray-400 text-lg">
            Browse thousands of games across all platforms at local prices
          </p>
        </div>
      </motion.section>

      {/* Platform Tabs */}
      <section className="bg-secondary sticky top-16 z-40 shadow-lg">
        <div className="container mx-auto px-4">
          <div className="flex gap-2 overflow-x-auto py-4 -mx-4 px-4">
            {PLATFORMS.map(platform => (
              <motion.button
                key={platform}
                onClick={() => handlePlatformClick(platform)}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className={`px-6 py-2 rounded-lg font-bold whitespace-nowrap transition ${
                  selectedPlatform === platform
                    ? 'bg-gradient text-white shadow-lg'
                    : 'bg-gray-700 text-highlight hover:bg-gray-600'
                }`}
              >
                {platform}
              </motion.button>
            ))}
          </div>
        </div>
      </section>

      {/* Main Content */}
      <div className="container mx-auto px-4 py-8">
        {/* Search */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <SearchBar onSearch={setSearchTerm} placeholder={t('products.search')} />
        </motion.div>

        {/* Results Info */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="mb-6 text-sm text-gray-600"
        >
          Showing{' '}
          <span className="font-bold text-primary">{displayedProducts.length}</span> of{' '}
          <span className="font-bold">{totalResults}</span> products
          {searchTerm && <span> matching "{searchTerm}"</span>}
        </motion.div>

        {/* Filters + Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Sidebar Filters */}
          <ProductFilters
            onFiltersChange={setFilters}
            isOpen={filtersOpen}
            onToggle={() => setFiltersOpen(!filtersOpen)}
          />

          {/* Product Grid */}
          <div className="lg:col-span-3">
            <ProductGrid products={displayedProducts} isLoading={false} />
          </div>
        </div>
      </div>
    </div>
  )
}

export default Products
