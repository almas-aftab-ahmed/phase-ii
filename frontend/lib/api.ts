// api.ts - Utility functions for API calls with JWT authentication

interface ApiOptions extends RequestInit {
  token?: string;
}

export const apiCall = async (endpoint: string, options: ApiOptions = {}) => {
  const { token, headers, ...restOptions } = options;

  const config: RequestInit = {
    headers: {
      'Content-Type': 'application/json',
      ...headers,
    },
    ...restOptions,
  };

  if (token) {
    (config.headers as Record<string, string>)['Authorization'] = `Bearer ${token}`;
  }

  // Use the proxy API route to forward requests to the backend
  const response = await fetch(`/api/proxy${endpoint}`, config);

  if (!response.ok) {
    const errorData = await response.json().catch(() => ({}));
    throw new Error(errorData.detail || `API request failed: ${response.status} ${response.statusText}`);
  }

  return response.json();
};

// Auth API functions
export const authAPI = {
  login: (email: string, password: string) =>
    apiCall('/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    }),

  register: (name: string, email: string, password: string) =>
    apiCall('/auth/register', {
      method: 'POST',
      body: JSON.stringify({ name, email, password }),
    }),

  verifyToken: (token: string) =>
    apiCall('/auth/verify', {
      method: 'POST',
      token,
    }),
};

// Todo API functions
export const todoAPI = {
  getAll: (token: string) =>
    apiCall('/todos', { token }),

  create: (token: string, todo: { title: string; description?: string }) =>
    apiCall('/todos', {
      method: 'POST',
      body: JSON.stringify(todo),
      token,
    }),

  update: (token: string, id: number, todo: { title: string; description?: string }) =>
    apiCall(`/todos/${id}`, {
      method: 'PUT',
      body: JSON.stringify(todo),
      token,
    }),

  toggleComplete: (token: string, id: number) =>
    apiCall(`/todos/${id}/complete`, {
      method: 'PATCH',
      token,
    }),

  delete: (token: string, id: number) =>
    apiCall(`/todos/${id}`, {
      method: 'DELETE',
      token,
    }),
};