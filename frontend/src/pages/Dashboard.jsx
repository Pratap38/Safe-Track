import { useEffect, useState, useContext } from "react"
import { useNavigate } from "react-router-dom"
import { AuthContext } from "../context/AuthContext"
import DeviceCard from "../components/DeviceCard"
import "./Dashboard.css"

/* ─────────────────────────────────────────────────────────────
   SVG Icon Components
───────────────────────────────────────────────────────────── */

const Icons = {
  // Stats Icons
  devices: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="5" y="2" width="14" height="20" rx="2" ry="2"/>
      <line x1="12" y1="18" x2="12.01" y2="18"/>
    </svg>
  ),
  online: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/>
      <polyline points="22 4 12 14.01 9 11.01"/>
    </svg>
  ),
  offline: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10"/>
      <line x1="12" y1="8" x2="12" y2="12"/>
      <line x1="12" y1="16" x2="12.01" y2="16"/>
    </svg>
  ),
  
  // Avatar Icons
  child: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="8" r="4"/>
      <path d="M6 21v-2a4 4 0 0 1 4-4h4a4 4 0 0 1 4 4v2"/>
      <path d="M9 5c0-1 .5-2 1.5-2s1.5 1 1.5 2"/>
      <path d="M12 5c0-1 .5-2 1.5-2s1.5 1 1.5 2"/>
    </svg>
  ),
  woman: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="8" r="4"/>
      <path d="M6 21v-2a4 4 0 0 1 4-4h4a4 4 0 0 1 4 4v2"/>
      <path d="M8 5c1-2 3-3 4-3s3 1 4 3"/>
    </svg>
  ),
  student: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20"/>
      <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/>
      <line x1="8" y1="7" x2="16" y2="7"/>
      <line x1="8" y1="11" x2="14" y2="11"/>
    </svg>
  ),
  tracker: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="3"/>
      <path d="M12 2v2"/>
      <path d="M12 20v2"/>
      <path d="m4.93 4.93 1.41 1.41"/>
      <path d="m17.66 17.66 1.41 1.41"/>
      <path d="M2 12h2"/>
      <path d="M20 12h2"/>
      <path d="m6.34 17.66-1.41 1.41"/>
      <path d="m19.07 4.93-1.41 1.41"/>
    </svg>
  ),

  // Action Icons
  share: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="18" cy="5" r="3"/>
      <circle cx="6" cy="12" r="3"/>
      <circle cx="18" cy="19" r="3"/>
      <line x1="8.59" y1="13.51" x2="15.42" y2="17.49"/>
      <line x1="15.41" y1="6.51" x2="8.59" y2="10.49"/>
    </svg>
  ),
  track: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/>
      <circle cx="12" cy="10" r="3"/>
    </svg>
  ),
  clock: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10"/>
      <polyline points="12 6 12 12 16 14"/>
    </svg>
  ),
  close: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <line x1="18" y1="6" x2="6" y2="18"/>
      <line x1="6" y1="6" x2="18" y2="18"/>
    </svg>
  ),
  send: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <line x1="22" y1="2" x2="11" y2="13"/>
      <polygon points="22 2 15 22 11 13 2 9 22 2"/>
    </svg>
  ),
  link: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/>
      <path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/>
    </svg>
  ),
  checkCircle: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14"/>
      <polyline points="22 4 12 14.01 9 11.01"/>
    </svg>
  ),
  alertTriangle: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3Z"/>
      <line x1="12" y1="9" x2="12" y2="13"/>
      <line x1="12" y1="17" x2="12.01" y2="17"/>
    </svg>
  ),
  shield: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>
      <polyline points="9 12 11 14 15 10"/>
    </svg>
  ),
  plus: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <line x1="12" y1="5" x2="12" y2="19"/>
      <line x1="5" y1="12" x2="19" y2="12"/>
    </svg>
  ),
  radar: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M19.07 4.93A10 10 0 0 0 6.99 3.34"/>
      <path d="M4 6h.01"/>
      <path d="M2.29 9.62A10 10 0 1 0 21.31 8.35"/>
      <path d="M16.24 7.76A6 6 0 1 0 8.23 16.67"/>
      <path d="M12 18h.01"/>
      <path d="M17.99 11.66A6 6 0 0 1 15.77 16.67"/>
      <circle cx="12" cy="12" r="2"/>
      <path d="m13.41 10.59 5.66-5.66"/>
    </svg>
  ),
  battery: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="7" width="18" height="10" rx="2" ry="2"/>
      <line x1="22" y1="11" x2="22" y2="13"/>
      <line x1="6" y1="11" x2="6" y2="13"/>
      <line x1="10" y1="11" x2="10" y2="13"/>
      <line x1="14" y1="11" x2="14" y2="13"/>
    </svg>
  ),
  id: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="3" y="4" width="18" height="16" rx="2"/>
      <circle cx="9" cy="10" r="2"/>
      <path d="M15 8h2"/>
      <path d="M15 12h2"/>
      <path d="M7 16h10"/>
    </svg>
  ),
  location: (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/>
      <circle cx="12" cy="10" r="3"/>
    </svg>
  )
}

