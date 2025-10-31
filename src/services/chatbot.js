// Rule-based chatbot responses

const greetings = ['hello', 'hi', 'hey', 'greetings', 'welcome']
const keywordResponses = {
  activation: {
    keywords: ['key', 'activation', 'activate', 'how to', 'redeem', 'code'],
    response: `Here's how to activate your game key:
1. Go to your gaming platform store (Steam, PlayStation Store, Xbox, Nintendo eShop)
2. Look for "Activate a Product" or "Redeem Code"
3. Paste your activation key
4. Follow the on-screen instructions
5. Start playing!

If you need help with a specific platform, let me know!`
  },
  refund: {
    keywords: ['refund', 'return', 'money back', 'exchange', 'refunded'],
    response: `Our refund policy:
• You can request a refund within 30 days of purchase
• The key must NOT be activated or revealed
• Refunds are processed within 5-7 business days
• To request a refund, go to your dashboard and create a support ticket

Click "Support" in your dashboard to submit a refund request.`
  },
  payment: {
    keywords: ['payment', 'pay', 'card', 'paypal', 'ccp', 'edahabia', 'checkout'],
    response: `We accept multiple payment methods:
💳 PayPal - International payments
💰 CCP (Chèques Postaux) - Algeria
📱 Edahabia - Mobile payment
🏦 CIB - Bank card
💳 Visa/MasterCard - International

All payments are encrypted and secure. Choose your preferred method at checkout.`
  },
  region: {
    keywords: ['region', 'region locked', 'works', 'country', 'available'],
    response: `Region information:
• GLOBAL - Works worldwide
• EU - European Union region
• MENA - Middle East & North Africa (includes Algeria!)
• ASIA - Asian region
• RUS - Russian region

Most games are GLOBAL, meaning they work in any country. Check the product page for the specific region of your key.`
  },
  support: {
    keywords: ['problem', 'issue', 'help', 'support', 'ticket', 'contact', 'stuck'],
    response: `We're here to help! You can:
1. Create a support ticket in your Dashboard → Support
2. Describe your issue in detail
3. Our team responds within 24 hours

What's your issue? I might be able to help right now!`
  },
  about: {
    keywords: ['about', 'keyzaar', 'who', 'company', 'what'],
    response: `Welcome to Keyzaar! 🎮
We're a digital game key marketplace for Algerian gamers and international buyers. We offer:
✓ Genuine game keys for PC, PlayStation, Xbox, Nintendo
✓ Multiple payment methods (PayPal, CCP, Edahabia, and more)
✓ Instant delivery after payment
✓ 24/7 multilingual support
✓ Secure transactions

Happy gaming! 🎯`
  },
  wishlist: {
    keywords: ['wishlist', 'favorite', 'save', 'like', 'heart'],
    response: `To add games to your wishlist:
1. Click the ❤️ heart icon on any product
2. Games are saved to your Dashboard → Wishlist
3. Get price drop notifications!
4. Quickly add from wishlist to cart when you're ready

Your wishlist is private and personal. Start building it now!`
  },
  delivery: {
    keywords: ['delivery', 'instant', 'how long', 'when', 'receive', 'get key'],
    response: `🚀 Instant Delivery Guaranteed!
After successful payment:
✓ Keys are delivered immediately to your Dashboard
✓ You'll also receive an email with your key
✓ No waiting, no delays
✓ Keys are always available after activation

Check your Dashboard → Active Keys to view your purchased keys.`
  },
  platforms: {
    keywords: ['platform', 'pc', 'playstation', 'xbox', 'nintendo', 'console'],
    response: `We support 4 platforms:
🖥️ PC (Steam, Epic, Origin, etc.)
🎮 PlayStation (PS4, PS5)
🎯 Xbox (Xbox One, Series X/S)
🎲 Nintendo (Switch, etc.)

Use the filter on our Products page to browse by platform!`
  },
}

const generateMessageId = () => `msg_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`

export const generateChatbotResponse = (userMessage) => {
  const message = userMessage.toLowerCase().trim()

  // Check for greetings
  if (greetings.some(g => message.includes(g))) {
    return {
      id: generateMessageId(),
      text: `Welcome to Keyzaar! 👋 I'm here to help. You can ask me about:
• Game activation & redemption
• Refund policy
• Payment methods
• Delivery & instant keys
• Regions & compatibility
• Support & contact
• Or just chat! 😊

What can I help you with today?`,
      sender: 'bot',
      timestamp: new Date().toISOString(),
    }
  }

  // Check for keyword matches
  for (const [key, data] of Object.entries(keywordResponses)) {
    if (data.keywords.some(keyword => message.includes(keyword))) {
      return {
        id: generateMessageId(),
        text: data.response,
        sender: 'bot',
        timestamp: new Date().toISOString(),
      }
    }
  }

  // Sentiment analysis - handle ALL CAPS or multiple exclamation marks
  if (message === message.toUpperCase() || message.match(/!{2,}/)) {
    return {
      id: generateMessageId(),
      text: `I understand you might be frustrated 😟. Please let me know what's wrong, and I'll do my best to help. Or create a support ticket in your Dashboard for urgent issues.`,
      sender: 'bot',
      timestamp: new Date().toISOString(),
    }
  }

  // Check for thank you
  if (message.includes('thank') || message.includes('thanks') || message.includes('thx')) {
    return {
      id: generateMessageId(),
      text: `You're welcome! 😊 Happy gaming! If you need anything else, just ask. 🎮`,
      sender: 'bot',
      timestamp: new Date().toISOString(),
    }
  }

  // Fallback response
  return {
    id: generateMessageId(),
    text: `I'm not sure I understood that correctly 🤔.

Try asking about:
• How to activate keys
• Refunds & returns
• Payment methods
• Game regions
• Support options

Or type "help" for more options!`,
    sender: 'bot',
    timestamp: new Date().toISOString(),
  }
}

export const getQuickReplies = () => [
  { text: 'Track Order', emoji: '📦' },
  { text: 'Refund Policy', emoji: '↩️' },
  { text: 'Activation Guide', emoji: '🔑' },
  { text: 'Payment Methods', emoji: '💳' },
]
