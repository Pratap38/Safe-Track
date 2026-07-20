// ═══════════════════════════════════════════════════════════════
// DeviceDetail.jsx - Device Tracking Detail Page
// SafeTrack - Family Location Intelligence
// ═══════════════════════════════════════════════════════════════

import { useEffect, useState, useContext, useRef, useMemo, useCallback } from "react"
import { useParams, useNavigate } from "react-router-dom"
import { AuthContext } from "../context/AuthContext"
import { MapContainer, TileLayer, Marker, Popup, Polyline, useMap } from "react-leaflet"
import L from "leaflet"
import "leaflet/dist/leaflet.css"
import "./DeviceDetail.css"
import iconUrl from "leaflet/dist/images/marker-icon.png"
import iconShadow from "leaflet/dist/images/marker-shadow.png"

const DefaultIcon = L.icon({
  iconUrl,
  shadowUrl: iconShadow
})

L.Marker.prototype.options.icon = DefaultIcon

// ═══════════════════════════════════════════════════════════════
// SVG ICONS
// ═══════════════════════════════════════════════════════════════

const IconArrowLeft = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M19 12H5M12 19l-7-7 7-7" />
  </svg>
)

const IconRefresh = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M23 4v6h-6M1 20v-6h6" />
    <path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15" />
  </svg>
)

const IconShare = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="18" cy="5" r="3" />
    <circle cx="6" cy="12" r="3" />
    <circle cx="18" cy="19" r="3" />
    <line x1="8.59" y1="13.51" x2="15.42" y2="17.49" />
    <line x1="15.41" y1="6.51" x2="8.59" y2="10.49" />
  </svg>
)

const IconDevice = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="5" y="2" width="14" height="20" rx="2" ry="2" />
    <line x1="12" y1="18" x2="12.01" y2="18" />
  </svg>
)

const IconClock = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10" />
    <polyline points="12 6 12 12 16 14" />
  </svg>
)

const IconBattery = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <rect x="1" y="6" width="18" height="12" rx="2" ry="2" />
    <line x1="23" y1="10" x2="23" y2="14" />
  </svg>
)

const IconSignal = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M5 12.55a11 11 0 0 1 14.08 0" />
    <path d="M1.42 9a16 16 0 0 1 21.16 0" />
    <path d="M8.53 16.11a6 6 0 0 1 6.95 0" />
    <circle cx="12" cy="20" r="1" />
  </svg>
)

const IconMapPin = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
    <circle cx="12" cy="10" r="3" />
  </svg>
)

const IconZoomIn = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="11" cy="11" r="8" />
    <line x1="21" y1="21" x2="16.65" y2="16.65" />
    <line x1="11" y1="8" x2="11" y2="14" />
    <line x1="8" y1="11" x2="14" y2="11" />
  </svg>
)

const IconZoomOut = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="11" cy="11" r="8" />
    <line x1="21" y1="21" x2="16.65" y2="16.65" />
    <line x1="8" y1="11" x2="14" y2="11" />
  </svg>
)

const IconLayers = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polygon points="12 2 2 7 12 12 22 7 12 2" />
    <polyline points="2 17 12 22 22 17" />
    <polyline points="2 12 12 17 22 12" />
  </svg>
)

const IconNavigation = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polygon points="3 11 22 2 13 21 11 13 3 11" />
  </svg>
)

const IconHistory = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M12 8v4l3 3" />
    <circle cx="12" cy="12" r="10" />
  </svg>
)

const IconCheckCircle = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
    <polyline points="22 4 12 14.01 9 11.01" />
  </svg>
)

const IconChevronLeft = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="15 18 9 12 15 6" />
  </svg>
)

const IconChevronRight = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polyline points="9 18 15 12 9 6" />
  </svg>
)

const IconSatellite = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="2" />
    <path d="M16.24 7.76a6 6 0 0 1 0 8.49m-8.48-.01a6 6 0 0 1 0-8.49m11.31-2.82a10 10 0 0 1 0 14.14m-14.14 0a10 10 0 0 1 0-14.14" />
  </svg>
)

const IconMap = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <polygon points="1 6 1 22 8 18 16 22 23 18 23 2 16 6 8 2 1 6" />
    <line x1="8" y1="2" x2="8" y2="18" />
    <line x1="16" y1="6" x2="16" y2="22" />
  </svg>
)

const IconInfo = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <circle cx="12" cy="12" r="10" />
    <line x1="12" y1="16" x2="12" y2="12" />
    <line x1="12" y1="8" x2="12.01" y2="8" />
  </svg>
)

const IconX = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <line x1="18" y1="6" x2="6" y2="18" />
    <line x1="6" y1="6" x2="18" y2="18" />
  </svg>
)

const IconMessage = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
  </svg>
)

// ═══════════════════════════════════════════════════════════════
// CUSTOM MAP MARKER COMPONENT
// ═══════════════════════════════════════════════════════════════

