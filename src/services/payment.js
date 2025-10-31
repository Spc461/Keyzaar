// Payment Processing Service
// Handles PayPal and local payment methods

// Currency conversion (simplified - in production use real API)
const DZD_TO_USD_RATE = 0.0075 // 1 DZD = ~0.0075 USD
export const convertDZDtoUSD = (dzd) => Math.round(dzd * DZD_TO_USD_RATE * 100) / 100

// PayPal Payment Handler
export const paypalService = {
  // Create PayPal order
  createOrder: async (orderId, total, items) => {
    try {
      // In production, this would call your backend endpoint
      // which calls the PayPal API

      const usdAmount = convertDZDtoUSD(total)

      // Mock PayPal order creation
      const paypalOrder = {
        id: `PAYPAL-${Date.now()}`,
        amount: {
          value: usdAmount.toFixed(2),
          currency_code: 'USD',
        },
        description: `Keyzaar Order ${orderId}`,
        intent: 'CAPTURE',
      }

      console.log('PayPal order created:', paypalOrder)
      return {
        success: true,
        paypalOrderId: paypalOrder.id,
        amount: usdAmount,
        approvalUrl: `https://sandbox.paypal.com/checkoutnow?token=${paypalOrder.id}`,
      }
    } catch (error) {
      console.error('PayPal order creation failed:', error)
      throw new Error('Failed to create PayPal order')
    }
  },

  // Capture PayPal payment
  capturePayment: async (paypalOrderId) => {
    try {
      // Mock PayPal payment capture
      const transactionId = `PP-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`

      console.log('PayPal payment captured:', transactionId)
      return {
        success: true,
        transactionId,
        status: 'COMPLETED',
        payer: 'user@example.com',
        timestamp: new Date().toISOString(),
      }
    } catch (error) {
      console.error('PayPal payment capture failed:', error)
      throw new Error('Failed to capture PayPal payment')
    }
  },
}

// Local Payment Methods
export const localPaymentService = {
  // CCP (Chèques Postaux) Payment
  ccp: async (orderId, amount, accountNumber, accountHolder) => {
    try {
      // Validation
      if (!accountNumber || accountNumber.length !== 9) {
        throw new Error('Invalid CCP account number (must be 9 digits)')
      }

      // Mock 80% success rate
      const isSuccess = Math.random() < 0.8
      const transactionId = `CCP-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`

      if (!isSuccess) {
        return {
          success: false,
          transactionId: null,
          error: 'Insufficient funds',
          timestamp: new Date().toISOString(),
        }
      }

      console.log('CCP payment processed:', transactionId)
      return {
        success: true,
        transactionId,
        method: 'CCP',
        amount,
        accountNumber: `****${accountNumber.slice(-4)}`,
        accountHolder,
        timestamp: new Date().toISOString(),
      }
    } catch (error) {
      console.error('CCP payment failed:', error)
      throw new Error(error.message)
    }
  },

  // Edahabia (Mobile Payment)
  edahabia: async (orderId, amount, phoneNumber) => {
    try {
      // Validation
      if (!phoneNumber || !phoneNumber.startsWith('+213')) {
        throw new Error('Invalid Algerian phone number (must start with +213)')
      }

      // Mock 85% success rate
      const isSuccess = Math.random() < 0.85
      const transactionId = `EDA-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`
      const otp = Math.random().toString().slice(2, 8) // 6-digit OTP

      if (!isSuccess) {
        return {
          success: false,
          transactionId: null,
          error: 'OTP verification failed',
          timestamp: new Date().toISOString(),
        }
      }

      console.log('Edahabia OTP sent:', otp)
      return {
        success: true,
        transactionId,
        method: 'EDAHABIA',
        amount,
        phoneNumber: `${phoneNumber.slice(0, 6)}****`,
        otp: otp, // For demo purposes only
        timestamp: new Date().toISOString(),
      }
    } catch (error) {
      console.error('Edahabia payment failed:', error)
      throw new Error(error.message)
    }
  },

  // CIB (Bank Card)
  cib: async (orderId, amount, cardNumber, expiryMonth, expiryYear, cvv) => {
    try {
      // Validation
      if (!cardNumber || cardNumber.length !== 16) {
        throw new Error('Invalid card number (must be 16 digits)')
      }

      // Mock payment - test card always succeeds
      const isTestCard = cardNumber.startsWith('4532')
      const isSuccess = isTestCard ? true : Math.random() < 0.75
      const transactionId = `CIB-${Date.now()}-${Math.random().toString(36).substr(2, 9)}`

      if (!isSuccess) {
        return {
          success: false,
          transactionId: null,
          error: 'Card declined',
          timestamp: new Date().toISOString(),
        }
      }

      console.log('CIB payment processed:', transactionId)
      return {
        success: true,
        transactionId,
        method: 'CIB',
        amount,
        cardNumber: `****${cardNumber.slice(-4)}`,
        cardHolder: 'CARDHOLDER',
        timestamp: new Date().toISOString(),
      }
    } catch (error) {
      console.error('CIB payment failed:', error)
      throw new Error(error.message)
    }
  },

  // Generic card payment (Visa/MasterCard)
  card: async (orderId, amount, cardNumber, expiryMonth, expiryYear, cvv) => {
    try {
      // Same as CIB but for international cards
      return await localPaymentService.cib(
        orderId,
        amount,
        cardNumber,
        expiryMonth,
        expiryYear,
        cvv
      )
    } catch (error) {
      console.error('Card payment failed:', error)
      throw new Error(error.message)
    }
  },
}

// Process payment by method
export const processPayment = async (paymentMethod, paymentData) => {
  try {
    switch (paymentMethod) {
      case 'paypal':
        return await paypalService.createOrder(
          paymentData.orderId,
          paymentData.total,
          paymentData.items
        )

      case 'ccp':
        return await localPaymentService.ccp(
          paymentData.orderId,
          paymentData.total,
          paymentData.accountNumber,
          paymentData.accountHolder
        )

      case 'edahabia':
        return await localPaymentService.edahabia(
          paymentData.orderId,
          paymentData.total,
          paymentData.phoneNumber
        )

      case 'cib':
      case 'visa':
      case 'mastercard':
        return await localPaymentService.card(
          paymentData.orderId,
          paymentData.total,
          paymentData.cardNumber,
          paymentData.expiryMonth,
          paymentData.expiryYear,
          paymentData.cvv
        )

      default:
        throw new Error(`Unknown payment method: ${paymentMethod}`)
    }
  } catch (error) {
    console.error('Payment processing failed:', error)
    throw error
  }
}
