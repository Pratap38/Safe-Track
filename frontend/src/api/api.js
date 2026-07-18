const API_BASE = "http://localhost:8000/api"

export async function apiRequest(endpoint, method="GET", data=null, token=null) {

  const headers = {
    "Content-Type": "application/json"
  }

  if (token) {
    headers["Authorization"] = `Bearer ${token}`
  }

  const response = await fetch(`${API_BASE}${endpoint}`, {
    method,
    headers,
    body: data ? JSON.stringify(data) : null
  })

  return response.json()
}