/* ─────────────────────────────────────────────────────────────
   Helpers
───────────────────────────────────────────────────────────── */

function resolveAvatar(device) {
  const hint = (device.category || device.device_type || device.type || "").toLowerCase()
  if (hint.includes("child") || hint.includes("kid"))    return { icon: Icons.child, cls: "db-device-card__avatar--child" }
  if (hint.includes("wom")   || hint.includes("girl"))   return { icon: Icons.woman, cls: "db-device-card__avatar--women" }
  if (hint.includes("student")|| hint.includes("teen"))  return { icon: Icons.student, cls: "db-device-card__avatar--student" }
  return { icon: Icons.tracker, cls: "db-device-card__avatar--default" }
}

function formatDate(val) {
  if (!val) return "—"
  const d = new Date(val)
  return isNaN(d) ? "—" : d.toLocaleDateString("en-IN", { day: "2-digit", month: "short", year: "numeric" })
}

/* ─────────────────────────────────────────────────────────────
   Share Device Access Modal
───────────────────────────────────────────────────────────── */
function ShareModal({ device, token, onClose }) {
  const [shareEmail, setShareEmail] = useState("")
  const [sharing, setSharing]       = useState(false)
  const [successMsg, setSuccessMsg] = useState("")
  const [errorMsg,   setErrorMsg]   = useState("")

  async function handleShareDevice() {
    if (!shareEmail) return

    setSharing(true)
    setSuccessMsg("")
    setErrorMsg("")

    try {
      const res = await fetch(
        "http://localhost:8000/api/devices/share/",
        {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
            Authorization: `Bearer ${token}`
          },
          body: JSON.stringify({
            device: device.id,
            userEmail: shareEmail,
            role: "viewer"
          })
        }
      )

      const data = await res.json()
      console.log("SHARE RESPONSE:", data)

      if (res.ok) {
        setSuccessMsg(`Access shared with ${shareEmail}`)
        setShareEmail("")
      } else {
        setErrorMsg(data.detail || "Share failed")
      }
    } catch (error) {
      console.error("Share error:", error)
      setErrorMsg("Network error — please try again")
    }

    setSharing(false)
  }

  const { icon } = resolveAvatar(device)

  function handleOverlayClick(e) {
    if (e.target === e.currentTarget) onClose()
  }

  return (
    <div
      className="db-modal-overlay"
      onClick={handleOverlayClick}
      role="dialog"
      aria-modal="true"
      aria-label="Share Device Access"
    >
      <div className="db-modal">
        <button
          className="db-modal__close"
          onClick={onClose}
          aria-label="Close modal"
        >
          {Icons.close}
        </button>

        <div className="db-modal__icon" aria-hidden="true">
          {Icons.link}
        </div>

        <div className="db-modal__title">Share Device Access</div>
        <p className="db-modal__sub">
          Invite someone via email to view this tracker. They'll get viewer access only.
        </p>

        <div className="db-modal__device-chip">
          <span className="db-modal__device-chip-icon" aria-hidden="true">{icon}</span>
          <span className="db-modal__device-chip-name">{device.name}</span>
        </div>

        <label className="db-modal__label" htmlFor="share-email">
          Recipient Email
        </label>
        <div className="db-modal__input-row">
          <input
            id="share-email"
            type="email"
            placeholder="Enter email address"
            value={shareEmail}
            onChange={(e) => setShareEmail(e.target.value)}
            onKeyDown={(e) => e.key === "Enter" && handleShareDevice()}
            className="db-modal__input"
            autoFocus
            aria-label="Email to share with"
          />
          <button
            onClick={handleShareDevice}
            disabled={sharing || !shareEmail}
            className="db-modal__share-btn"
            aria-label={sharing ? "Sharing…" : "Share access"}
          >
            {sharing ? (
              <>
                <span className="db-modal__spinner" aria-hidden="true" />
                Sharing…
              </>
            ) : (
              <>
                <span className="db-modal__btn-icon">{Icons.send}</span>
                Share
              </>
            )}
          </button>
        </div>

        {successMsg && (
          <div className="db-modal__success" role="status">
            <span className="db-modal__feedback-icon">{Icons.checkCircle}</span>
            {successMsg}
          </div>
        )}
        {errorMsg && (
          <div className="db-modal__error" role="alert">
            <span className="db-modal__feedback-icon">{Icons.alertTriangle}</span>
            {errorMsg}
          </div>
        )}
      </div>
    </div>
  )
}

