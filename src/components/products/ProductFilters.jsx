import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import { PLATFORMS, GENRES, SORT_OPTIONS, PRICE_RANGES } from '../../utils/constants'

const ProductFilters = ({ onFiltersChange, isOpen, onToggle }) => {
  const { t, i18n } = useTranslation()
  const isRTL = i18n.language === 'ar'

  const [selectedPlatforms, setSelectedPlatforms] = useState([])
  const [selectedGenre, setSelectedGenre] = useState('')
  const [priceRange, setPriceRange] = useState(null)
  const [sortBy, setSortBy] = useState('newest')

  const handlePlatformChange = (platform) => {
    const updated = selectedPlatforms.includes(platform)
      ? selectedPlatforms.filter(p => p !== platform)
      : [...selectedPlatforms, platform]
    setSelectedPlatforms(updated)
    onFiltersChange({
      platforms: updated,
      genre: selectedGenre,
      priceRange,
      sortBy,
    })
  }

  const handleGenreChange = (genre) => {
    const updated = selectedGenre === genre ? '' : genre
    setSelectedGenre(updated)
    onFiltersChange({
      platforms: selectedPlatforms,
      genre: updated,
      priceRange,
      sortBy,
    })
  }

  const handlePriceChange = (range) => {
    const updated = priceRange?.min === range.min && priceRange?.max === range.max ? null : range
    setPriceRange(updated)
    onFiltersChange({
      platforms: selectedPlatforms,
      genre: selectedGenre,
      priceRange: updated,
      sortBy,
    })
  }

  const handleSortChange = (sort) => {
    setSortBy(sort)
    onFiltersChange({
      platforms: selectedPlatforms,
      genre: selectedGenre,
      priceRange,
      sortBy: sort,
    })
  }

  const handleClearFilters = () => {
    setSelectedPlatforms([])
    setSelectedGenre('')
    setPriceRange(null)
    setSortBy('newest')
    onFiltersChange({
      platforms: [],
      genre: '',
      priceRange: null,
      sortBy: 'newest',
    })
  }

  const hasActiveFilters = selectedPlatforms.length > 0 || selectedGenre || priceRange

  return (
    <>
      {/* Mobile Filter Button */}
      <div className="lg:hidden mb-4 flex gap-2">
        <motion.button
          onClick={onToggle}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          className="flex-1 bg-primary text-white font-bold py-2 px-4 rounded-lg hover:shadow-lg transition"
        >
          {isOpen ? '✕ Close Filters' : '🔽 Show Filters'}
        </motion.button>
      </div>

      {/* Filter Panel */}
      <AnimatePresence>
        <motion.div
          initial={{ opacity: 0, x: isRTL ? 20 : -20 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: isRTL ? 20 : -20 }}
          className={`${
            isOpen ? 'block' : 'hidden lg:block'
          } lg:col-span-1 bg-white rounded-lg p-6 shadow-md h-fit sticky top-20`}
          dir={isRTL ? 'rtl' : 'ltr'}
        >
          {/* Header */}
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-lg font-bold text-secondary">{t('products.filter')}</h3>
            {hasActiveFilters && (
              <button
                onClick={handleClearFilters}
                className="text-xs text-error hover:text-error font-bold"
              >
                Clear
              </button>
            )}
          </div>

          {/* Platforms */}
          <div className="mb-6">
            <h4 className="font-bold text-sm text-secondary mb-3">{t('products.platformPC')}</h4>
            <div className="space-y-2">
              {PLATFORMS.map(platform => (
                <label key={platform} className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={selectedPlatforms.includes(platform)}
                    onChange={() => handlePlatformChange(platform)}
                    className="w-4 h-4 accent-primary"
                  />
                  <span className="text-sm text-gray-700">{platform}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Genre */}
          <div className="mb-6">
            <h4 className="font-bold text-sm text-secondary mb-3">{t('products.genre')}</h4>
            <select
              value={selectedGenre}
              onChange={(e) => handleGenreChange(e.target.value)}
              className="w-full border-2 border-gray-200 rounded-lg px-3 py-2 focus:border-primary focus:outline-none text-sm"
            >
              <option value="">{t('products.allProducts')}</option>
              {GENRES.slice(1).map(genre => (
                <option key={genre} value={genre}>{genre}</option>
              ))}
            </select>
          </div>

          {/* Price Range */}
          <div className="mb-6">
            <h4 className="font-bold text-sm text-secondary mb-3">{t('products.priceRange')}</h4>
            <div className="space-y-2">
              {PRICE_RANGES.map((range, idx) => (
                <label key={idx} className="flex items-center gap-2 cursor-pointer">
                  <input
                    type="checkbox"
                    checked={priceRange?.min === range.min && priceRange?.max === range.max}
                    onChange={() => handlePriceChange(range)}
                    className="w-4 h-4 accent-primary"
                  />
                  <span className="text-sm text-gray-700">{range.label}</span>
                </label>
              ))}
            </div>
          </div>

          {/* Sort */}
          <div>
            <h4 className="font-bold text-sm text-secondary mb-3">{t('products.sort')}</h4>
            <select
              value={sortBy}
              onChange={(e) => handleSortChange(e.target.value)}
              className="w-full border-2 border-gray-200 rounded-lg px-3 py-2 focus:border-primary focus:outline-none text-sm"
            >
              {SORT_OPTIONS.map(option => (
                <option key={option.value} value={option.value}>{option.label}</option>
              ))}
            </select>
          </div>
        </motion.div>
      </AnimatePresence>
    </>
  )
}

export default ProductFilters
