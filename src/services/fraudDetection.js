// Fraud Detection Service
// Rule-based fraud scoring system

// Calculate fraud score (0-100 scale)
export const calculateFraudScore = (order, user, userHistory = {}) => {
  let fraudScore = 0
  const riskFactors = []

  // Velocity checks - multiple orders in short time
  const ordersLastHour = userHistory.ordersLastHour || 0
  if (ordersLastHour > 5) {
    fraudScore += 25
    riskFactors.push(`High velocity: ${ordersLastHour} orders in last hour`)
  }

  const ordersLastDay = userHistory.ordersLastDay || 0
  if (ordersLastDay > 10) {
    fraudScore += 15
    riskFactors.push(`Very active: ${ordersLastDay} orders today`)
  }

  // New user check
  const accountAgeHours = userHistory.accountAgeHours || 24
  if (accountAgeHours < 1) {
    fraudScore += 20
    riskFactors.push('Brand new account (< 1 hour)')
  } else if (accountAgeHours < 24) {
    fraudScore += 10
    riskFactors.push('New account (< 24 hours)')
  }

  // Amount anomaly checks
  const orderTotal = order.total
  const userAverageOrder = userHistory.averageOrderValue || 0
  const userMaxOrder = userHistory.maxOrderValue || 0

  if (userAverageOrder > 0 && orderTotal > userAverageOrder * 3) {
    fraudScore += 15
    riskFactors.push(`Large order: ${orderTotal} DZD (avg: ${userAverageOrder} DZD)`)
  }

  if (orderTotal > 100000) { // ~$750
    fraudScore += 10
    riskFactors.push('Large order amount (> 100,000 DZD)')
  }

  // Order characteristics
  const itemCount = order.items?.length || 0
  if (itemCount > 10) {
    fraudScore += 10
    riskFactors.push(`Bulk order: ${itemCount} items`)
  }

  // Payment method first time use
  if (!userHistory.paymentMethodsUsed?.includes(order.paymentMethod)) {
    fraudScore += 5
    riskFactors.push(`New payment method: ${order.paymentMethod}`)
  }

  // Refund history check
  const refundRate = userHistory.refundRate || 0
  if (refundRate > 0.5) {
    fraudScore += 25
    riskFactors.push(`High refund rate: ${(refundRate * 100).toFixed(1)}%`)
  }

  // Recent refund followed by similar order
  const recentRefund = userHistory.recentRefund || false
  if (recentRefund && orderTotal > (userHistory.lastRefundAmount || 0) * 0.8) {
    fraudScore += 20
    riskFactors.push('Refund churn: Recent refund followed by similar order')
  }

  // IP/Device changes (simplified - in production would check device fingerprint)
  if (userHistory.deviceChanged) {
    fraudScore += 10
    riskFactors.push('Device changed from last order')
  }

  // Location change (simplified)
  if (userHistory.locationChanged) {
    fraudScore += 15
    riskFactors.push('Location changed significantly')
  }

  // Email verification
  if (!user.emailVerified) {
    fraudScore += 5
    riskFactors.push('Email not verified')
  }

  // Clamp score to 0-100 range
  fraudScore = Math.min(100, Math.max(0, fraudScore))

  return {
    score: fraudScore,
    riskLevel: getRiskLevel(fraudScore),
    riskFactors,
    decision: getFraudDecision(fraudScore),
  }
}

// Get risk level category
export const getRiskLevel = (score) => {
  if (score >= 70) return 'HIGH'
  if (score >= 50) return 'MEDIUM'
  if (score >= 30) return 'LOW'
  return 'MINIMAL'
}

// Get fraud decision
export const getFraudDecision = (score) => {
  if (score >= 70) return 'HOLD' // Hold for manual review
  if (score >= 50) return 'MONITOR' // Allow but monitor closely
  return 'APPROVE' // Proceed with payment
}

// Fraud detection analysis
export const analyzeFraud = (order, user, userHistory = {}) => {
  const analysis = calculateFraudScore(order, user, userHistory)

  return {
    orderId: order.id,
    userId: user.uid,
    timestamp: new Date().toISOString(),
    ...analysis,
  }
}

// Mock user history (in production would come from database)
export const getMockUserHistory = (userId) => {
  // Simulate different user profiles
  if (userId === 'new-user') {
    return {
      accountAgeHours: 2,
      ordersLastHour: 0,
      ordersLastDay: 1,
      averageOrderValue: 0,
      maxOrderValue: 0,
      refundRate: 0,
      paymentMethodsUsed: [],
      deviceChanged: false,
      locationChanged: false,
      recentRefund: false,
    }
  } else if (userId === 'trusted-user') {
    return {
      accountAgeHours: 720, // 30 days
      ordersLastHour: 0,
      ordersLastDay: 0,
      ordersTotal: 15,
      averageOrderValue: 3500,
      maxOrderValue: 7000,
      refundRate: 0.05,
      paymentMethodsUsed: ['paypal', 'ccp', 'edahabia'],
      deviceChanged: false,
      locationChanged: false,
      recentRefund: false,
    }
  } else if (userId === 'suspicious-user') {
    return {
      accountAgeHours: 12,
      ordersLastHour: 3,
      ordersLastDay: 8,
      averageOrderValue: 5000,
      maxOrderValue: 25000,
      refundRate: 0.6,
      paymentMethodsUsed: ['ccp'],
      deviceChanged: true,
      locationChanged: true,
      recentRefund: true,
      lastRefundAmount: 20000,
    }
  }

  // Default for regular users
  return {
    accountAgeHours: 240,
    ordersLastHour: 0,
    ordersLastDay: 1,
    ordersTotal: 5,
    averageOrderValue: 3000,
    maxOrderValue: 5500,
    refundRate: 0.1,
    paymentMethodsUsed: ['paypal'],
    deviceChanged: false,
    locationChanged: false,
    recentRefund: false,
  }
}

// Generate fraud report
export const generateFraudReport = (analysis) => {
  return `
Fraud Analysis Report
====================
Order ID: ${analysis.orderId}
User ID: ${analysis.userId}
Timestamp: ${analysis.timestamp}

Fraud Score: ${analysis.score}/100
Risk Level: ${analysis.riskLevel}
Decision: ${analysis.decision}

Risk Factors:
${analysis.riskFactors.map(factor => `• ${factor}`).join('\n')}

Recommendation:
${
  analysis.decision === 'HOLD'
    ? '⚠️ HOLD - Order flagged for manual review. Contact user for verification.'
    : analysis.decision === 'MONITOR'
    ? '⚡ MONITOR - Order allowed but flagged for ongoing monitoring.'
    : '✓ APPROVE - Order cleared. Low fraud risk.'
}
  `.trim()
}
