// Payment service with support for multiple payment methods
import { mockAuth } from './auth';

// Payment method types
export const PAYMENT_METHODS = {
  CARD: 'card',
  PAYPAL: 'paypal',
  CCP: 'ccp',
  EDAHABIA: 'edahabia'
};

// Mock payment responses
const mockResponses = {
  success: {
    success: true,
    transactionId: `txn_${Date.now()}`,
    orderId: `ord_${Date.now()}`,
    timestamp: new Date().toISOString(),
    amount: 0,
    currency: 'USD',
    message: 'Payment processed successfully'
  },
  failed: {
    success: false,
    error: 'Payment failed',
    code: 'PAYMENT_FAILED',
    timestamp: new Date().toISOString()
  }
};

// Card payment processing
export const processCardPayment = async (paymentData) => {
  const { cardNumber, expiryDate, cvv, cardName, amount, billingInfo } = paymentData;

  try {
    // Simulate payment processing delay
    await new Promise(resolve => setTimeout(resolve, 2000));

    // Mock validation
    if (!cardNumber || !expiryDate || !cvv || !cardName) {
      throw new Error('Missing required payment information');
    }

    // Mock card number validation (simple check)
    const cardNum = cardNumber.replace(/\s/g, '');
    if (cardNum.length < 13 || cardNum.length > 19) {
      throw new Error('Invalid card number');
    }

    // Mock success response
    return {
      ...mockResponses.success,
      amount,
      method: PAYMENT_METHODS.CARD,
      last4: cardNum.slice(-4),
      cardType: detectCardType(cardNum)
    };
  } catch (error) {
    return {
      ...mockResponses.failed,
      error: error.message
    };
  }
};

// PayPal payment processing
export const processPayPalPayment = async (paymentData) => {
  const { amount, billingInfo } = paymentData;

  try {
    // Simulate PayPal processing delay
    await new Promise(resolve => setTimeout(resolve, 1500));

    return {
      ...mockResponses.success,
      amount,
      method: PAYMENT_METHODS.PAYPAL,
      paypalOrderId: `pp_${Date.now()}`
    };
  } catch (error) {
    return {
      ...mockResponses.failed,
      error: error.message
    };
  }
};

// CCP (Algerian Postal Card) payment processing
export const processCCPPayment = async (paymentData) => {
  const { ccpNumber, amount, billingInfo } = paymentData;

  try {
    // Simulate CCP processing delay
    await new Promise(resolve => setTimeout(resolve, 3000));

    // Mock CCP number validation
    if (!ccpNumber || ccpNumber.length !== 16) {
      throw new Error('Invalid CCP number');
    }

    return {
      ...mockResponses.success,
      amount,
      method: PAYMENT_METHODS.CCP,
      ccpReference: `CCP_${Date.now()}`
    };
  } catch (error) {
    return {
      ...mockResponses.failed,
      error: error.message
    };
  }
};

// Edahabia payment processing
export const processEdahabiaPayment = async (paymentData) => {
  const { edahabiaNumber, amount, billingInfo } = paymentData;

  try {
    // Simulate Edahabia processing delay
    await new Promise(resolve => setTimeout(resolve, 2500));

    // Mock Edahabia number validation
    if (!edahabiaNumber || edahabiaNumber.length !== 16) {
      throw new Error('Invalid Edahabia card number');
    }

    return {
      ...mockResponses.success,
      amount,
      method: PAYMENT_METHODS.EDAHABIA,
      edahabiaReference: `EDH_${Date.now()}`
    };
  } catch (error) {
    return {
      ...mockResponses.failed,
      error: error.message
    };
  }
};

// Generic payment processor
export const processPayment = async (paymentData) => {
  const { paymentMethod } = paymentData;

  switch (paymentMethod) {
    case PAYMENT_METHODS.CARD:
      return await processCardPayment(paymentData);
    case PAYMENT_METHODS.PAYPAL:
      return await processPayPalPayment(paymentData);
    case PAYMENT_METHODS.CCP:
      return await processCCPPayment(paymentData);
    case PAYMENT_METHODS.EDAHABIA:
      return await processEdahabiaPayment(paymentData);
    default:
      throw new Error('Unsupported payment method');
  }
};

