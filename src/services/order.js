// Order Service
// Handles order creation, retrieval, and key delivery

import { SAMPLE_PRODUCTS } from '../utils/constants'

// Mock in-memory orders store (in production would use Firestore)
let ordersStore = []

// Create new order
export const createOrder = async (orderData) => {
  try {
    const order = {
      id: `ORD-${Date.now()}`,
      userId: orderData.userId,
      items: orderData.items,
      subtotal: orderData.subtotal,
      total: orderData.total,
      couponCode: orderData.couponCode || null,
      couponDiscount: orderData.couponDiscount || 0,
      paymentMethod: orderData.paymentMethod,
      paymentStatus: 'pending',
      status: 'pending',
      billingAddress: orderData.billingAddress,
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
      keysDelivered: false,
      deliveredAt: null,
      keys: [],
      history: [
        {
          status: 'pending',
          changedAt: new Date().toISOString(),
          reason: 'Order created',
          changedBy: 'system',
        },
      ],
    }

    // Save to mock store
    ordersStore.push(order)

    console.log('Order created:', order.id)
    return order
  } catch (error) {
    console.error('Failed to create order:', error)
    throw new Error('Failed to create order')
  }
}

// Confirm payment for order
export const confirmPayment = async (orderId, transactionId, paymentMethod) => {
  try {
    const order = ordersStore.find(o => o.id === orderId)
    if (!order) {
      throw new Error('Order not found')
    }

    // Update order status
    order.paymentStatus = 'completed'
    order.status = 'payment_confirmed'
    order.transactionId = transactionId
    order.updatedAt = new Date().toISOString()

    // Add history entry
    order.history.push({
      status: 'payment_confirmed',
      changedAt: new Date().toISOString(),
      reason: `Payment confirmed via ${paymentMethod}`,
      changedBy: 'system',
      transactionId,
    })

    // Deliver keys
    await deliverKeys(orderId)

    console.log('Payment confirmed:', orderId)
    return order
  } catch (error) {
    console.error('Failed to confirm payment:', error)
    throw new Error('Failed to confirm payment')
  }
}

// Deliver keys to user
export const deliverKeys = async (orderId) => {
  try {
    const order = ordersStore.find(o => o.id === orderId)
    if (!order) {
      throw new Error('Order not found')
    }

    // Generate keys for each item
    const keys = order.items.map(item => {
      // Find product to get details
      const product = SAMPLE_PRODUCTS.find(p => p.id === item.productId)

      // Generate mock key (in production would use real key pool)
      const mockKey = generateMockKey()

      return {
        id: `KEY-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`,
        productId: item.productId,
        variantId: item.variantId,
        title: item.title,
        edition: item.edition,
        region: item.region,
        key: mockKey,
        activationUrl: product?.activationGuide || 'Check product page for activation guide',
        deliveredAt: new Date().toISOString(),
        expiresAt: null, // No expiration for digital keys
      }
    })

    // Update order
    order.keys = keys
    order.keysDelivered = true
    order.deliveredAt = new Date().toISOString()
    order.status = 'keys_delivered'
    order.updatedAt = new Date().toISOString()

    // Add history entry
    order.history.push({
      status: 'keys_delivered',
      changedAt: new Date().toISOString(),
      reason: `${keys.length} key(s) delivered`,
      changedBy: 'system',
    })

    console.log(`Delivered ${keys.length} keys for order ${orderId}`)
    return keys
  } catch (error) {
    console.error('Failed to deliver keys:', error)
    throw new Error('Failed to deliver keys')
  }
}

// Get order by ID
export const getOrderById = async (orderId) => {
  try {
    const order = ordersStore.find(o => o.id === orderId)
    if (!order) {
      throw new Error('Order not found')
    }
    return order
  } catch (error) {
    console.error('Failed to retrieve order:', error)
    throw new Error('Failed to retrieve order')
  }
}

// Get user orders
export const getUserOrders = async (userId) => {
  try {
    const orders = ordersStore.filter(o => o.userId === userId)
    return orders.sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
  } catch (error) {
    console.error('Failed to retrieve user orders:', error)
    throw new Error('Failed to retrieve user orders')
  }
}

// Request refund
export const requestRefund = async (orderId, reason) => {
  try {
    const order = ordersStore.find(o => o.id === orderId)
    if (!order) {
      throw new Error('Order not found')
    }

    if (order.status === 'refunded') {
      throw new Error('Order already refunded')
    }

    // Update order
    order.status = 'refund_requested'
    order.refundReason = reason
    order.refundStatus = 'pending'
    order.updatedAt = new Date().toISOString()

    // Add history entry
    order.history.push({
      status: 'refund_requested',
      changedAt: new Date().toISOString(),
      reason: `Refund requested: ${reason}`,
      changedBy: 'user',
    })

    console.log('Refund requested:', orderId)
    return order
  } catch (error) {
    console.error('Failed to request refund:', error)
    throw new Error('Failed to request refund')
  }
}

// Approve refund (admin action)
export const approveRefund = async (orderId) => {
  try {
    const order = ordersStore.find(o => o.id === orderId)
    if (!order) {
      throw new Error('Order not found')
    }

    // Update order
    order.refundStatus = 'approved'
    order.status = 'refunded'
    order.updatedAt = new Date().toISOString()

    // Add history entry
    order.history.push({
      status: 'refunded',
      changedAt: new Date().toISOString(),
      reason: 'Refund approved',
      changedBy: 'admin',
    })

    console.log('Refund approved:', orderId)
    return order
  } catch (error) {
    console.error('Failed to approve refund:', error)
    throw new Error('Failed to approve refund')
  }
}

// Generate mock game key
const generateMockKey = () => {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789'
  let key = ''

  // Generate 5 groups of 5 characters separated by dashes
  for (let i = 0; i < 5; i++) {
    for (let j = 0; j < 5; j++) {
      key += chars.charAt(Math.floor(Math.random() * chars.length))
    }
    if (i < 4) key += '-'
  }

  return key
}

// Get analytics data
export const getOrderAnalytics = async () => {
  try {
    const totalOrders = ordersStore.length
    const totalRevenue = ordersStore.reduce((sum, order) => sum + order.total, 0)
    const completedOrders = ordersStore.filter(o => o.keysDelivered).length
    const refundedOrders = ordersStore.filter(o => o.status === 'refunded').length
    const pendingOrders = ordersStore.filter(o => o.status === 'pending').length

    const refundRate = totalOrders > 0 ? (refundedOrders / totalOrders) * 100 : 0

    return {
      totalOrders,
      totalRevenue,
      completedOrders,
      refundedOrders,
      pendingOrders,
      refundRate: refundRate.toFixed(1),
      averageOrderValue: totalOrders > 0 ? (totalRevenue / totalOrders).toFixed(0) : 0,
    }
  } catch (error) {
    console.error('Failed to get analytics:', error)
    throw new Error('Failed to get analytics')
  }
}
