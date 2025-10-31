import React, { createContext, useContext, useEffect, useState } from 'react'

const CartContext = createContext()

export const CartProvider = ({ children }) => {
  const [cartItems, setCartItems] = useState([])
  const [couponCode, setCouponCode] = useState(null)
  const [couponDiscount, setCouponDiscount] = useState(0)

  // Load cart from localStorage on mount
  useEffect(() => {
    const savedCart = localStorage.getItem('keyzaar_cart')
    if (savedCart) {
      try {
        setCartItems(JSON.parse(savedCart))
      } catch (error) {
        console.error('Error loading cart:', error)
      }
    }
  }, [])

  // Save cart to localStorage whenever it changes
  useEffect(() => {
    localStorage.setItem('keyzaar_cart', JSON.stringify(cartItems))
  }, [cartItems])

  // Add item to cart
  const addToCart = (product, variant, quantity = 1) => {
    const existingItem = cartItems.find(
      item => item.productId === product.id && item.variantId === variant.id
    )

    if (existingItem) {
      // Update quantity if product already in cart
      setCartItems(
        cartItems.map(item =>
          item.productId === product.id && item.variantId === variant.id
            ? { ...item, quantity: item.quantity + quantity }
            : item
        )
      )
    } else {
      // Add new item
      const newItem = {
        cartItemId: `${product.id}-${variant.id}-${Date.now()}`,
        productId: product.id,
        variantId: variant.id,
        title: product.title,
        coverImage: product.coverImage,
        platform: product.platform,
        edition: variant.edition,
        region: variant.region,
        unitPrice: variant.price,
        quantity,
        addedAt: new Date().toISOString(),
      }
      setCartItems([...cartItems, newItem])
    }
  }

  // Remove item from cart
  const removeFromCart = (cartItemId) => {
    setCartItems(cartItems.filter(item => item.cartItemId !== cartItemId))
  }

  // Update quantity
  const updateQuantity = (cartItemId, quantity) => {
    if (quantity <= 0) {
      removeFromCart(cartItemId)
    } else {
      setCartItems(
        cartItems.map(item =>
          item.cartItemId === cartItemId ? { ...item, quantity } : item
        )
      )
    }
  }

  // Clear cart
  const clearCart = () => {
    setCartItems([])
    setCouponCode(null)
    setCouponDiscount(0)
  }

  // Apply coupon
  const applyCoupon = (code, discountAmount) => {
    setCouponCode(code)
    setCouponDiscount(discountAmount)
  }

  // Remove coupon
  const removeCoupon = () => {
    setCouponCode(null)
    setCouponDiscount(0)
  }

  // Calculate totals
  const subtotal = cartItems.reduce(
    (sum, item) => sum + item.unitPrice * item.quantity,
    0
  )

  const tax = 0 // No tax for now per planning

  const total = subtotal + tax - couponDiscount

  const value = {
    cartItems,
    cartItemCount: cartItems.length,
    totalQuantity: cartItems.reduce((sum, item) => sum + item.quantity, 0),
    subtotal,
    tax,
    couponCode,
    couponDiscount,
    total,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
    applyCoupon,
    removeCoupon,
  }

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>
}

export const useCart = () => {
  const context = useContext(CartContext)
  if (!context) {
    throw new Error('useCart must be used within a CartProvider')
  }
  return context
}
