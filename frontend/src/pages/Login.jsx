// ═══════════════════════════════════════════════════════════════
// Login.jsx - Professional Login with Loading Animation
// SafeTrack - Location Intelligence Platform
// ═══════════════════════════════════════════════════════════════

import { useState, useContext, useEffect } from "react"
import { AuthContext } from "../context/AuthContext.jsx"
import { useNavigate, Link } from "react-router-dom"
import "./Login.css"

// ═══════════════════════════════════════════════════════════════
// SVG ICONS
// ═══════════════════════════════════════════════════════════════

const IconBeacon = () => (
  <svg viewBox="0 0 50 50" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full h-full">
    <path d="M25 5C14 5 5 14 5 25" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" className="text-primary-500 opacity-30" />
    <path d="M25 5C36 5 45 14 45 25" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" className="text-primary-500 opacity-30" />
    <path d="M25 10C16.7 10 10 16.7 10 25" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" className="text-primary-500 opacity-50" />
    <path d="M25 10C33.3 10 40 16.7 40 25" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" className="text-primary-500 opacity-50" />
    <path d="M25 15C19.5 15 15 19.5 15 25" stroke="currentColor" strokeWidth="2" strokeLinecap="round" className="text-primary-500 opacity-70" />
    <path d="M25 15C30.5 15 35 19.5 35 25" stroke="currentColor" strokeWidth="2" strokeLinecap="round" className="text-primary-500 opacity-70" />
    <circle cx="25" cy="25" r="6" className="fill-primary-500" />
    <circle cx="25" cy="25" r="3" className="fill-white" />
    <path d="M25 31V42" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" className="text-primary-500" />
    <circle cx="25" cy="44" r="2" className="fill-primary-500 opacity-60" />
  </svg>
)

const IconUser = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
    <circle cx="12" cy="7" r="4" />
  </svg>
)

const IconLock = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <rect x="3" y="11" width="18" height="11" rx="2" />
    <path d="M7 11V7a5 5 0 0 1 10 0v4" />
  </svg>
)

const IconEye = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
    <circle cx="12" cy="12" r="3" />
  </svg>
)

const IconEyeOff = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94" />
    <path d="M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.5 0 0 1-2.16 3.19" />
    <line x1="1" y1="1" x2="23" y2="23" />
  </svg>
)

const IconCheck = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="20 6 9 17 4 12" />
  </svg>
)

const IconX = () => (
  <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
    <line x1="18" y1="6" x2="6" y2="18" />
    <line x1="6" y1="6" x2="18" y2="18" />
  </svg>
)

const IconLogin = () => (
  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4" />
    <polyline points="10 17 15 12 10 7" />
    <line x1="15" y1="12" x2="3" y2="12" />
  </svg>
)

// ═══════════════════════════════════════════════════════════════
// INITIAL PAGE LOADING SCREEN
// ═══════════════════════════════════════════════════════════════

function PageLoader({ onComplete }) {
  useEffect(() => {
    // Auto-complete after 2.5 seconds
    const timer = setTimeout(() => {
      onComplete()
    }, 2500)

    return () => clearTimeout(timer)
  }, [onComplete])

  return (
    <div className="page-loader">
      <div className="page-loader-content">
        {/* Animated Logo */}
        <div className="loader-logo">
          {/* Pulse rings */}
          <div className="loader-pulse-ring loader-pulse-1" />
          <div className="loader-pulse-ring loader-pulse-2" />
          <div className="loader-pulse-ring loader-pulse-3" />
          
          {/* Core icon */}
          <div className="loader-icon">
            <IconBeacon />
          </div>
        </div>

        {/* Brand name */}
        <h1 className="loader-brand">
          Safe<span>Track</span>
        </h1>
        <p className="loader-tagline">Location Intelligence</p>

        {/* Loading bar */}
        <div className="loader-bar">
          <div className="loader-bar-fill" />
        </div>
      </div>
    </div>
  )
}

// ═══════════════════════════════════════════════════════════════
// FORM LOADING ANIMATION - Beacon Pulse
// ═══════════════════════════════════════════════════════════════

function LoadingBeacon() {
  return (
    <div className="loading-beacon-wrapper">
      <div className="loading-beacon">
        {/* Pulse rings */}
        <div className="beacon-pulse beacon-pulse-1" />
        <div className="beacon-pulse beacon-pulse-2" />
        <div className="beacon-pulse beacon-pulse-3" />
        
        {/* Core */}
        <div className="beacon-core">
          <div className="beacon-inner" />
        </div>
      </div>
      <span className="loading-text">Signing in...</span>
    </div>
  )
}

// ═══════════════════════════════════════════════════════════════
// MAIN LOGIN COMPONENT
// ═══════════════════════════════════════════════════════════════

