// import { createContext, useState } from "react"

// export const AuthContext = createContext()

// export function AuthProvider({ children }) {

//   const [token, setToken] = useState(
//     localStorage.getItem("token")
//   )

//   const login = (jwtToken) => {
//     localStorage.setItem("token", jwtToken)
//     setToken(jwtToken)
//   }

//   const logout = () => {
//     localStorage.removeItem("token")
//     setToken(null)
//   }

//   return (
//     <AuthContext.Provider value={{ token, login, logout }}>
//       {children}
//     </AuthContext.Provider>
//   )
// }

import { createContext, useState, useCallback } from "react"

export const AuthContext = createContext()

export function AuthProvider({ children }) {

  const [token, setToken] = useState(
    localStorage.getItem("token")
  )

  const login = (accessToken, refreshToken) => {
    localStorage.setItem("token", accessToken)
    localStorage.setItem("refresh", refreshToken)
    setToken(accessToken)
  }

  const logout = () => {
    localStorage.removeItem("token")
    localStorage.removeItem("refresh")
    setToken(null)
  }

  const refreshAccessToken = useCallback(async () => {
    const refresh = localStorage.getItem("refresh")
    if (!refresh) { logout(); return null }

    try {
      const res = await fetch("http://localhost:8000/api/auth/token/refresh/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ refresh })
      })

      if (res.ok) {
        const data = await res.json()
        localStorage.setItem("token", data.access)
        setToken(data.access)
        return data.access
      } else {
        logout()
        return null
      }
    } catch {
      logout()
      return null
    }
  }, [])

  return (
    <AuthContext.Provider value={{ token, login, logout, refreshAccessToken }}>
      {children}
    </AuthContext.Provider>
  )
}