// API service for communicating with backend database

const API_BASE_URL = '/api';

// Helper function to get auth headers
const getAuthHeaders = () => {
  const user = JSON.parse(localStorage.getItem('challengeHub_user') || '{}');
  return {
    'Content-Type': 'application/json',
    'x-username': user.username || '',
    'x-user-role': user.role || ''
  };
};

// Helper function to handle API responses
const handleResponse = async (response) => {
  if (!response.ok) {
    const error = await response.json().catch(() => ({ error: 'Network error' }));
    throw new Error(error.error || `HTTP ${response.status}`);
  }
  return response.json();
};

// Authentication API
export const authAPI = {
  login: async (username, password) => {
    const response = await fetch(`${API_BASE_URL}/auth/login`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ username, password })
    });
    return handleResponse(response);
  },

  getMe: async () => {
    const response = await fetch(`${API_BASE_URL}/auth/me`, {
      headers: getAuthHeaders()
    });
    return handleResponse(response);
  }
};

// Challenges API
export const challengesAPI = {
  getAll: async () => {
    const response = await fetch(`${API_BASE_URL}/challenges`);
    return handleResponse(response);
  },

  getById: async (id) => {
    const response = await fetch(`${API_BASE_URL}/challenges/${id}`);
    return handleResponse(response);
  },

  create: async (challengeData) => {
    const response = await fetch(`${API_BASE_URL}/challenges`, {
      method: 'POST',
      headers: getAuthHeaders(),
      body: JSON.stringify(challengeData)
    });
    return handleResponse(response);
  },

  update: async (id, challengeData) => {
    const response = await fetch(`${API_BASE_URL}/challenges/${id}`, {
      method: 'PUT',
      headers: getAuthHeaders(),
      body: JSON.stringify(challengeData)
    });
    return handleResponse(response);
  },

  delete: async (id) => {
    const response = await fetch(`${API_BASE_URL}/challenges/${id}`, {
      method: 'DELETE',
      headers: getAuthHeaders()
    });
    return handleResponse(response);
  }
};

// Acceptances API
export const acceptancesAPI = {
  getAll: async (filters = {}) => {
    const params = new URLSearchParams(filters);
    const response = await fetch(`${API_BASE_URL}/acceptances?${params}`);
    return handleResponse(response);
  },

  accept: async (username, challengeId, committedDate) => {
    const response = await fetch(`${API_BASE_URL}/acceptances`, {
      method: 'POST',
      headers: getAuthHeaders(),
      body: JSON.stringify({ username, challengeId, committedDate })
    });
    return handleResponse(response);
  },

  updateStatus: async (id, status) => {
    const response = await fetch(`${API_BASE_URL}/acceptances/${id}`, {
      method: 'PUT',
      headers: getAuthHeaders(),
      body: JSON.stringify({ status })
    });
    return handleResponse(response);
  },

  withdraw: async (id) => {
    const response = await fetch(`${API_BASE_URL}/acceptances/${id}`, {
      method: 'DELETE',
      headers: getAuthHeaders()
    });
    return handleResponse(response);
  }
};

// Submissions API
export const submissionsAPI = {
  getAll: async (filters = {}) => {
    const params = new URLSearchParams(filters);
    const response = await fetch(`${API_BASE_URL}/submissions?${params}`);
    return handleResponse(response);
  },

  submit: async (submissionData) => {
    const response = await fetch(`${API_BASE_URL}/submissions`, {
      method: 'POST',
      headers: getAuthHeaders(),
      body: JSON.stringify(submissionData)
    });
    return handleResponse(response);
  },

  getById: async (id) => {
    const response = await fetch(`${API_BASE_URL}/submissions/${id}`);
    return handleResponse(response);
  },

  delete: async (id) => {
    const response = await fetch(`${API_BASE_URL}/submissions/${id}`, {
      method: 'DELETE',
      headers: getAuthHeaders()
    });
    return handleResponse(response);
  }
};

// Users API
export const usersAPI = {
  getAll: async () => {
    const response = await fetch(`${API_BASE_URL}/users`);
    return handleResponse(response);
  },

  getByUsername: async (username) => {
    const response = await fetch(`${API_BASE_URL}/users/${username}`);
    return handleResponse(response);
  },

  getLeaderboard: async () => {
    const response = await fetch(`${API_BASE_URL}/users/leaderboard/rankings`);
    return handleResponse(response);
  },

  updatePoints: async (username, points) => {
    const response = await fetch(`${API_BASE_URL}/users/${username}/points`, {
      method: 'PUT',
      headers: getAuthHeaders(),
      body: JSON.stringify({ points })
    });
    return handleResponse(response);
  }
};

// Export default API object
const api = {
  auth: authAPI,
  challenges: challengesAPI,
  acceptances: acceptancesAPI,
  submissions: submissionsAPI,
  users: usersAPI
};

export default api;