function createCustomIcon(name) {
  const initials = name
    ? name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2)
    : '?'

  return L.divIcon({
    className: 'custom-marker',
    html: `
      <div class="marker-pin">
        <div class="marker-wave"></div>
        <div class="marker-wave"></div>
        <div class="marker-wave"></div>
        <div class="marker-pin-inner">
          <div class="marker-avatar">${initials}</div>
        </div>
      </div>
    `,
    iconSize: [50, 50],
    iconAnchor: [25, 50],
    popupAnchor: [0, -50],
  })
}

// ═══════════════════════════════════════════════════════════════
// MAP CONTROLLER COMPONENT
// ═══════════════════════════════════════════════════════════════

function MapController({ center, zoom }) {
  const map = useMap()

  useEffect(() => {
    if (center) {
      map.setView(center, zoom || 15, { animate: true, duration: 0.5 })
    }
  }, [center, zoom, map])

  return null
}

// ═══════════════════════════════════════════════════════════════
// PATH LINE COMPONENT
// FIX 3: Removed unused `const map = useMap()` that caused warnings
// ═══════════════════════════════════════════════════════════════

function PathLine({ positions }) {
  // FIX 3: Removed `const map = useMap()` — it was unused and caused warnings

  useEffect(() => {
    if (positions.length > 1) {
      console.log("PathLine positions:", positions)
    }
  }, [positions])

  if (positions.length < 2) {
    return null
  }

  return (
    <Polyline
      positions={positions}
      pathOptions={{
        color: '#FF0000',
        weight: 4,
        opacity: 1,
        lineJoin: 'round',
        lineCap: 'round'
      }}
    />
  )
}

// ═══════════════════════════════════════════════════════════════
// LOADING COMPONENT
// ═══════════════════════════════════════════════════════════════

function LoadingScreen() {
  return (
    <div className="loading-container">
      <div className="loading-spinner" />
      <p className="loading-text">Loading device information</p>
      <div className="loading-pulse">
        <span />
        <span />
        <span />
      </div>
    </div>
  )
}

// ═══════════════════════════════════════════════════════════════
// MAIN DEVICE DETAIL COMPONENT
// ═══════════════════════════════════════════════════════════════

