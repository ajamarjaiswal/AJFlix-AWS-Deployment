
const API_BASE_URL =
  import.meta.env.VITE_API_BASE_URL || 'http://13.206.85.10/api'

export const TOKEN_KEY = 'ajflix_token'

export async function apiRequest(endpoint, options = {}) {
  const token = localStorage.getItem(TOKEN_KEY)

  const headers = {
    'Content-Type': 'application/json',
    ...options.headers,
  }

  if (token) {
    headers.Authorization = `Bearer ${token}`
  }

  let response

  try {
    response = await fetch(`${API_BASE_URL}${endpoint}`, {
      ...options,
      headers,
    })
  } catch {
    throw new Error('Unable to connect to AJFlix server.')
  }

  const data = await response.json().catch(() => ({}))

  if (!response.ok) {
    throw new Error(data.message || 'Something went wrong.')
  }

  return data
}
