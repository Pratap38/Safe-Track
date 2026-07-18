// ═══════════════════════════════════════════════════════════════
// Register.jsx - Professional Register matching Login style
// SafeTrack - Location Intelligence Platform
// ═══════════════════════════════════════════════════════════════

import { useState, useEffect } from "react"
import { useNavigate, Link } from "react-router-dom"
import "./Register.css"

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

const IconMail = () => (
  <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
    <polyline points="22,6 12,13 2,6" />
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

const IconUserPlus = () => (
  <svg width="28" height="28" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
    <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
    <circle cx="9" cy="7" r="4" />
    <line x1="19" y1="8" x2="19" y2="14" />
    <line x1="22" y1="11" x2="16" y2="11" />
  </svg>
)

// ═══════════════════════════════════════════════════════════════
// PAGE LOADER — identical beacon style as Login
// ═══════════════════════════════════════════════════════════════

function PageLoader({ onComplete }) {
  useEffect(() => {
    const timer = setTimeout(() => onComplete(), 2500)
    return () => clearTimeout(timer)
  }, [onComplete])

  return (
    <div className="rg-page-loader">
      <div className="rg-loader-content">

        {/* Animated beacon logo */}
        <div className="rg-loader-logo">
          <div className="rg-loader-pulse rg-loader-pulse-1" />
          <div className="rg-loader-pulse rg-loader-pulse-2" />
          <div className="rg-loader-pulse rg-loader-pulse-3" />
          <div className="rg-loader-icon">
            <IconBeacon />
          </div>
        </div>

        {/* Brand */}
        <h1 className="rg-loader-brand">
          Safe<span>Track</span>
        </h1>
        <p className="rg-loader-tagline">Create Your Account</p>

        {/* Loading bar */}
        <div className="rg-loader-bar">
          <div className="rg-loader-bar-fill" />
        </div>

      </div>
    </div>
  )
}

// ═══════════════════════════════════════════════════════════════
// FORM LOADING BEACON — identical to Login
// ═══════════════════════════════════════════════════════════════

function LoadingBeacon() {
  return (
    <div className="rg-beacon-wrapper">
      <div className="rg-beacon">
        <div className="rg-beacon-pulse rg-beacon-pulse-1" />
        <div className="rg-beacon-pulse rg-beacon-pulse-2" />
        <div className="rg-beacon-pulse rg-beacon-pulse-3" />
        <div className="rg-beacon-core">
          <div className="rg-beacon-inner" />
        </div>
      </div>
      <span className="rg-beacon-text">Creating account...</span>
    </div>
  )
}

// ═══════════════════════════════════════════════════════════════
// MAIN REGISTER COMPONENT
// ═══════════════════════════════════════════════════════════════

export default function Register() {
  const navigate = useNavigate()

  const [pageLoaded, setPageLoaded] = useState(false)
  const [username,   setUsername]   = useState("")
  const [email,      setEmail]      = useState("")
  const [password,   setPassword]   = useState("")
  const [showPw,     setShowPw]     = useState(false)
  const [loading,    setLoading]    = useState(false)
  const [status,     setStatus]     = useState(null)

  async function handleSubmit(e) {
    e?.preventDefault()

    if (!username || !email || !password) {
      setStatus({ type: "error", msg: "Please complete all fields." })
      return
    }

    setLoading(true)
    setStatus(null)

    try {
      const res = await fetch("http://localhost:8000/api/auth/register/", {
        method:  "POST",
        headers: { "Content-Type": "application/json" },
        body:    JSON.stringify({ username, email, password }),
      })

      if (res.status === 201) {
        setStatus({ type: "success", msg: "Account created! Redirecting to sign in…" })
        setTimeout(() => navigate("/"), 1400)
      } else {
        const data = await res.json().catch(() => ({}))
        setStatus({ type: "error", msg: data.message || "Registration failed. Please try again." })
      }
    } catch {
      setStatus({ type: "error", msg: "Unable to reach server. Please try again." })
    } finally {
      setLoading(false)
    }
  }

  // Show loader first
  if (!pageLoaded) {
    return <PageLoader onComplete={() => setPageLoaded(true)} />
  }

  return (
    <div className="rg-container">
      <div className="rg-content">

        {/* ── LEFT PANEL ─────────────────────────────── */}
        <div className="rg-left-panel">

          {/* Brand */}
          <div className="rg-brand">
            <div className="rg-logo-icon">
              <IconBeacon />
            </div>
            <div className="rg-brand-text">
              <h1 className="rg-brand-name">Safe<span>Track</span></h1>
              <p className="rg-brand-tagline">Location Intelligence</p>
            </div>
          </div>

          {/* Hero */}
          <div className="rg-hero">
            <h2>
              Start your<br />
              <strong>journey today.</strong>
            </h2>
            <p>
              Create a free SafeTrack account and get real-time peace of mind —
              know exactly where your family is, always.
            </p>
          </div>

          {/* Features */}
          <div className="rg-features">
            {[
              "Set up in under 2 minutes",
              "Track unlimited family members",
              "Instant SOS & safety alerts",
              "100% private & encrypted",
            ].map((f, i) => (
              <div key={i} className="rg-feature-item">
                <div className="rg-feature-dot" />
                <span>{f}</span>
              </div>
            ))}
          </div>

        </div>

        {/* ── RIGHT PANEL ────────────────────────────── */}
        <div className="rg-right-panel">
          <div className="rg-form-card">

            {/* Card header */}
            <div className="rg-form-header">
              <div className="rg-form-icon-wrap">
                <IconUserPlus />
              </div>
              <div className="rg-form-badge">New Account</div>
              <h2 className="rg-form-title">Create account</h2>
              <p className="rg-form-subtitle">
                Join SafeTrack and keep your family safe, always.
              </p>
            </div>

            <div className="rg-form-divider" />

            {/* Form */}
            <form className="rg-form-body" onSubmit={handleSubmit}>

              {/* Username */}
              <div className="rg-field">
                <label className="rg-field-label" htmlFor="rg-username">
                  Username
                </label>
                <div className="rg-field-wrap">
                  <span className="rg-field-icon"><IconUser /></span>
                  <input
                    id="rg-username"
                    type="text"
                    className="rg-field-input"
                    placeholder="Choose a username"
                    value={username}
                    onChange={e => setUsername(e.target.value)}
                    autoComplete="username"
                    disabled={loading}
                  />
                </div>
              </div>

              {/* Email */}
              <div className="rg-field">
                <label className="rg-field-label" htmlFor="rg-email">
                  Email Address
                </label>
                <div className="rg-field-wrap">
                  <span className="rg-field-icon"><IconMail /></span>
                  <input
                    id="rg-email"
                    type="email"
                    className="rg-field-input"
                    placeholder="your@email.com"
                    value={email}
                    onChange={e => setEmail(e.target.value)}
                    autoComplete="email"
                    disabled={loading}
                  />
                </div>
              </div>

              {/* Password */}
              <div className="rg-field">
                <label className="rg-field-label" htmlFor="rg-password">
                  Password
                </label>
                <div className="rg-field-wrap">
                  <span className="rg-field-icon"><IconLock /></span>
                  <input
                    id="rg-password"
                    type={showPw ? "text" : "password"}
                    className="rg-field-input"
                    placeholder="Create a strong password"
                    value={password}
                    onChange={e => setPassword(e.target.value)}
                    autoComplete="new-password"
                    disabled={loading}
                  />
                  <button
                    type="button"
                    className="rg-pw-toggle"
                    onClick={() => setShowPw(v => !v)}
                    disabled={loading}
                  >
                    {showPw ? <IconEyeOff /> : <IconEye />}
                  </button>
                </div>
              </div>

              {/* Options row */}
              <div className="rg-options-row">
                <label className="rg-remember">
                  <input type="checkbox" disabled={loading} />
                  <span>I agree to the Terms of Service</span>
                </label>
                <div className="rg-login-link">
                  Already registered?{" "}
                  <Link to="/">Sign in</Link>
                </div>
              </div>

              {/* Submit */}
              <button
                type="submit"
                className="rg-submit-btn"
                disabled={loading}
              >
                <span className="rg-btn-content">
                  {loading ? <LoadingBeacon /> : "Create Account"}
                </span>
              </button>

              {/* Status */}
              {status && (
                <div
                  key={status.msg}
                  className={`rg-status ${status.type === "error" ? "rg-status-error" : "rg-status-success"}`}
                >
                  <span className="rg-status-icon">
                    {status.type === "error" ? <IconX /> : <IconCheck />}
                  </span>
                  {status.msg}
                </div>
              )}

            </form>

            {/* Footer */}
            <div className="rg-form-footer">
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