/* ─────────────────────────────────────────────────────────────
   Topbar
───────────────────────────────────────────────────────────── */
function Topbar() {
  return (
    <header>
    </header>
  )
}

/* ─────────────────────────────────────────────────────────────
   Stats Strip
───────────────────────────────────────────────────────────── */
function StatsStrip({ total, online, offline }) {
  return (
    <div className="db-stats" role="region" aria-label="Device statistics">
      <div className="db-stat db-stat--total">
        <div className="db-stat__icon" aria-hidden="true">
          {Icons.devices}
        </div>
        <div className="db-stat__content">
          <div className="db-stat__label">Total Devices</div>
          <div className="db-stat__value">{total}</div>
          <div className="db-stat__note">Registered trackers</div>
        </div>
      </div>
      
      <div className="db-stat db-stat--online">
        <div className="db-stat__icon" aria-hidden="true">
          {Icons.online}
        </div>
        <div className="db-stat__content">
          <div className="db-stat__label">Online</div>
          <div className="db-stat__value">{online}</div>
          <div className="db-stat__note">Safe & active</div>
        </div>
      </div>
      
      <div className="db-stat db-stat--offline">
        <div className="db-stat__icon" aria-hidden="true">
          {Icons.offline}
        </div>
        <div className="db-stat__content">
          <div className="db-stat__label">Offline</div>
          <div className="db-stat__value">{offline}</div>
          <div className="db-stat__note">Needs attention</div>
        </div>
      </div>
    </div>
  )
}

/* ─────────────────────────────────────────────────────────────
   Enhanced Device Card
───────────────────────────────────────────────────────────── */
function EnhancedDeviceCard({ device, onClick }) {
  const { icon, cls } = resolveAvatar(device)
  const isOnline = device.OnlineStatus === "ONLINE"

  return (
    <article
      className="db-device-card"
      onClick={onClick}
      role="button"
      tabIndex={0}
      onKeyDown={e => e.key === "Enter" && onClick && onClick()}
      aria-label={`Device: ${device.name}`}
    >
      <div
        className={`db-device-card__stripe db-device-card__stripe--${isOnline ? "online" : "offline"}`}
        aria-hidden="true"
      />

      <div className="db-device-card__head">
        <div className={`db-device-card__avatar ${cls}`} aria-hidden="true">
          {icon}
        </div>
        <div
          className={`db-device-card__status-pill db-device-card__status-pill--${isOnline ? "online" : "offline"}`}
          role="status"
        >
          <span className="db-device-card__status-dot" aria-hidden="true" />
          {isOnline ? "Online" : "Offline"}
        </div>
      </div>

      <div className="db-device-card__name">{device.name}</div>
      <div className="db-device-card__category">
        {device.device_type || device.type || "Tracker"}
      </div>

      <div className="db-device-card__divider" />

      <div className="db-device-card__meta">
        <div className="db-device-card__meta-item">
          <div className="db-device-card__meta-icon">{Icons.id}</div>
          <div>
            <div className="db-device-card__meta-label">Device ID</div>
            <div className="db-device-card__meta-value">#{device.id}</div>
          </div>
        </div>
        <div className="db-device-card__meta-item">
          <div className="db-device-card__meta-icon">{Icons.location}</div>
          <div>
            <div className="db-device-card__meta-label">Location</div>
            <div className="db-device-card__meta-value">{device.location || "—"}</div>
          </div>
        </div>
        <div className="db-device-card__meta-item">
          <div className="db-device-card__meta-icon">{Icons.clock}</div>
          <div>
            <div className="db-device-card__meta-label">Last Seen</div>
            <div className="db-device-card__meta-value">{formatDate(device.last_seen)}</div>
          </div>
        </div>
        <div className="db-device-card__meta-item">
          <div className="db-device-card__meta-icon">{Icons.battery}</div>
          <div>
            <div className="db-device-card__meta-label">Battery</div>
            <div className="db-device-card__meta-value">
              {device.battery ? `${device.battery}%` : "—"}
            </div>
          </div>
        </div>
      </div>

      <div className="db-device-card__foot">
        <span className="db-device-card__last-seen">
          <span className="db-device-card__last-seen-icon">{Icons.clock}</span>
          Updated {formatDate(device.updated_at || device.last_seen)}
        </span>
        <button
          className="db-device-card__track-btn"
          onClick={e => e.stopPropagation()}
          aria-label={`Track ${device.name}`}
        >
          <span className="db-device-card__track-icon">{Icons.track}</span>
          Track
        </button>
      </div>
    </article>
  )
}

