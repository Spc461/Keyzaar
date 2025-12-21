import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const Chatbot = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      id: 1,
      type: 'bot',
      content: 'Hi! I\'m here to help you find the perfect game. What are you looking for today?',
      timestamp: new Date()
    }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const predefinedResponses = {
    'hello': 'Hello! Welcome to Keyzaar! I can help you find games, check prices, or answer questions about our platform.',
    'help': 'I can help you with:\n• Finding specific games\n• Checking game prices\n• Platform availability\n• Account issues\n• Order support\n\nWhat do you need help with?',
    'price': 'I can show you current prices for any game! Just tell me the game title and I\'ll find the best deals available.',
    'platform': 'We support all major platforms:\n• PC (Steam, Epic Games, etc.)\n• PlayStation (PS4/PS5)\n• Xbox (Xbox One/Series X|S)\n• Nintendo Switch\n\nWhich platform are you interested in?',
    'payment': 'We accept multiple payment methods:\n• Credit/Debit Cards\n• PayPal\n• CCP (Algerian postal cards)\n• Edahabia (Algeria Poste)\n\nAll payments are secure and encrypted.',
    'shipping': 'All games are delivered digitally! You\'ll receive your game keys instantly via email after purchase.',
    'refund': 'We offer refunds within 24 hours if the key hasn\'t been activated. Please contact support with your order number.',
    'account': 'You can create an account to track orders, manage wishlist, and get personalized recommendations. Would you like to register?',
    'games': 'We have thousands of games across all genres! Popular categories include:\n• RPG (The Witcher 3, Cyberpunk 2077)\n• Action (Call of Duty, Assassin\'s Creed)\n• Sports (FIFA 24, NBA 2K24)\n• Indie games\n\nWhat genre interests you?',
    'discount': 'We have weekly deals and seasonal discounts! Check our deals section or follow us on social media for exclusive offers.',
    'delivery': 'Digital delivery is instant! You\'ll receive your game key via email within seconds of purchase.',
    'support': 'Our support team is available 24/7. You can reach us through:\n• Live chat (this chatbot)\n• Email: support@keyzaar.com\n• Discord community\n\nHow can I assist you today?'
  };

  const getResponse = (userMessage) => {
    const message = userMessage.toLowerCase();
    
    // Check for exact matches or keywords
    for (const [key, response] of Object.entries(predefinedResponses)) {
      if (message.includes(key)) {
        return response;
      }
    }

    // Game-specific responses
    if (message.includes('cyberpunk') || message.includes('witcher')) {
      return 'Great choice! Both Cyberpunk 2077 and The Witcher 3 are available with amazing discounts. Cyberpunk 2077 is currently 50% off at $29.99, and The Witcher 3 is also 50% off at $19.99. Both are rated highly by our community!';
    }

    if (message.includes('fifa') || message.includes('football')) {
      return 'FIFA 24 is available for $39.99 (43% off)! It features updated teams, new gameplay mechanics, and the latest season content. Perfect for football fans!';
    }

    if (message.includes('minecraft')) {
      return 'Minecraft is available at its regular price of $26.95. It\'s one of our most popular games with excellent ratings from players of all ages!';
    }

    // Default response
    return 'I\'m here to help! I can assist with finding games, checking prices, platform availability, payment methods, or any other questions about Keyzaar. What specific information are you looking for?';
  };

  const handleSendMessage = async () => {
    if (!inputValue.trim()) return;

    const userMessage = {
      id: messages.length + 1,
      type: 'user',
      content: inputValue,
      timestamp: new Date()
    };

    setMessages(prev => [...prev, userMessage]);
    setInputValue('');
    setIsTyping(true);

    // Simulate typing delay
    setTimeout(() => {
      const botResponse = {
        id: messages.length + 2,
        type: 'bot',
        content: getResponse(inputValue),
        timestamp: new Date()
      };

      setMessages(prev => [...prev, botResponse]);
      setIsTyping(false);
    }, 1000 + Math.random() * 1000);
  };

  const handleKeyPress = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendMessage();
    }
  };

  const quickActions = [
    'Show me popular games',
    'What are the best deals?',
    'Check platform availability',
    'Payment methods'
  ];

  const handleQuickAction = (action) => {
    setInputValue(action);
    setTimeout(() => handleSendMessage(), 100);
  };

  return (
    <>
      {/* Chat Toggle Button */}
      <motion.button
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
        onClick={() => setIsOpen(!isOpen)}
        className={`fixed bottom-6 right-6 z-50 w-14 h-14 rounded-full shadow-glow transition-all duration-300 ${
          isOpen ? 'bg-red-500 hover:bg-red-600' : 'bg-keyzaar-gradient hover:shadow-glow-blue'
        }`}
      >
        {isOpen ? (
          <svg className="w-6 h-6 text-white mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        ) : (
          <svg className="w-6 h-6 text-white mx-auto" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 12h.01M12 12h.01M16 12h.01M21 12c0 4.418-4.03 8-9 8a9.863 9.863 0 01-4.255-.949L3 20l1.395-3.72C3.512 15.042 3 13.574 3 12c0-4.418 4.03-8 9-8s9 3.582 9 8z" />
          </svg>
        )}
      </motion.button>

      {/* Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 100, scale: 0.8 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 100, scale: 0.8 }}
            className="fixed bottom-24 right-6 z-40 w-96 h-[500px] glass-card rounded-xl overflow-hidden shadow-2xl"
          >
            {/* Header */}
            <div className="bg-keyzaar-gradient p-4 text-white">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-white/20 rounded-full flex items-center justify-center">
                    <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                      <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm-2 15l-5-5 1.41-1.41L10 14.17l7.59-7.59L19 8l-9 9z"/>
                    </svg>
                  </div>
                  <div>
                    <h3 className="font-semibold">Keyzaar Assistant</h3>
                    <p className="text-xs opacity-90">Usually replies instantly</p>
                  </div>
                </div>
                <div className="flex items-center space-x-2">
                  <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                  <span className="text-xs">Online</span>
                </div>
              </div>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-4 h-80">
              {messages.map((message) => (
                <motion.div
                  key={message.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`flex ${message.type === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div className={`max-w-[80%] rounded-lg p-3 ${
                    message.type === 'user'
                      ? 'bg-accent text-secondary-900'
                      : 'bg-secondary-700 text-soft-white'
                  }`}>
                    <p className="text-sm whitespace-pre-line">{message.content}</p>
                    <p className={`text-xs mt-1 ${
                      message.type === 'user' ? 'text-secondary-700' : 'text-secondary-400'
                    }`}>
                      {message.timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </p>
                  </div>
                </motion.div>
              ))}

              {/* Typing Indicator */}
              {isTyping && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex justify-start"
                >
                  <div className="bg-secondary-700 text-soft-white rounded-lg p-3">
                    <div className="flex space-x-1">
                      <div className="w-2 h-2 bg-accent rounded-full animate-bounce"></div>
                      <div className="w-2 h-2 bg-accent rounded-full animate-bounce" style={{ animationDelay: '0.1s' }}></div>
                      <div className="w-2 h-2 bg-accent rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                    </div>
                  </div>
                </motion.div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Quick Actions */}
            {messages.length === 1 && (
              <div className="px-4 pb-2">
                <p className="text-xs text-secondary-400 mb-2">Quick actions:</p>
                <div className="flex flex-wrap gap-2">
                  {quickActions.map((action, index) => (
                    <button
                      key={index}
                      onClick={() => handleQuickAction(action)}
                      className="text-xs bg-secondary-700 hover:bg-secondary-600 text-soft-white px-2 py-1 rounded-full transition-colors"
                    >
                      {action}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Input */}
            <div className="p-4 border-t border-secondary-700">
              <div className="flex space-x-2">
                <input
                  type="text"
                  value={inputValue}
                  onChange={(e) => setInputValue(e.target.value)}
                  onKeyPress={handleKeyPress}
                  placeholder="Type your message..."
                  className="flex-1 bg-secondary-700 text-soft-white placeholder-secondary-400 rounded-lg px-3 py-2 text-sm focus:outline-none focus:ring-2 focus:ring-accent"
                />
                <motion.button
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  onClick={handleSendMessage}
                  disabled={!inputValue.trim()}
                  className={`p-2 rounded-lg transition-colors ${
                    inputValue.trim()
                      ? 'bg-accent text-secondary-900 hover:bg-accent-600'
                      : 'bg-secondary-700 text-secondary-400 cursor-not-allowed'
                  }`}
                >
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 19l9 2-9-18-9 18 9-2zm0 0v-8" />
                  </svg>
                </motion.button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Chatbot;