export default function Login() {
  const { login } = useContext(AuthContext)
  const navigate = useNavigate()

  const [pageLoaded, setPageLoaded] = useState(false)
  const [username, setUsername] = useState("")
  const [password, setPassword] = useState("")
  const [showPassword, setShowPassword] = useState(false)
  const [loading, setLoading] = useState(false)
  const [status, setStatus] = useState(null)

  // API call
  async function handleSubmit(e) {
    e?.preventDefault()
    
    if (!username || !password) {
      setStatus({ type: "error", msg: "Please complete all fields." })
      return
    }
    
    setLoading(true)
    setStatus(null)

    try {
      const res = await fetch("http://localhost:8000/api/auth/login/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
      })
      const data = await res.json()

     if (res.ok && data.access) {
  setStatus({ type: "success", msg: "Welcome back! Redirecting…" })
  login(data.access, data.refresh)  // ← refresh token bhi pass karo
  setTimeout(() => navigate("/dashboard"), 1000)
}else {
        setStatus({ type: "error", msg: data.message || "Incorrect username or password." })
      }
    } catch {
      setStatus({ type: "error", msg: "Unable to reach server. Please try again." })
    } finally {
      setLoading(false)
    }
  }

  // Show loading screen first
  if (!pageLoaded) {
    return <PageLoader onComplete={() => setPageLoaded(true)} />
  }

  return (
    <div className="login-container">
      {/* Main Content */}
      <div className="login-content">
        {/* Left Panel - Brand & Features */}
        <div className="left-panel">
          {/* Brand Logo */}
          <div className="brand">
            <div className="logo-icon">
              <IconBeacon />
            </div>
            <div className="brand-text">
              <h1 className="brand-name">
                Safe<span>Track</span>
              </h1>
              <p className="brand-tagline">Location Intelligence</p>
            </div>
          </div>

          {/* Hero Section */}
          <div className="hero">
            <h2>
              Always know<br />
              <strong>where they are.</strong>
            </h2>
            <p>
              Real-time location tracking designed for families. 
              Precision, privacy, and peace of mind — in one elegant app.
            </p>
          </div>

          {/* Features List */}
          <div className="features">
            {[
              "Live GPS updates every 30 seconds",
              "Instant arrival & departure alerts",
              "End-to-end encrypted location data",
              "Works on all devices, anywhere",
            ].map((feature, index) => (
              <div key={index} className="feature-item">
                <div className="feature-dot" />
                <span>{feature}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Right Panel - Login Form */}
        <div className="right-panel">
          <div className="form-card">
            {/* Header */}
            <div className="form-header">
              {/* <div className="form-icon-wrap">
               
              </div> */}
            
              <h2 className="form-title">Welcome back</h2>
              <p className="form-subtitle">
                Sign in to view your family's live location and activity.
              </p>
            </div>

            <div className="form-divider" />

            {/* Form */}
            <form className="form-body" onSubmit={handleSubmit}>
              {/* Username field */}
              <div className="field">
                <label className="field-label" htmlFor="username">
                  Username
                </label>
                <div className="field-input-wrap">
                  <span className="field-icon">
                    <IconUser />
                  </span>
                  <input
                    id="username"
                    type="text"
                    className="field-input"
                    placeholder="Enter your username"
                    value={username}
                    onChange={(e) => setUsername(e.target.value)}
                    autoComplete="username"
                    disabled={loading}
                  />
                </div>
              </div>

              {/* Password field */}
              <div className="field">
                <label className="field-label" htmlFor="password">
                  Password
                </label>
                <div className="field-input-wrap">
                  <span className="field-icon">
                    <IconLock />
                  </span>
                  <input
                    id="password"
                    type={showPassword ? "text" : "password"}
                    className="field-input"
                    placeholder="Enter your password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    autoComplete="current-password"
                    disabled={loading}
                  />
                  <button
                    type="button"
                    className="password-toggle"
                    onClick={() => setShowPassword(!showPassword)}
                    aria-label={showPassword ? "Hide password" : "Show password"}
                    disabled={loading}
                  >
                    {showPassword ? <IconEyeOff /> : <IconEye />}
                  </button>
                </div>
              </div>

              {/* Options row */}
              <div className="options-row">
                <label className="remember-check">
                  <input type="checkbox" disabled={loading} />
                  <span>Keep me signed in</span>
                </label>
                <div className="register-link">
                  Don't have an account?{" "}
                  <Link to="/register">Register first</Link>
                </div>
              </div>

              {/* Submit button */}
              <button
                type="submit"
                className="submit-button"
                disabled={loading}
              >
                <span className="button-content">
                  {loading ? (
                    <LoadingBeacon />
                  ) : (
                    "Sign In"
                  )}
                </span>
              </button>

              {/* Status message */}
              {status && (
                <div
                  key={status.msg}
                  className={`status-message ${
                    status.type === "error" ? "status-error" : "status-success"
                  }`}
                >
                  <span className="status-icon">
                    {status.type === "error" ? <IconX /> : <IconCheck />}
                  </span>
                  {status.msg}
                </div>
              )}
            </form>

            {/* Footer */}
            <div className="form-footer">
              Protected by 256-bit encryption &nbsp;·&nbsp;{" "}
              <a href="#">Privacy Policy</a>
              <br />
              SafeTrack v2.0 &nbsp;·&nbsp; <a href="#">Support</a>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}