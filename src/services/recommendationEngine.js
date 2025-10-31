// Rule-based recommendation engine for Keyzaar

// Mock user browsing history
const getUserBrowsingHistory = (userId) => {
  const history = localStorage.getItem(`browsing_history_${userId}`)
  return history ? JSON.parse(history) : []
}

// Mock user order history
const getUserOrderHistory = (userId) => {
  const orders = localStorage.getItem(`orders_${userId}`)
  return orders ? JSON.parse(orders) : []
}

// Mock user wishlist
const getUserWishlist = (userId) => {
  const wishlist = localStorage.getItem(`wishlist_${userId}`)
  return wishlist ? JSON.parse(wishlist) : []
}

// Track product view
export const trackProductView = (userId, product) => {
  const history = getUserBrowsingHistory(userId)
  const updated = [
    { id: product.id, platform: product.platform, genre: product.genre, title: product.title, timestamp: Date.now() },
    ...history.filter(item => item.id !== product.id)
  ].slice(0, 20) // Keep last 20 views

  localStorage.setItem(`browsing_history_${userId}`, JSON.stringify(updated))
}

// Calculate recommendation score for a product
const calculateRecommendationScore = (product, userPreferences) => {
  let score = 0

  const {
    browsedPlatforms,
    browsedGenres,
    averagePrice,
    wishedProductIds,
    purchasedProductIds,
    averageRating
  } = userPreferences

  // Platform preference (30 points max)
  if (browsedPlatforms.includes(product.platform)) {
    score += 30
  }

  // Genre preference (25 points max)
  if (browsedGenres.includes(product.genre)) {
    score += 25
  }

  // Price range preference (15 points max) - within ±20% of average
  if (averagePrice > 0) {
    const priceTolerance = averagePrice * 0.2
    if (Math.abs(product.price - averagePrice) <= priceTolerance) {
      score += 15
    }
  }

  // High rating preference (20 points max)
  if (product.rating >= 4.5) {
    score += 20
  }

  // Wishlist items (50 points - highest boost)
  if (wishedProductIds.includes(product.id)) {
    score += 50
  }

  // Trending bonus (10 points) - simulated by high sales
  if (product.totalSales > 100) {
    score += 10
  }

  // Popular platform boost (5 points) - PC is most popular
  if (product.platform === 'PC') {
    score += 5
  }

  // Already purchased penalty
  if (purchasedProductIds.includes(product.id)) {
    score = Math.max(0, score - 40)
  }

  return score
}

// Generate recommendations
export const generateRecommendations = (userId, allProducts, limit = 6) => {
  // Get user preferences
  const browsingHistory = getUserBrowsingHistory(userId)
  const orderHistory = getUserOrderHistory(userId)
  const wishlist = getUserWishlist(userId)

  // Extract user preferences
  const browsedPlatforms = [...new Set(browsingHistory.map(item => item.platform))]
  const browsedGenres = [...new Set(browsingHistory.map(item => item.genre))]
  const averagePrice = orderHistory.length > 0
    ? orderHistory.reduce((sum, order) => sum + order.total, 0) / orderHistory.length
    : 0
  const wishedProductIds = wishlist.map(item => item.productId || item.id)
  const purchasedProductIds = orderHistory.flatMap(order => order.items.map(item => item.productId))

  const averageRating = 4.0 // Mock average

  const userPreferences = {
    browsedPlatforms,
    browsedGenres,
    averagePrice,
    wishedProductIds,
    purchasedProductIds,
    averageRating
  }

  // Score all products
  const scored = allProducts
    .filter(product => !purchasedProductIds.includes(product.id)) // Exclude purchased
    .map(product => ({
      ...product,
      recommendationScore: calculateRecommendationScore(product, userPreferences)
    }))
    .sort((a, b) => b.recommendationScore - a.recommendationScore)

  // Return top recommendations
  return scored
    .filter(product => product.recommendationScore > 0)
    .slice(0, limit)
}

// Get "Users who viewed this also bought" recommendations
export const getSimilarProductsRecommendations = (productId, allProducts, limit = 4) => {
  const currentProduct = allProducts.find(p => p.id === productId)
  if (!currentProduct) return []

  // Find products with similar platform and genre
  const similar = allProducts
    .filter(product => product.id !== productId)
    .map(product => {
      let score = 0

      // Same platform (high priority)
      if (product.platform === currentProduct.platform) {
        score += 40
      }

      // Same genre (high priority)
      if (product.genre === currentProduct.genre) {
        score += 30
      }

      // Similar developer
      if (product.developer === currentProduct.developer) {
        score += 15
      }

      // Similar price range (within 30%)
      const priceTolerance = currentProduct.price * 0.3
      if (Math.abs(product.price - currentProduct.price) <= priceTolerance) {
        score += 15
      }

      // High rating
      if (product.rating >= 4.5) {
        score += 10
      }

      // Popular items
      if (product.totalSales > 50) {
        score += 10
      }

      return { ...product, similarityScore: score }
    })
    .sort((a, b) => b.similarityScore - a.similarityScore)
    .slice(0, limit)

  return similar
}

// Get trending products
export const getTrendingProducts = (allProducts, limit = 6) => {
  return allProducts
    .sort((a, b) => {
      // Sort by total sales (popularity), then by rating
      if (b.totalSales !== a.totalSales) {
        return b.totalSales - a.totalSales
      }
      return b.rating - a.rating
    })
    .slice(0, limit)
}

// Get new/recently added products
export const getNewProducts = (allProducts, limit = 6) => {
  return allProducts
    .filter(p => p.createdAt) // Has creation date
    .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
    .slice(0, limit)
}

// Get best rated products
export const getBestRatedProducts = (allProducts, limit = 6) => {
  return allProducts
    .sort((a, b) => {
      if (b.rating !== a.rating) {
        return b.rating - a.rating
      }
      // Use sales as tiebreaker
      return b.totalSales - a.totalSales
    })
    .filter(p => p.rating >= 4.0) // Only highly rated
    .slice(0, limit)
}

// Get discounted/featured products
export const getFeaturedProducts = (allProducts, limit = 6) => {
  return allProducts
    .filter(p => p.featured)
    .sort((a, b) => b.rating - a.rating)
    .slice(0, limit)
}
