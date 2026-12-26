// Base URL for API calls:
// - Empty in local dev (uses Vite proxy -> http://localhost:5000)
// - Set VITE_API_URL in Vercel/Netlify to your deployed Render backend URL
const API_BASE = (import.meta.env.VITE_API_URL || '').replace(/\/$/, '');

function getToken() {
  return localStorage.getItem('minisocial_token');
}

// Reusable fetch helper that attaches the JWT token and parses JSON errors
async function request(path, options = {}) {
  const token = getToken();
  const headers = {
    'Content-Type': 'application/json',
    ...options.headers,
  };

  if (token) {
    headers.Authorization = `Bearer ${token}`;
  }

  const response = await fetch(`${API_BASE}${path}`, {
    ...options,
    headers,
  });

  const data = await response.json().catch(() => ({}));

  if (!response.ok) {
    throw new Error(data.message || 'Something went wrong. Please try again.');
  }

  return data;
}

// Auth API helpers
export function signupUser(username, email, password) {
  return request('/api/auth/signup', {
    method: 'POST',
    body: JSON.stringify({ username, email, password }),
  });
}

export function loginUser(email, password) {
  return request('/api/auth/login', {
    method: 'POST',
    body: JSON.stringify({ email, password }),
  });
}

export function fetchCurrentUser() {
  return request('/api/auth/me');
}

// Post API helpers
export function fetchPosts({ page = 1, limit = 10, filter = 'all', userId = '' } = {}) {
  const params = new URLSearchParams({
    page: String(page),
    limit: String(limit),
    filter,
  });
  if (filter === 'mine' && userId) {
    params.set('userId', userId);
  }
  return request(`/api/posts?${params.toString()}`);
}

export function createPost({ text, image }) {
  return request('/api/posts', {
    method: 'POST',
    body: JSON.stringify({ text, image }),
  });
}

export function toggleLikePost(postId) {
  return request(`/api/posts/${postId}/like`, {
    method: 'POST',
  });
}

export function addCommentToPost(postId, text) {
  return request(`/api/posts/${postId}/comment`, {
    method: 'POST',
    body: JSON.stringify({ text }),
  });
}

export function deletePostById(postId) {
  return request(`/api/posts/${postId}`, {
    method: 'DELETE',
  });
}
