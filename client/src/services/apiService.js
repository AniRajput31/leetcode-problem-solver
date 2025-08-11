import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

// Create axios instance with default config
const api = axios.create({
  baseURL: API_BASE_URL,
  timeout: 60000, // 60 seconds timeout for AI operations
  headers: {
    'Content-Type': 'application/json',
  },
});

// Request interceptor for logging
api.interceptors.request.use(
  (config) => {
    console.log(`Making ${config.method?.toUpperCase()} request to ${config.url}`);
    return config;
  },
  (error) => {
    console.error('Request error:', error);
    return Promise.reject(error);
  }
);

// Response interceptor for error handling
api.interceptors.response.use(
  (response) => {
    return response;
  },
  (error) => {
    console.error('API Error:', error);
    
    if (error.response) {
      // Server responded with error status
      const { status, data } = error.response;
      
      if (status === 429) {
        throw new Error('Too many requests. Please wait a moment and try again.');
      } else if (status === 500) {
        throw new Error(data.message || 'Server error occurred. Please try again.');
      } else if (status === 400) {
        throw new Error(data.error || 'Invalid request. Please check your input.');
      } else {
        throw new Error(data.error || `Request failed with status ${status}`);
      }
    } else if (error.request) {
      // Network error
      throw new Error('Network error. Please check your connection and try again.');
    } else {
      // Other error
      throw new Error(error.message || 'An unexpected error occurred.');
    }
  }
);

const apiService = {
  // Complete problem analysis
  async analyzeProblem(problemStatement, code = '') {
    try {
      const response = await api.post('/problem/analyze', {
        problemStatement,
        code
      });
      return response.data;
    } catch (error) {
      throw error;
    }
  },

  // Get progressive hints
  async getHints(problemStatement, currentCode = '', difficultyLevel = 'medium') {
    try {
      const response = await api.post('/problem/hints', {
        problemStatement,
        currentCode,
        difficultyLevel
      });
      return response.data;
    } catch (error) {
      throw error;
    }
  },

  // Get edge cases
  async getEdgeCases(problemStatement) {
    try {
      const response = await api.post('/problem/edge-cases', {
        problemStatement
      });
      return response.data;
    } catch (error) {
      throw error;
    }
  },

  // Get optimal approach
  async getOptimalApproach(problemStatement, currentApproach = '') {
    try {
      const response = await api.post('/problem/optimal-approach', {
        problemStatement,
        currentApproach
      });
      return response.data;
    } catch (error) {
      throw error;
    }
  },

  // Summarize problem
  async summarizeProblem(problemStatement) {
    try {
      const response = await api.post('/problem/summarize', {
        problemStatement
      });
      return response.data;
    } catch (error) {
      throw error;
    }
  },

  // Health check
  async healthCheck() {
    try {
      const response = await api.get('/health');
      return response.data;
    } catch (error) {
      throw error;
    }
  }
};

export default apiService; 