// Payment validation
export const validatePaymentData = (paymentData) => {
  const errors = [];

  if (!paymentData.amount || paymentData.amount <= 0) {
    errors.push('Invalid amount');
  }

  if (!paymentData.paymentMethod) {
    errors.push('Payment method is required');
  }

  if (paymentData.paymentMethod === PAYMENT_METHODS.CARD) {
    if (!paymentData.cardNumber) errors.push('Card number is required');
    if (!paymentData.expiryDate) errors.push('Expiry date is required');
    if (!paymentData.cvv) errors.push('CVV is required');
    if (!paymentData.cardName) errors.push('Cardholder name is required');
  }

  if (paymentData.paymentMethod === PAYMENT_METHODS.CCP) {
    if (!paymentData.ccpNumber) errors.push('CCP number is required');
  }

  if (paymentData.paymentMethod === PAYMENT_METHODS.EDAHABIA) {
    if (!paymentData.edahabiaNumber) errors.push('Edahabia number is required');
  }

  return {
    isValid: errors.length === 0,
    errors
  };
};

// Helper function to detect card type
const detectCardType = (cardNumber) => {
  const number = cardNumber.replace(/\D/g, '');
  
  if (number.match(/^4/)) return 'Visa';
  if (number.match(/^5[1-5]/)) return 'Mastercard';
  if (number.match(/^3[47]/)) return 'American Express';
  if (number.match(/^6/)) return 'Discover';
  
  return 'Unknown';
};

// Format card number for display
export const formatCardNumber = (cardNumber) => {
  const number = cardNumber.replace(/\D/g, '');
  return number.replace(/(\d{4})(?=\d)/g, '$1 ');
};

// Format currency
export const formatCurrency = (amount, currency = 'USD') => {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: currency
  }).format(amount);
};

// Convert USD to DZD (approximate rate)
export const convertToDZD = (usdAmount, rate = 134.5) => {
  return Math.round(usdAmount * rate);
};

// Mock order creation
export const createOrder = async (orderData) => {
  try {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 1000));

    const order = {
      id: `ORD-${Date.now()}`,
      ...orderData,
      status: 'pending',
      createdAt: new Date().toISOString(),
      items: orderData.items || []
    };

    return {
      success: true,
      order
    };
  } catch (error) {
    return {
      success: false,
      error: error.message
    };
  }
};

// Generate mock game keys
export const generateGameKeys = (gameId, quantity = 1) => {
  const keys = [];
  for (let i = 0; i < quantity; i++) {
    keys.push(generateGameKey(gameId));
  }
  return keys;
};

const generateGameKey = (gameId) => {
  const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
  let result = '';
  for (let i = 0; i < 25; i++) {
    result += chars.charAt(Math.floor(Math.random() * chars.length));
    if ((i + 1) % 5 === 0 && i < 24) result += '-';
  }
  return result;
};

// Send order confirmation email (mock)
export const sendOrderConfirmation = async (orderId, email) => {
  try {
    // Simulate email sending
    await new Promise(resolve => setTimeout(resolve, 500));
    
    console.log(`Order confirmation sent for order ${orderId} to ${email}`);
    return { success: true };
  } catch (error) {
    return { success: false, error: error.message };
  }
};

// Get payment status
export const getPaymentStatus = async (transactionId) => {
  try {
    // Mock payment status check
    await new Promise(resolve => setTimeout(resolve, 500));
    
    return {
      success: true,
      status: 'completed',
      transactionId,
      verified: true
    };
  } catch (error) {
    return {
      success: false,
      error: error.message
    };
  }
};

export default {
  processPayment,
  processCardPayment,
  processPayPalPayment,
  processCCPPayment,
  processEdahabiaPayment,
  validatePaymentData,
  formatCardNumber,
  formatCurrency,
  convertToDZD,
  createOrder,
  generateGameKeys,
  sendOrderConfirmation,
  getPaymentStatus,
  PAYMENT_METHODS
};