import { useState, useMemo } from 'react'
import { SAMPLE_PRODUCTS } from '../utils/constants'

export const useProducts = () => {
  const [searchTerm, setSearchTerm] = useState('')
  const [filters, setFilters] = useState({
    platforms: [],
    genre: '',
    priceRange: null,
    sortBy: 'newest',
  })

  // Filter and search products
  const filteredProducts = useMemo(() => {
    let results = [...SAMPLE_PRODUCTS]

    // Search by title or developer
    if (searchTerm) {
      const term = searchTerm.toLowerCase()
      results = results.filter(
        product =>
          product.title.toLowerCase().includes(term) ||
          product.developer.toLowerCase().includes(term) ||
          product.genre.toLowerCase().includes(term)
      )
    }

    // Filter by platforms
    if (filters.platforms.length > 0) {
      results = results.filter(product =>
        filters.platforms.includes(product.platform)
      )
    }

    // Filter by genre
    if (filters.genre) {
      results = results.filter(product => product.genre === filters.genre)
    }

    // Filter by price range
    if (filters.priceRange) {
      results = results.filter(product => {
        const lowestPrice = Math.min(
          product.basePrice,
          ...product.variants.map(v => v.price)
        )
        return (
          lowestPrice >= filters.priceRange.min &&
          lowestPrice <= filters.priceRange.max
        )
      })
    }

    // Sort results
    switch (filters.sortBy) {
      case 'price-asc':
        results.sort((a, b) => {
          const priceA = Math.min(a.basePrice, ...a.variants.map(v => v.price))
          const priceB = Math.min(b.basePrice, ...b.variants.map(v => v.price))
          return priceA - priceB
        })
        break
      case 'price-desc':
        results.sort((a, b) => {
          const priceA = Math.min(a.basePrice, ...a.variants.map(v => v.price))
          const priceB = Math.min(b.basePrice, ...b.variants.map(v => v.price))
          return priceB - priceA
        })
        break
      case 'rating-desc':
        results.sort((a, b) => b.rating - a.rating)
        break
      case 'best-selling':
        results.sort((a, b) => b.reviews - a.reviews)
        break
      case 'newest':
      default:
        results.sort((a, b) =>
          new Date(b.releaseDate) - new Date(a.releaseDate)
        )
    }

    return results
  }, [searchTerm, filters])

  return {
    products: filteredProducts,
    searchTerm,
    setSearchTerm,
    filters,
    setFilters,
    totalResults: filteredProducts.length,
  }
}