/* ─────────────────────────────────────────────────────────────
   Dashboard
───────────────────────────────────────────────────────────── */
function Dashboard() {
  const { token, refreshAccessToken } = useContext(AuthContext)
  const navigate = useNavigate()

  const [devices, setDevices] = useState([])
  const [loading, setLoading] = useState(true)
  const [shareModalDevice, setShareModalDevice] = useState(null)

  const onlineCount  = devices.filter(d => d.OnlineStatus === "ONLINE").length
  const offlineCount = devices.length - onlineCount

  const today = new Date().toLocaleDateString("en-IN", {
    weekday: "long", day: "numeric", month: "long",
  })

  useEffect(() => {
    async function fetchDevices() {
      if (!token) {
        console.log("No token found")
        setLoading(false)
        return
      }

      try {
        let res = await fetch(
          "http://localhost:8000/api/devices/",
          {
            headers: {
              "Authorization": `Bearer ${token}`,
              "Content-Type": "application/json"
            }
          }
        )

        if (res.status === 401) {
          const newToken = await refreshAccessToken()
          if (!newToken) {
            navigate("/")
            return
          }
          res = await fetch(
            "http://localhost:8000/api/devices/",
            {
              headers: {
                "Authorization": `Bearer ${newToken}`,
                "Content-Type": "application/json"
              }
            }
          )
        }

        const data = await res.json()
        console.log("DEVICES API RESPONSE:", data)

        if (res.ok) {
          const deviceList = data.results || data
          setDevices(deviceList)
        } else {
          console.log("API Error:", data)
        }
      } catch (error) {
        console.error("Fetch error:", error)
      } finally {
        setLoading(false)
      }
    }

    fetchDevices()
  }, [token])

  if (loading) {
    return (
      <div className="db-loading">
        <div className="db-loading__logo" aria-hidden="true">
          {Icons.shield}
        </div>
        <p className="db-loading__text">Fetching your devices…</p>
        <div className="db-loading__dots" aria-hidden="true">
          <span /><span /><span />
        </div>
      </div>
    )
  }

  return (
    <div className="db-page">
      <Topbar />

      <main className="db-main">
        <div className="db-hero">
          <div>
            <div className="db-hero__eyebrow">
              <span className="db-hero__eyebrow-dot" aria-hidden="true" />
              {today}
            </div>
            <h1 className="db-hero__title">
              My <em>Devices</em>
            </h1>
            <p className="db-hero__sub">
              Real-time safety tracking for your loved ones
            </p>
          </div>

          <button
            className="db-hero__share-btn"
            onClick={() => setShareModalDevice(devices[0] || null)}
            aria-label="Share device access"
          >
            <span className="db-hero__share-icon">{Icons.share}</span>
            Share Device Access
          </button>
        </div>

        <StatsStrip
          total={devices.length}
          online={onlineCount}
          offline={offlineCount}
        />

        <div className="db-sec-hdr">
          <div className="db-sec-hdr__left">
            <span className="db-sec-hdr__title">Registered Trackers</span>
            <span className="db-sec-hdr__badge">{devices.length}</span>
          </div>
        </div>

        <div className="db-grid" role="list" aria-label="Device list">
          {devices.length === 0 ? (
            <div className="db-empty" role="status">
              <div className="db-empty__icon" aria-hidden="true">
                {Icons.radar}
              </div>
              <div className="db-empty__title">No Devices Yet</div>
              <p className="db-empty__desc">
                Add your first tracker to start monitoring
                the safety of your family in real time.
              </p>
              <button className="db-empty__cta">
                <span className="db-empty__cta-icon">{Icons.plus}</span>
                Register First Device
              </button>
            </div>
          ) : (
            devices.map((device) => (
              <div key={device.id} role="listitem">
                <span style={{ display: "none" }}>
                  <DeviceCard device={device} />
                </span>
                <EnhancedDeviceCard
                  device={device}
                  onClick={() => navigate(`/device/${device.id}`)}
                />
              </div>
            ))
          )}
        </div>
      </main>

      {shareModalDevice && (
        <ShareModal
          device={shareModalDevice}
          token={token}
          onClose={() => setShareModalDevice(null)}
        />
      )}
    </div>
  )
}

export default Dashboard