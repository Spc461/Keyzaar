import React, { createContext, useContext, useEffect, useState } from 'react'

const WishlistContext = createContext()

export const WishlistProvider = ({ children }) => {
  const [wishlistItems, setWishlistItems] = useState([])

  // Load wishlist from localStorage on mount
  useEffect(() => {
    const savedWishlist = localStorage.getItem('keyzaar_wishlist')
    if (savedWishlist) {
      try {
        setWishlistItems(JSON.parse(savedWishlist))
      } catch (error) {
        console.error('Error loading wishlist:', error)
      }
    }
  }, [])

  // Save wishlist to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem('keyzaar_wishlist', JSON.stringify(wishlistItems))
  }, [wishlistItems])

  // Add item to wishlist
  const addToWishlist = (product, variant) => {
    const existingItem = wishlistItems.find(
      item => item.productId === product.id && item.variantId === variant.id
    )

    if (!existingItem) {
      const newItem = {
        id: `${product.id}-${variant.id}`,
        productId: product.id,
        variantId: variant.id,
        title: product.title,
        coverImage: product.coverImage,
        platform: product.platform,
        edition: variant.edition,
        region: variant.region,
        currentPrice: variant.price,
        priceWhenAdded: variant.price,
        addedAt: new Date().toISOString(),
      }
      setWishlistItems([...wishlistItems, newItem])
    }
  }

  // Remove item from wishlist
  const removeFromWishlist = (id) => {
    setWishlistItems(wishlistItems.filter(item => item.id !== id))
  }

  // Check if item is in wishlist
  const isInWishlist = (productId, variantId) => {
    return wishlistItems.some(
      item => item.productId === productId && item.variantId === variantId
    )
  }

  // Clear wishlist
  const clearWishlist = () => {
    setWishlistItems([])
  }

  // Get price drop percentage
  const getPriceDrop = (originalPrice, currentPrice) => {
    if (originalPrice <= 0) return 0
    const drop = ((originalPrice - currentPrice) / originalPrice) * 100
    return Math.round(drop * 10) / 10 // Round to 1 decimal
  }

  const value = {
    wishlistItems,
    wishlistCount: wishlistItems.length,
    addToWishlist,
    removeFromWishlist,
    isInWishlist,
    clearWishlist,
    getPriceDrop,
  }

  return <WishlistContext.Provider value={value}>{children}</WishlistContext.Provider>
}

export const useWishlist = () => {
  const context = useContext(WishlistContext)
  if (!context) {
    throw new Error('useWishlist must be used within a WishlistProvider')
  }
  return context
}
