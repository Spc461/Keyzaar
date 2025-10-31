import React, { createContext, useContext, useState } from 'react'

const AdminContext = createContext()

export const AdminProvider = ({ children }) => {
  // Mock user data
  const [users, setUsers] = useState([
    {
      id: 'user-1',
      email: 'user@example.com',
      displayName: 'John Doe',
      role: 'user',
      createdAt: '2024-01-15',
      lastActivity: '2024-10-31',
      ordersCount: 5,
      totalSpent: 15000,
      banned: false,
    },
    {
      id: 'user-2',
      email: 'seller@example.com',
      displayName: 'Jane Smith',
      role: 'seller',
      createdAt: '2024-02-20',
      lastActivity: '2024-10-30',
      ordersCount: 0,
      totalSpent: 0,
      banned: false,
    },
  ])

  // Mock orders data
  const [orders, setOrders] = useState([
    {
      id: 'order-1',
      userId: 'user-1',
      status: 'keys_delivered',
      total: 5000,
      paymentMethod: 'paypal',
      createdAt: '2024-10-20',
      itemCount: 2,
    },
    {
      id: 'order-2',
      userId: 'user-1',
      status: 'payment_confirmed',
      total: 3500,
      paymentMethod: 'ccp',
      createdAt: '2024-10-25',
      itemCount: 1,
    },
  ])

  // Mock coupons data
  const [coupons, setCoupons] = useState([
    {
      id: 'coupon-1',
      code: 'WELCOME10',
      discountType: 'percentage',
      discountValue: 10,
      validUntil: '2024-12-31',
      uses: 45,
      maxUses: 100,
      active: true,
    },
    {
      id: 'coupon-2',
      code: 'SAVE500',
      discountType: 'fixed',
      discountValue: 500,
      validUntil: '2024-11-30',
      uses: 12,
      maxUses: 50,
      active: true,
    },
  ])

  // Mock pending sellers
  const [pendingSellers, setPendingSellers] = useState([
    {
      id: 'seller-pending-1',
      email: 'newseller@example.com',
      storeName: 'Gaming Paradise',
      appliedAt: '2024-10-25',
      status: 'pending',
    },
  ])

  // Mock fraud flags
  const [fraudFlags, setFraudFlags] = useState([
    {
      id: 'fraud-1',
      orderId: 'order-3',
      userId: 'user-3',
      fraudScore: 75,
      riskLevel: 'HIGH',
      reason: 'Unusual velocity - 5 orders in 1 hour',
      flaggedAt: '2024-10-30',
      status: 'review',
    },
    {
      id: 'fraud-2',
      orderId: 'order-4',
      userId: 'user-4',
      fraudScore: 55,
      riskLevel: 'MEDIUM',
      reason: 'New account with large purchase',
      flaggedAt: '2024-10-29',
      status: 'approved',
    },
  ])

  // User management
  const updateUser = (userId, updates) => {
    setUsers(users.map(u => u.id === userId ? { ...u, ...updates } : u))
  }

  const banUser = (userId) => {
    updateUser(userId, { banned: true })
  }

  const unbanUser = (userId) => {
    updateUser(userId, { banned: false })
  }

  const changeUserRole = (userId, newRole) => {
    updateUser(userId, { role: newRole })
  }

  // Order management
  const updateOrderStatus = (orderId, newStatus) => {
    setOrders(orders.map(o => o.id === orderId ? { ...o, status: newStatus } : o))
  }

  // Coupon management
  const addCoupon = (couponData) => {
    const newCoupon = {
      id: `coupon-${Date.now()}`,
      ...couponData,
      uses: 0,
    }
    setCoupons([...coupons, newCoupon])
    return newCoupon
  }

  const updateCoupon = (couponId, updates) => {
    setCoupons(coupons.map(c => c.id === couponId ? { ...c, ...updates } : c))
  }

  const deleteCoupon = (couponId) => {
    setCoupons(coupons.filter(c => c.id !== couponId))
  }

  // Seller management
  const approveSeller = (sellerId) => {
    setPendingSellers(pendingSellers.filter(s => s.id !== sellerId))
  }

  const rejectSeller = (sellerId) => {
    setPendingSellers(pendingSellers.filter(s => s.id !== sellerId))
  }

  // Fraud management
  const updateFraudFlag = (fraudId, status) => {
    setFraudFlags(fraudFlags.map(f => f.id === fraudId ? { ...f, status } : f))
  }

  // Analytics
  const getAnalytics = () => {
    return {
      totalRevenue: 245600,
      totalOrders: 156,
      totalUsers: 342,
      verifiedSellers: 28,
      fraudFlags: fraudFlags.length,
      revenueToday: 8500,
      ordersToday: 12,
      newUsersToday: 5,
      refundRate: 2.3,
      averageOrderValue: 1574,
      ordersByPlatform: {
        PC: 45,
        PlayStation: 38,
        Xbox: 42,
        Nintendo: 31,
      },
      ordersByPayment: {
        paypal: 65,
        ccp: 31,
        edahabia: 28,
        cib: 32,
      },
    }
  }

  const value = {
    users,
    orders,
    coupons,
    pendingSellers,
    fraudFlags,
    updateUser,
    banUser,
    unbanUser,
    changeUserRole,
    updateOrderStatus,
    addCoupon,
    updateCoupon,
    deleteCoupon,
    approveSeller,
    rejectSeller,
    updateFraudFlag,
    getAnalytics,
  }

  return <AdminContext.Provider value={value}>{children}</AdminContext.Provider>
}

export const useAdmin = () => {
  const context = useContext(AdminContext)
  if (!context) {
    throw new Error('useAdmin must be used within an AdminProvider')
  }
  return context
}