function DeviceDetail() {
  const { id } = useParams()
  const { token } = useContext(AuthContext)
  const navigate = useNavigate()
  const mapRef = useRef(null)
  const [path, setPath] = useState([])
  const [locationHistory, setLocationHistory] = useState([])

  const [device, setDevice] = useState(null)
  const [location, setLocation] = useState(null)
  const [ws, setWs] = useState(null)
  const [mapZoom, setMapZoom] = useState(15)
  const [isRefreshing, setIsRefreshing] = useState(false)
  const [leftSidebarOpen, setLeftSidebarOpen] = useState(true)
  const [rightSidebarOpen, setRightSidebarOpen] = useState(true)
  const [mapType, setMapType] = useState('standard')

  // Mobile bottom sheet state
  const [mobileSheet, setMobileSheet] = useState(null) // null, 'info', 'history', or 'message'

  // Dashboard OLED Message State
  const [messageText, setMessageText] = useState("")
  const [isSendingMessage, setIsSendingMessage] = useState(false)
  const [messageStatus, setMessageStatus] = useState(null) // { type: 'success' | 'error', text: string }
  const [messages, setMessages] = useState([]) // Store received messages

  // Helper function to safely parse coordinates
  const parseCoordinate = useCallback((value) => {
    const parsed = parseFloat(value)
    return isNaN(parsed) ? 0 : parsed
  }, [])

  // Helper function to create a coordinate pair
  const createCoordPair = useCallback((lat, lng) => {
    return [parseCoordinate(lat), parseCoordinate(lng)]
  }, [parseCoordinate])

  // Fetch device and location data
  useEffect(() => {
    async function fetchDevice() {
      try {
        const res = await fetch(
          `http://localhost:8000/api/devices/${id}/`,
          {
            headers: { Authorization: `Bearer ${token}` }
          }
        )
        const data = await res.json()
        console.log("DEVICE:", data)
        setDevice(data)
      } catch (error) {
        console.error("Error fetching device:", error)
      }
    }

    async function fetchLocation() {
      try {
        const res = await fetch(
          `http://localhost:8000/api/locations/history/?device_id=${id}`,
          {
            headers: { Authorization: `Bearer ${token}` }
          }
        )
        const data = await res.json()
        console.log("LOCATION:", data)

        const results = data.results || data
        if (results && results.length > 0) {
          setLocation(results[0])
          setLocationHistory(results)

          // FIX 2 (fetch): .reverse() so path goes oldest → newest
          const historyPath = results
            .map((loc) => createCoordPair(loc.latitude, loc.longitude))
            .filter(coord => coord[0] !== 0 && coord[1] !== 0)
            .reverse()

          console.log("Initial path created:", historyPath)
          setPath(historyPath)
        }
      } catch (error) {
        console.error("Error fetching location:", error)
      }
    }

    fetchDevice()
    fetchLocation()
  }, [id, token, createCoordPair])

  // WebSocket connection for live updates
  useEffect(() => {
    const socket = new WebSocket(
      `ws://localhost:8000/ws/device/${id}/`
    )

    socket.onopen = () => {
      console.log("WebSocket connected")
    }

    socket.onmessage = (event) => {
      try {
        const data = JSON.parse(event.data)
        console.log("WebSocket data:", data)

        // Handle message type
        if (data.type === "message") {
          console.log("Message received:", data.data)
          setMessages((prev) => [...prev, data.data])
          return
        }

        // Handle location type (original logic)
        const newLat = parseCoordinate(data.latitude || data.lat)
        const newLng = parseCoordinate(data.longitude || data.lng || data.lon)

        if (newLat !== 0 && newLng !== 0) {
          setLocation(data)
          setLocationHistory((prev) => [data, ...prev])

          // Append new live point at the end (newest last = correct order)
          setPath((prev) => {
            const newPath = [...prev, [newLat, newLng]]
            console.log("Path updated:", newPath)
            return newPath
          })
        }
      } catch (error) {
        console.error("Error parsing WebSocket message:", error)
      }
    }

    socket.onclose = () => {
      console.log("WebSocket disconnected")
    }

    socket.onerror = (error) => {
      console.error("WebSocket error:", error)
    }

    setWs(socket)

    return () => {
      if (socket.readyState === WebSocket.OPEN) {
        socket.close()
      }
    }
  }, [id, parseCoordinate])

  // Refresh data
  const handleRefresh = async () => {
    setIsRefreshing(true)
    try {
      const [deviceRes, locationRes] = await Promise.all([
        fetch(`http://localhost:8000/api/devices/${id}/`, {
          headers: { Authorization: `Bearer ${token}` }
        }),
        fetch(`http://localhost:8000/api/locations/history/?device_id=${id}`, {
          headers: { Authorization: `Bearer ${token}` }
        })
      ])

      const deviceData = await deviceRes.json()
      const locationData = await locationRes.json()

      setDevice(deviceData)
      const results = locationData.results || locationData
      if (results && results.length > 0) {
        setLocation(results[0])
        setLocationHistory(results)

        // FIX 2 (refresh): Added .reverse() to match fetch — oldest → newest
        const historyPath = results
          .map((loc) => createCoordPair(loc.latitude, loc.longitude))
          .filter(coord => coord[0] !== 0 && coord[1] !== 0)
          .reverse()

        setPath(historyPath)
      }
    } catch (error) {
      console.error("Refresh failed:", error)
      alert("Failed to refresh device data. Please check your connection.");
    } finally {
      setIsRefreshing(false)
    }
  }

  // Handle Share Location
  const handleShare = () => {
    const shareUrl = `${window.location.origin}/share/${device.deviceID}`
    navigator.clipboard.writeText(shareUrl)
      .then(() => alert("Link copied! Anyone can view live location."))
      .catch(() => alert("Copy failed. URL: " + shareUrl))
  }

  // Handle Send Message
  const handleSendMessage = async (e) => {
    e.preventDefault()
    if (!messageText.trim()) return

    setIsSendingMessage(true)
    setMessageStatus(null)

    try {
      const res = await fetch('http://localhost:8000/api/messages/send/', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        },
        body: JSON.stringify({
          deviceId: device.deviceID,
          text: messageText.trim()
        })
      })

      const data = await res.json()

      if (res.ok) {
        setMessageStatus({ type: 'success', text: 'Message sent successfully' })
        setMessageText("") // Clear input
      } else {
        setMessageStatus({
          type: 'error',
          text: data.error || (data.text && data.text[0]) || 'Failed to send message'
        })
      }
    } catch (error) {
      console.error("Error sending message:", error)
      setMessageStatus({ type: 'error', text: 'Network error. Please try again.' })
    } finally {
      setIsSendingMessage(false)
      // Auto-hide success message after 3 seconds
      setTimeout(() => {
        setMessageStatus(null)
      }, 3000)
    }
  }

  // Handle Navigation
  const handleNavigate = () => {
    if (location && location.latitude && location.longitude) {
      const lat = parseCoordinate(location.latitude)
      const lng = parseCoordinate(location.longitude)
      // Opens Google Maps routing to the specified destination
      window.open(`https://www.google.com/maps/dir/?api=1&destination=${lat},${lng}`, '_blank')
    }
  }

  // Custom map icon
  const customIcon = useMemo(() => {
    return device ? createCustomIcon(device.name) : null
  }, [device])

  // FIX 1: memoizedPath still needed, but key={memoizedPath.length} on
  // PathLine (below) forces Leaflet to re-render the polyline on every update
  const memoizedPath = useMemo(() => {
    console.log("Memoizing path with", path.length, "points")
    return path
  }, [path])

  // Calculate battery percentage and status
  const getBatteryInfo = (voltage) => {
    if (!voltage) return { percent: 0, status: 'low' }
    const minV = 3.0
    const maxV = 4.2
    const percent = Math.min(100, Math.max(0, ((voltage - minV) / (maxV - minV)) * 100))
    const status = percent > 50 ? 'high' : percent > 20 ? 'medium' : 'low'
    return { percent: Math.round(percent), status }
  }

  const batteryInfo = location ? getBatteryInfo(location.batteryVoltage) : { percent: 0, status: 'low' }

  // Format date/time
  const formatDateTime = (dateString) => {
    if (!dateString) return 'N/A'
    const date = new Date(dateString)
    return date.toLocaleString('en-US', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    })
  }

  const formatTime = (dateString) => {
    if (!dateString) return 'N/A'
    const date = new Date(dateString)
    return date.toLocaleString('en-US', {
      hour: '2-digit',
      minute: '2-digit',
      second: '2-digit'
    })
  }

  const formatDate = (dateString) => {
    if (!dateString) return 'N/A'
    const date = new Date(dateString)
    return date.toLocaleString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    })
  }

  // Get device initials
  const getInitials = (name) => {
    if (!name) return '?'
    return name.split(' ').map(n => n[0]).join('').toUpperCase().slice(0, 2)
  }

  // Handle map zoom
  const handleZoomIn = () => {
    setMapZoom(prev => Math.min(prev + 1, 18))
  }

  const handleZoomOut = () => {
    setMapZoom(prev => Math.max(prev - 1, 3))
  }

  // Toggle map type
  const toggleMapType = () => {
    setMapType(prev => prev === 'standard' ? 'satellite' : 'standard')
  }

  // Mobile sheet handlers
  const openMobileSheet = (type) => {
    setMobileSheet(type)
  }

  const closeMobileSheet = () => {
    setMobileSheet(null)
  }

  // Show loading state
  if (!device || !location) {
    return (
      <div className="device-detail-page">
        <LoadingScreen />
      </div>
    )
  }

  // Map tile layers
  const mapTiles = {
    standard: {
      url: "https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png",
      attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> &copy; <a href="https://carto.com/attributions">CARTO</a>'
    },
    satellite: {
      url: "https://server.arcgisonline.com/ArcGIS/rest/services/World_Imagery/MapServer/tile/{z}/{y}/{x}",
      attribution: '&copy; <a href="https://www.esri.com/">Esri</a>'
    }
  }

  // Current position for marker
  const currentPosition = createCoordPair(location.latitude, location.longitude)

  return (
    <div className="device-detail-page">
      {/* Page Header */}
      <header className="page-header">
        <div className="header-content">
          <div className="header-left">
            <button
              className="back-button"
              onClick={() => navigate(-1)}
              aria-label="Go back"
            >
              <IconArrowLeft />
            </button>

            <div className="device-title-section">
              <h1 className="device-name">
                {device.name}
                <span className="status-badge online">
                  Active
                </span>
              </h1>
              <p className="device-subtitle">
                <IconDevice />
                Device ID: {device.deviceID}
              </p>
            </div>
          </div>

          <div className="header-right">
            <button
              className={`header-btn ${isRefreshing ? 'refreshing' : ''}`}
              onClick={handleRefresh}
              disabled={isRefreshing}
            >
              <IconRefresh />
              <span>Refresh</span>
            </button>
            <button className="header-btn" onClick={handleShare}>
              <IconShare />
              <span>Share</span>
            </button>
            <button className="header-btn primary" onClick={handleNavigate}>
              <IconNavigation />
              <span>Navigate</span>
            </button>
          </div>
        </div>
      </header>

      {/* Debug Info - Remove in production */}
      {process.env.NODE_ENV === 'development' && (
        <div style={{
          position: 'fixed',
          bottom: 10,
          left: 10,
          background: 'rgba(0,0,0,0.8)',
          color: 'white',
          padding: '10px',
          borderRadius: '5px',
          zIndex: 9999,
          fontSize: '12px'
        }}>
          {/* <div>Path points: {path.length}</div> */}
          <div>Current: [{currentPosition[0].toFixed(4)}, {currentPosition[1].toFixed(4)}]</div>
        </div>
      )}

      {/* Main Content - Full Screen Map with Sidebars */}
      <main className="main-content-fullmap">
        {/* Left Sidebar - Device Info (Desktop Only) */}
        <aside className={`sidebar sidebar-left ${leftSidebarOpen ? 'open' : 'closed'}`}>
          <button
            className="sidebar-toggle sidebar-toggle-left"
            onClick={() => setLeftSidebarOpen(!leftSidebarOpen)}
          >
            {leftSidebarOpen ? <IconChevronLeft /> : <IconChevronRight />}
          </button>

          <div className="sidebar-content">
            <div className="sidebar-header">
              <div className="device-avatar-large">
                {getInitials(device.name)}
              </div>
              <h2>{device.name}</h2>
              <span className="status-indicator online">
                <span className="status-dot"></span>
                Online
              </span>
            </div>

            <div className="info-section">
              <div className="info-item">
                <div className="info-icon">
                  <IconDevice />
                </div>
                <div className="info-content">
                  <span className="info-label">Device ID</span>
                  <span className="info-value">{device.deviceID || 'N/A'}</span>
                  <span className="info-sub">Tracking device identifier</span>
                </div>
              </div>

              <div className="info-item">
                <div className="info-icon green">
                  <IconClock />
                </div>
                <div className="info-content">
                  <span className="info-label">Last Seen</span>
                  <span className="info-value">{formatDateTime(device.last_Seen)}</span>
                  <span className="info-sub">Last location update</span>
                </div>
              </div>

              <div className="info-item">
                <div className="info-icon orange">
                  <IconBattery />
                </div>
                <div className="info-content">
                  <span className="info-label">Battery Level</span>
                  <span className="info-value">{location.batteryVoltage || 'N/A'}V</span>
                  <div className="battery-visual">
                    <div className="battery-bar">
                      <div
                        className={`battery-fill ${batteryInfo.status}`}
                        style={{ width: `${batteryInfo.percent}%` }}
                      />
                    </div>
                    <span className="battery-percent">{batteryInfo.percent}%</span>
                  </div>
                </div>
              </div>

              <div className="info-item">
                <div className="info-icon teal">
                  <IconSignal />
                </div>
                <div className="info-content">
                  <span className="info-label">Signal Status</span>
                  <span className="info-value">Excellent</span>
                  <span className="info-sub">GPS signal strength</span>
                </div>
              </div>

              <div className="info-item">
                <div className="info-icon">
                  <IconMapPin />
                </div>
                <div className="info-content">
                  <span className="info-label">Current Location</span>
                  <span className="info-value-small">{parseCoordinate(location.latitude).toFixed(6)}</span>
                  <span className="info-value-small">{parseCoordinate(location.longitude).toFixed(6)}</span>
                </div>
              </div>

              <div className="info-item">
                <div className="info-icon">
                  <IconHistory />
                </div>
                <div className="info-content">
                  <span className="info-label">Path Points</span>
                  <span className="info-value">{path.length} points</span>
                  <span className="info-sub">Location trail</span>
                </div>
              </div>
            </div>

            {/* Message System - Left Sidebar */}
            <div className="message-section" style={{ marginTop: '0', padding: '15px', background: 'var(--bg-secondary)', borderRadius: '12px' }}>
              <h4 style={{ marginBottom: '10px', display: 'flex', alignItems: 'center', gap: '8px', fontSize: '14px', color: 'var(--text-secondary)' }}>
                <IconMessage /> Send Display Message
              </h4>
              <form onSubmit={handleSendMessage} style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
                <input
                  type="text"
                  value={messageText}
                  onChange={(e) => setMessageText(e.target.value.slice(0, 100))}
                  placeholder="Type message (max 100 chars)..."
                  maxLength={100}
                  disabled={isSendingMessage}
                  style={{
                    padding: '10px',
                    borderRadius: '8px',
                    border: '1px solid var(--border-color)',
                    background: 'var(--bg-primary)',
                    color: 'var(--text-primary)'
                  }}
                />
                <button
                  type="submit"
                  disabled={isSendingMessage || !messageText.trim()}
                  style={{
                    padding: '10px',
                    borderRadius: '8px',
                    background: 'var(--accent-primary)',
                    color: 'white',
                    border: 'none',
                    cursor: (isSendingMessage || !messageText.trim()) ? 'not-allowed' : 'pointer',
                    opacity: (isSendingMessage || !messageText.trim()) ? 0.6 : 1,
                    display: 'flex',
                    justifyContent: 'center',
                    alignItems: 'center',
                    gap: '8px',
                    fontWeight: 600
                  }}
                >
                  {isSendingMessage ? 'Sending...' : 'Send Message'}
                </button>
              </form>
              {messageStatus && (
                <div style={{ marginTop: '10px', fontSize: '13px', textAlign: 'center', color: messageStatus.type === 'success' ? '#4CAF50' : '#F44336' }}>
                  {messageStatus.text}
                </div>
              )}
              {messages.length > 0 && (
                <div style={{ marginTop: '15px', paddingTop: '10px', borderTop: '1px solid var(--border-color)' }}>
                  <p style={{ fontSize: '12px', color: 'var(--text-secondary)', marginBottom: '8px' }}>Recent Messages</p>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '8px', maxHeight: '200px', overflowY: 'auto' }}>
                    {messages.map((msg) => (
                      <div key={msg.id} style={{ padding: '8px', borderRadius: '6px', background: 'var(--bg-primary)', borderLeft: '2px solid var(--accent-primary)', fontSize: '12px' }}>
                        <p style={{ margin: '0 0 3px 0', fontWeight: '600', color: 'var(--accent-primary)' }}>{msg.sender_name}</p>
                        <p style={{ margin: '0 0 3px 0', color: 'var(--text-primary)' }}>{msg.text}</p>
                        <p style={{ margin: '0', fontSize: '11px', color: 'var(--text-secondary)' }}>{new Date(msg.created_at).toLocaleTimeString()}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <div className="sidebar-footer">
              <div className="location-verified">
                <IconCheckCircle />
                <span>Location verified</span>
              </div>
            </div>
          </div>
        </aside>

        {/* Map Container - Full Screen */}
        <div className="map-fullscreen-container">
          <MapContainer
            ref={mapRef}
            center={currentPosition}
            zoom={mapZoom}
            style={{ height: "100%", width: "100%" }}
            zoomControl={false}
            attributionControl={true}
          >
            <TileLayer
              attribution={mapTiles[mapType].attribution}
              url={mapTiles[mapType].url}
            />

            <MapController
              center={currentPosition}
              zoom={mapZoom}
            />

            {/* FIX 1: key={memoizedPath.length} forces Leaflet to re-mount
                the Polyline whenever a new point is added, fixing the
                "polyline frozen after first render" bug in react-leaflet */}
            <PathLine key={memoizedPath.length} positions={memoizedPath} />

            {customIcon && (
              <Marker
                position={currentPosition}
                icon={customIcon}
              >
                <Popup className="custom-popup-wrapper">
                  <div className="custom-popup">
                    <div className="popup-header">
                      <div className="popup-avatar">
                        {getInitials(device.name)}
                      </div>
                      <div className="popup-title">
                        <h4>{device.name}</h4>
                        <p>Last updated: {formatDateTime(device.last_Seen)}</p>
                      </div>
                    </div>
                    <div className="popup-details">
                      <div className="popup-detail-row">
                        <IconMapPin />
                        <span>
                          <strong>Lat:</strong> {parseCoordinate(location.latitude).toFixed(6)}
                        </span>
                      </div>
                      <div className="popup-detail-row">
                        <IconMapPin />
                        <span>
                          <strong>Lng:</strong> {parseCoordinate(location.longitude).toFixed(6)}
                        </span>
                      </div>
                      <div className="popup-detail-row">
                        <IconBattery />
                        <span>
                          <strong>Battery:</strong> {location.batteryVoltage}V ({batteryInfo.percent}%)
                        </span>
                      </div>
                      <div className="popup-detail-row">
                        <IconHistory />
                        <span>
                          <strong>Path:</strong> {path.length} points
                        </span>
                      </div>
                    </div>
                  </div>
                </Popup>
              </Marker>
            )}
          </MapContainer>

          {/* Map Controls Overlay */}
          <div className="map-controls-overlay">
            <div className="map-controls-group">
              <button
                className="map-control-btn"
                onClick={handleZoomIn}
                aria-label="Zoom in"
              >
                <IconZoomIn />
              </button>
              <button
                className="map-control-btn"
                onClick={handleZoomOut}
                aria-label="Zoom out"
              >
                <IconZoomOut />
              </button>
            </div>
            <div className="map-controls-group">
              <button
                className={`map-control-btn ${mapType === 'satellite' ? 'active' : ''}`}
                onClick={toggleMapType}
                aria-label="Toggle map type"
                title={mapType === 'standard' ? 'Switch to Satellite' : 'Switch to Standard'}
              >
                {mapType === 'standard' ? <IconSatellite /> : <IconMap />}
              </button>
              <button
                className="map-control-btn"
                aria-label="Map layers"
              >
                <IconLayers />
              </button>
            </div>
          </div>

          {/* Map Type Indicator */}
          <div className="map-type-indicator">
            {mapType === 'satellite' ? (
              <>
                <IconSatellite />
                <span>Satellite View</span>
              </>
            ) : (
              <>
                <IconMap />
                <span>Standard View</span>
              </>
            )}
          </div>

          {/* Mobile FAB Buttons */}
          <div className="mobile-fab-container">
            <button
              className="mobile-fab message-fab"
              onClick={() => openMobileSheet('message')}
              aria-label="Send Message"
            >
              <IconMessage />
              <span>Message</span>
            </button>
            <button
              className="mobile-fab info-fab"
              onClick={() => openMobileSheet('info')}
              aria-label="Device Info"
            >
              <IconInfo />
              <span>Info</span>
            </button>
            <button
              className="mobile-fab history-fab"
              onClick={() => openMobileSheet('history')}
              aria-label="Location History"
            >
              <IconHistory />
              <span>History</span>
            </button>
          </div>
        </div>

        {/* Right Sidebar - Location History (Desktop Only) */}
        <aside className={`sidebar sidebar-right ${rightSidebarOpen ? 'open' : 'closed'}`}>
          <button
            className="sidebar-toggle sidebar-toggle-right"
            onClick={() => setRightSidebarOpen(!rightSidebarOpen)}
          >
            {rightSidebarOpen ? <IconChevronRight /> : <IconChevronLeft />}
          </button>

          <div className="sidebar-content">
            <div className="sidebar-header-simple">
              <div className="history-header-icon">
                <IconHistory />
              </div>
              <div>
                <h3>Location History</h3>
                <p>{locationHistory.length} records</p>
              </div>
            </div>

            <div className="history-list">
              {locationHistory.map((loc, index) => (
                <div
                  key={loc.id || index}
                  className={`history-item ${index === 0 ? 'current' : ''}`}
                >
                  <div className="history-marker">
                    <div className="history-dot"></div>
                    {index < locationHistory.length - 1 && <div className="history-line"></div>}
                  </div>
                  <div className="history-content">
                    <div className="history-time">
                      <span className="time">{formatTime(loc.timestamp || loc.created_at)}</span>
                      <span className="date">{formatDate(loc.timestamp || loc.created_at)}</span>
                    </div>
                    <div className="history-coords">
                      <div className="coord">
                        <span className="coord-label">Lat:</span>
                        <span className="coord-value">{parseCoordinate(loc.latitude).toFixed(6)}</span>
                      </div>
                      <div className="coord">
                        <span className="coord-label">Lng:</span>
                        <span className="coord-value">{parseCoordinate(loc.longitude).toFixed(6)}</span>
                      </div>
                    </div>
                    {loc.batteryVoltage && (
                      <div className="history-battery">
                        <IconBattery />
                        <span>{loc.batteryVoltage}V</span>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </aside>

        {/* Mobile Bottom Sheet Overlay */}
        <div
          className={`mobile-sheet-overlay ${mobileSheet ? 'visible' : ''}`}
          onClick={closeMobileSheet}
        />

        {/* Mobile Bottom Sheet - Info */}
        <div className={`mobile-bottom-sheet ${mobileSheet === 'info' ? 'open' : ''}`}>
          <div className="mobile-sheet-handle" />
          <div className="mobile-sheet-header">
            <div className="mobile-sheet-title">
              <div className="mobile-sheet-title-icon info">
                <IconInfo />
              </div>
              <div>
                <h3>Device Information</h3>
                <p>Real-time device status</p>
              </div>
            </div>
            <button className="mobile-sheet-close" onClick={closeMobileSheet}>
              <IconX />
            </button>
          </div>
          <div className="mobile-sheet-content">
            {/* Device Header */}
            <div className="mobile-device-header">
              <div className="mobile-device-avatar">
                {getInitials(device.name)}
              </div>
              <div className="mobile-device-info">
                <h4>{device.name}</h4>
                <span className="mobile-device-status">
                  Online
                </span>
              </div>
            </div>

            {/* Info Grid */}
            <div className="mobile-info-grid">
              <div className="mobile-info-card">
                <div className="mobile-info-card-header">
                  <div className="mobile-info-card-icon">
                    <IconDevice />
                  </div>
                  <span className="mobile-info-card-label">Device ID</span>
                </div>
                <div className="mobile-info-card-value">{device.deviceID || 'N/A'}</div>
                <div className="mobile-info-card-sub">Tracking identifier</div>
              </div>

              <div className="mobile-info-card">
                <div className="mobile-info-card-header">
                  <div className="mobile-info-card-icon green">
                    <IconClock />
                  </div>
                  <span className="mobile-info-card-label">Last Seen</span>
                </div>
                <div className="mobile-info-card-value">{formatDateTime(device.last_Seen)}</div>
                <div className="mobile-info-card-sub">Last update</div>
              </div>

              <div className="mobile-info-card">
                <div className="mobile-info-card-header">
                  <div className="mobile-info-card-icon orange">
                    <IconBattery />
                  </div>
                  <span className="mobile-info-card-label">Battery</span>
                </div>
                <div className="mobile-info-card-value">{location.batteryVoltage || 'N/A'}V</div>
                <div className="mobile-battery-bar">
                  <div className="bar">
                    <div
                      className={`fill ${batteryInfo.status}`}
                      style={{ width: `${batteryInfo.percent}%` }}
                    />
                  </div>
                  <span className="percent">{batteryInfo.percent}%</span>
                </div>
              </div>

              <div className="mobile-info-card">
                <div className="mobile-info-card-header">
                  <div className="mobile-info-card-icon teal">
                    <IconSignal />
                  </div>
                  <span className="mobile-info-card-label">Signal</span>
                </div>
                <div className="mobile-info-card-value">Excellent</div>
                <div className="mobile-info-card-sub">GPS strength</div>
              </div>

              <div className="mobile-info-card full-width">
                <div className="mobile-info-card-header">
                  <div className="mobile-info-card-icon">
                    <IconMapPin />
                  </div>
                  <span className="mobile-info-card-label">Current Location</span>
                </div>
                <div className="mobile-coords">
                  <div className="mobile-coord-item">
                    <label>Latitude</label>
                    <span>{parseCoordinate(location.latitude).toFixed(6)}</span>
                  </div>
                  <div className="mobile-coord-item">
                    <label>Longitude</label>
                    <span>{parseCoordinate(location.longitude).toFixed(6)}</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Mobile Bottom Sheet - History */}
        <div className={`mobile-bottom-sheet ${mobileSheet === 'history' ? 'open' : ''}`}>
          <div className="mobile-sheet-handle" />
          <div className="mobile-sheet-header">
            <div className="mobile-sheet-title">
              <div className="mobile-sheet-title-icon history">
                <IconHistory />
              </div>
              <div>
                <h3>Location History</h3>
                <p>{locationHistory.length} records</p>
              </div>
            </div>
            <button className="mobile-sheet-close" onClick={closeMobileSheet}>
              <IconX />
            </button>
          </div>
          <div className="mobile-sheet-content">
            <div className="mobile-history-list">
              {locationHistory.map((loc, index) => (
                <div
                  key={loc.id || index}
                  className={`mobile-history-item ${index === 0 ? 'current' : ''}`}
                >
                  <div className="mobile-history-marker">
                    <div className="mobile-history-dot"></div>
                    {index < locationHistory.length - 1 && <div className="mobile-history-line"></div>}
                  </div>
                  <div className="mobile-history-content">
                    <div className="mobile-history-time">
                      <span className="time">{formatTime(loc.timestamp || loc.created_at)}</span>
                      <span className="date">{formatDate(loc.timestamp || loc.created_at)}</span>
                    </div>
                    <div className="mobile-history-coords">
                      <div className="mobile-history-coord">
                        <label>Lat:</label>
                        <span>{parseCoordinate(loc.latitude).toFixed(6)}</span>
                      </div>
                      <div className="mobile-history-coord">
                        <label>Lng:</label>
                        <span>{parseCoordinate(loc.longitude).toFixed(6)}</span>
                      </div>
                    </div>
                    {loc.batteryVoltage && (
                      <div className="mobile-history-battery">
                        <IconBattery />
                        <span>{loc.batteryVoltage}V</span>
                      </div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Mobile Bottom Sheet - Message */}
        <div className={`mobile-bottom-sheet ${mobileSheet === 'message' ? 'open' : ''}`}>
          <div className="mobile-sheet-handle" />
          <div className="mobile-sheet-header">
            <div className="mobile-sheet-title">
              <div className="mobile-sheet-title-icon history" style={{ background: 'var(--accent-primary)' }}>
                <IconMessage />
              </div>
              <div>
                <h3>Send Message</h3>
                <p>Display text on device OLED</p>
              </div>
            </div>
            <button className="mobile-sheet-close" onClick={closeMobileSheet}>
              <IconX />
            </button>
          </div>
          <div className="mobile-sheet-content">
            <div style={{ padding: '10px 0' }}>
              <form onSubmit={handleSendMessage} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
                <textarea
                  value={messageText}
                  onChange={(e) => setMessageText(e.target.value.slice(0, 100))}
                  placeholder="Type a message (max 100 chars)..."
                  maxLength={100}
                  disabled={isSendingMessage}
                  rows={3}
                  style={{
                    padding: '12px',
                    borderRadius: '12px',
                    border: '1px solid var(--border-color)',
                    background: 'var(--bg-secondary)',
                    color: 'var(--text-primary)',
                    fontFamily: 'inherit',
                    resize: 'none',
                    fontSize: '16px'
                  }}
                />
                <button
                  type="submit"
                  disabled={isSendingMessage || !messageText.trim()}
                  style={{
                    padding: '14px',
                    borderRadius: '12px',
                    background: 'var(--accent-primary)',
                    color: 'white',
                    border: 'none',
                    fontWeight: '600',
                    fontSize: '16px',
                    cursor: (isSendingMessage || !messageText.trim()) ? 'not-allowed' : 'pointer',
                    opacity: (isSendingMessage || !messageText.trim()) ? 0.6 : 1,
                  }}
                >
                  {isSendingMessage ? 'Sending...' : 'Send Message'}
                </button>
              </form>
              {messageStatus && (
                <div style={{ marginTop: '15px', padding: '10px', borderRadius: '8px', background: messageStatus.type === 'success' ? 'rgba(76, 175, 80, 0.1)' : 'rgba(244, 67, 54, 0.1)', color: messageStatus.type === 'success' ? '#4CAF50' : '#F44336', textAlign: 'center' }}>
                  {messageStatus.text}
                </div>
              )}
              {messages.length > 0 && (
                <div style={{ marginTop: '20px', borderTop: '1px solid var(--border-color)', paddingTop: '15px' }}>
                  <h4 style={{ marginBottom: '12px', color: 'var(--text-secondary)' }}>Recent Messages</h4>
                  <div style={{ display: 'flex', flexDirection: 'column', gap: '10px', maxHeight: '300px', overflowY: 'auto' }}>
                    {messages.map((msg) => (
                      <div key={msg.id} style={{ padding: '10px', borderRadius: '8px', background: 'var(--bg-secondary)', borderLeft: '3px solid var(--accent-primary)' }}>
                        <p style={{ margin: '0 0 5px 0', fontWeight: '600', fontSize: '14px', color: 'var(--text-primary)' }}>{msg.sender_name}</p>
                        <p style={{ margin: '0 0 5px 0', fontSize: '14px', color: 'var(--text-primary)' }}>{msg.text}</p>
                        <p style={{ margin: '0', fontSize: '12px', color: 'var(--text-secondary)' }}>{new Date(msg.created_at).toLocaleTimeString()}</p>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      </main>
    </div>
  )
}

export default DeviceDetail