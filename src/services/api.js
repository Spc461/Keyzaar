import axios from 'axios';

// Create axios instance with base configuration
const apiClient = axios.create({
  baseURL: process.env.REACT_APP_API_BASE_URL || 'http://localhost:3001/api',
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor to add auth token
apiClient.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('authToken');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response interceptor for error handling
apiClient.interceptors.response.use(
  (response) => {
    return response;
  },
  (error) => {
    if (error.response?.status === 401) {
      // Handle unauthorized access
      localStorage.removeItem('authToken');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// API methods
export const api = {
  // Games
  getGames: (params = {}) => {
    return apiClient.get('/games', { params });
  },

  getGame: (id) => {
    return apiClient.get(`/games/${id}`);
  },

  searchGames: (query, filters = {}) => {
    return apiClient.get('/games/search', {
      params: { q: query, ...filters }
    });
  },

  getFeaturedGames: () => {
    return apiClient.get('/games/featured');
  },

  getDeals: () => {
    return apiClient.get('/games/deals');
  },

  // User
  getCurrentUser: () => {
    return apiClient.get('/user/profile');
  },

  updateUserProfile: (data) => {
    return apiClient.put('/user/profile', data);
  },

  // Orders
  createOrder: (orderData) => {
    return apiClient.post('/orders', orderData);
  },

  getOrders: () => {
    return apiClient.get('/orders');
  },

  getOrder: (id) => {
    return apiClient.get(`/orders/${id}`);
  },

  // Wishlist
  getWishlist: () => {
    return apiClient.get('/user/wishlist');
  },

  addToWishlist: (gameId) => {
    return apiClient.post('/user/wishlist', { gameId });
  },

  removeFromWishlist: (gameId) => {
    return apiClient.delete(`/user/wishlist/${gameId}`);
  },

  // Cart
  getCart: () => {
    return apiClient.get('/cart');
  },

  addToCart: (gameId, edition, region, quantity = 1) => {
    return apiClient.post('/cart', { gameId, edition, region, quantity });
  },

  updateCartItem: (itemId, quantity) => {
    return apiClient.put(`/cart/items/${itemId}`, { quantity });
  },

  removeFromCart: (itemId) => {
    return apiClient.delete(`/cart/items/${itemId}`);
  },

  clearCart: () => {
    return apiClient.delete('/cart');
  },

  // Reviews
  getGameReviews: (gameId) => {
    return apiClient.get(`/games/${gameId}/reviews`);
  },

  addReview: (gameId, review) => {
    return apiClient.post(`/games/${gameId}/reviews`, review);
  },

  // Categories
  getCategories: () => {
    return apiClient.get('/categories');
  },

  getPlatforms: () => {
    return apiClient.get('/platforms');
  }
};

// Mock data generators for development
export const mockApi = {
  getGames: () => Promise.resolve({
    data: {
      games: [
        {
          id: 1,
          title: 'Cyberpunk 2077',
          developer: 'CD Projekt RED',
          price: 29.99,
          originalPrice: 59.99,
          discount: 50,
          rating: 4.5,
          reviewCount: 1247,
          platforms: ['PC', 'PlayStation', 'Xbox'],
          image: '/api/placeholder/300/400',
          category: 'RPG',
          genre: 'RPG'
        }
        // Add more mock games as needed
      ]
    }
  }),

  getGame: (id) => Promise.resolve({
    data: {
      game: {
        id: parseInt(id),
        title: 'Cyberpunk 2077',
        developer: 'CD Projekt RED',
        description: 'Cyberpunk 2077 is an open-world, action-adventure story set in Night City.',
        price: 29.99,
        originalPrice: 59.99,
        discount: 50,
        rating: 4.5,
        reviewCount: 1247,
        platforms: ['PC', 'PlayStation', 'Xbox'],
        image: '/api/placeholder/600/800',
        category: 'RPG',
        genre: 'RPG'
      }
    }
  })
};

export default apiClient;