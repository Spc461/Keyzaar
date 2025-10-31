import React, { createContext, useContext, useState } from 'react'

const SellerContext = createContext()

export const SellerProvider = ({ children }) => {
  const [sellerProfile, setSellerProfile] = useState({
    storeName: 'My Store',
    description: 'Welcome to my game key store',
    logo: 'https://via.placeholder.com/150',
    verified: false,
    rating: 0,
    reviewCount: 0,
  })

  const [products, setProducts] = useState([])
  const [selectedProduct, setSelectedProduct] = useState(null)

  // Add new product
  const addProduct = (product) => {
    const newProduct = {
      id: `prod-${Date.now()}`,
      ...product,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      variants: [],
      totalSales: 0,
    }
    setProducts([newProduct, ...products])
    return newProduct
  }

  // Update product
  const updateProduct = (productId, updates) => {
    setProducts(
      products.map(product =>
        product.id === productId
          ? { ...product, ...updates, updatedAt: new Date().toISOString() }
          : product
      )
    )
  }

  // Delete product
  const deleteProduct = (productId) => {
    setProducts(products.filter(product => product.id !== productId))
    if (selectedProduct?.id === productId) {
      setSelectedProduct(null)
    }
  }

  // Add variant to product
  const addVariant = (productId, variant) => {
    setProducts(
      products.map(product =>
        product.id === productId
          ? {
              ...product,
              variants: [
                ...product.variants,
                {
                  id: `var-${Date.now()}`,
                  ...variant,
                  createdAt: new Date().toISOString(),
                },
              ],
              updatedAt: new Date().toISOString(),
            }
          : product
      )
    )
  }

  // Update variant
  const updateVariant = (productId, variantId, updates) => {
    setProducts(
      products.map(product =>
        product.id === productId
          ? {
              ...product,
              variants: product.variants.map(variant =>
                variant.id === variantId ? { ...variant, ...updates } : variant
              ),
              updatedAt: new Date().toISOString(),
            }
          : product
      )
    )
  }

  // Delete variant
  const deleteVariant = (productId, variantId) => {
    setProducts(
      products.map(product =>
        product.id === productId
          ? {
              ...product,
              variants: product.variants.filter(v => v.id !== variantId),
              updatedAt: new Date().toISOString(),
            }
          : product
      )
    )
  }

  // Add keys to variant
  const addKeysToVariant = (productId, variantId, keys) => {
    setProducts(
      products.map(product =>
        product.id === productId
          ? {
              ...product,
              variants: product.variants.map(variant =>
                variant.id === variantId
                  ? {
                      ...variant,
                      keyPool: [...(variant.keyPool || []), ...keys],
                    }
                  : variant
              ),
              updatedAt: new Date().toISOString(),
            }
          : product
      )
    )
  }

  // Get product stats
  const getProductStats = () => {
    return {
      totalProducts: products.length,
      totalVariants: products.reduce((sum, p) => sum + p.variants.length, 0),
      totalKeys: products.reduce(
        (sum, p) =>
          sum +
          p.variants.reduce((vsum, v) => vsum + (v.keyPool?.length || 0), 0),
        0
      ),
      lowStockCount: products.filter(
        p =>
          p.variants.some(v => (v.keyPool?.length || 0) < 5) &&
          (p.variants.some(v => (v.keyPool?.length || 0) > 0))
      ).length,
      outOfStockCount: products.filter(p =>
        p.variants.every(v => (v.keyPool?.length || 0) === 0)
      ).length,
    }
  }

  // Get sales analytics
  const getSalesAnalytics = () => {
    return {
      thisMonth: 15200,
      lastMonth: 12800,
      growth: 18.75,
      totalRevenue: 125600,
      totalOrders: 45,
      averageOrderValue: 2791,
      topProducts: products.slice(0, 5).map(p => ({
        id: p.id,
        title: p.title,
        sales: Math.floor(Math.random() * 100) + 10,
        revenue: Math.floor(Math.random() * 50000) + 5000,
      })),
    }
  }

  // Update seller profile
  const updateProfile = (profileData) => {
    setSellerProfile(prev => ({
      ...prev,
      ...profileData,
    }))
  }

  const value = {
    sellerProfile,
    products,
    selectedProduct,
    setSelectedProduct,
    addProduct,
    updateProduct,
    deleteProduct,
    addVariant,
    updateVariant,
    deleteVariant,
    addKeysToVariant,
    getProductStats,
    getSalesAnalytics,
    updateProfile,
  }

  return <SellerContext.Provider value={value}>{children}</SellerContext.Provider>
}

export const useSeller = () => {
  const context = useContext(SellerContext)
  if (!context) {
    throw new Error('useSeller must be used within a SellerProvider')
  }
  return context
}
