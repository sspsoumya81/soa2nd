// Configuration file for API endpoints and settings
const CONFIG = {
  // API Configuration
  API_BASE_URL: 'http://localhost:3000/api',
  
  // Development vs Production URLs
  DEVELOPMENT: {
    API_BASE: 'http://localhost:3000/api',
    FRONTEND_BASE: 'http://localhost:3000'
  },
  
  PRODUCTION: {
    API_BASE: '/api', // Relative path for production
    FRONTEND_BASE: '' // Will use same domain
  },
  
  // Get current environment API base
  getApiBase: function() {
    return window.location.hostname === 'localhost' 
      ? this.DEVELOPMENT.API_BASE 
      : this.PRODUCTION.API_BASE;
  },
  
  // API Endpoints
  ENDPOINTS: {
    MONASTERIES: '/monasteries',
    GUIDES: '/guides',
    WEATHER: '/weather',
    FEEDBACK: '/feedback',
    AUTH: '/auth'
  }
};

// Export for use in other files
if (typeof module !== 'undefined' && module.exports) {
  module.exports = CONFIG;
}