import { useEffect, useState, useCallback, useMemo } from "react"
import { useParams } from "react-router-dom"
import { MapContainer, TileLayer, Marker, Popup, Polyline, useMap } from "react-leaflet"
import L from "leaflet"
import "leaflet/dist/leaflet.css"

const BASE_URL = "http://localhost:8000"
const WS_URL   = "ws://localhost:8000"

function MapController({ center }) {
  const map = useMap()
  useEffect(() => {
    if (center) map.setView(center, 15, { animate: true, duration: 0.5 })
  }, [center, map])
  return null
}

function createIcon(name) {
  const initials = name
    ? name.split(" ").map(n => n[0]).join("").toUpperCase().slice(0, 2)
    : "?"
  return L.divIcon({
    className: "",
    html: `<div style="
      width:40px;height:40px;border-radius:50%;
      background:#3b82f6;border:3px solid white;
      display:flex;align-items:center;justify-content:center;
      color:white;font-weight:bold;font-size:13px;
      box-shadow:0 2px 8px rgba(0,0,0,0.4)">
      ${initials}
    </div>`,
    iconSize: [40, 40],
    iconAnchor: [20, 20],
    popupAnchor: [0, -24],
  })
}

function PathLine({ positions }) {
  if (positions.length < 2) return null
  return (
    <Polyline
      positions={positions}
      pathOptions={{ color: "#3b82f6", weight: 4, opacity: 0.8 }}
    />
  )
}

export default function PublicShareMap() {
  const { deviceId } = useParams()
  const [location, setLocation]     = useState(null)
  const [deviceName, setDeviceName] = useState("")
  const [path, setPath]             = useState([])
  const [error, setError]           = useState(null)

  const parseCoord = useCallback((v) => {
    const p = parseFloat(v)
    return isNaN(p) ? 0 : p
  }, [])

  // Initial fetch
  useEffect(() => {
    fetch(`${BASE_URL}/api/devices/${deviceId}/public/`)
      .then(r => r.json())
      .then(data => {
        if (data.error) { setError(data.error); return }
        setDeviceName(data.name || deviceId)
        setLocation(data)
        setPath([[parseCoord(data.latitude), parseCoord(data.longitude)]])
      })
      .catch(() => setError("Could not load location."))
  }, [deviceId, parseCoord])

  // Public WebSocket
  useEffect(() => {
    const socket = new WebSocket(`${WS_URL}/ws/shared-device/${deviceId}/`)

    socket.onmessage = (e) => {
      try {
        const data = JSON.parse(e.data)
        const lat  = parseCoord(data.latitude)
        const lng  = parseCoord(data.longitude)
        if (lat && lng) {
          setLocation(data)
          setPath(prev => [...prev, [lat, lng]])
        }
      } catch (_) {}
    }

    socket.onerror = () => setError("Live tracking unavailable.")

    return () => {
      if (socket.readyState === WebSocket.OPEN) socket.close()
    }
  }, [deviceId, parseCoord])

  const icon     = useMemo(() => createIcon(deviceName), [deviceName])
  const position = location
    ? [parseCoord(location.latitude), parseCoord(location.longitude)]
    : null

  const fmtTime = (s) => {
    if (!s) return "N/A"
    return new Date(s).toLocaleString("en-IN", {
      month: "short", day: "numeric",
      hour: "2-digit", minute: "2-digit"
    })
  }

  if (error) return (
    <div style={{
      height: "100vh", display: "flex", flexDirection: "column",
      alignItems: "center", justifyContent: "center",
      background: "#0f172a", color: "white", gap: 12
    }}>
      <div style={{ fontSize: 48 }}>📍</div>
      <h2 style={{ margin: 0 }}>Location Unavailable</h2>
      <p style={{ color: "#94a3b8" }}>{error}</p>
    </div>
  )

  if (!location || !position) return (
    <div style={{
      height: "100vh", display: "flex", flexDirection: "column",
      alignItems: "center", justifyContent: "center",
      background: "#0f172a", color: "white", gap: 16
    }}>
      <div style={{
        width: 48, height: 48,
        border: "4px solid #3b82f6",
        borderTop: "4px solid transparent",
        borderRadius: "50%",
        animation: "spin 1s linear infinite"
      }} />
      <p style={{ color: "#94a3b8" }}>Loading live location...</p>
      <style>{`@keyframes spin { to { transform: rotate(360deg) } }`}</style>
    </div>
  )

  return (
    <div style={{ height: "100vh", width: "100vw", position: "relative" }}>

      {/* Top bar */}
      <div style={{
        position: "absolute", top: 0, left: 0, right: 0, zIndex: 1000,
        background: "rgba(15,23,42,0.92)",
        backdropFilter: "blur(10px)",
        padding: "12px 20px",
        display: "flex", alignItems: "center", justifyContent: "space-between",
        borderBottom: "1px solid rgba(255,255,255,0.08)"
      }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <div style={{
            width: 36, height: 36, borderRadius: "50%",
            background: "#3b82f6",
            display: "flex", alignItems: "center", justifyContent: "center",
            color: "white", fontWeight: "bold", fontSize: 13
          }}>
            {deviceName.split(" ").map(n => n[0]).join("").toUpperCase().slice(0,2) || "?"}
          </div>
          <div>
            <div style={{ color: "white", fontWeight: 600, fontSize: 15 }}>
              {deviceName}
            </div>
            <div style={{ color: "#22c55e", fontSize: 12, display: "flex", alignItems: "center", gap: 4 }}>
              <span style={{
                width: 7, height: 7, borderRadius: "50%",
                background: "#22c55e", display: "inline-block"
              }} />
              Live Tracking
            </div>
          </div>
        </div>

        <div style={{ color: "#94a3b8", fontSize: 12, textAlign: "right" }}>
          <div>Last seen: {fmtTime(location.last_Seen)}</div>
          {location.batteryVoltage && <div>🔋 {location.batteryVoltage}V</div>}
        </div>
      </div>

      {/* Map */}
      <MapContainer
        center={position}
        zoom={15}
        style={{ height: "100%", width: "100%" }}
        zoomControl={true}
        attributionControl={true}
      >
        <TileLayer
          url="https://{s}.basemaps.cartocdn.com/rastertiles/voyager/{z}/{x}/{y}{r}.png"
          attribution='&copy; OpenStreetMap &copy; CARTO'
        />
        <MapController center={position} />
        <PathLine key={path.length} positions={path} />
        {icon && (
          <Marker position={position} icon={icon}>
            <Popup>
              <div style={{ minWidth: 140 }}>
                <strong>{deviceName}</strong><br />
                Lat: {parseCoord(location.latitude).toFixed(6)}<br />
                Lng: {parseCoord(location.longitude).toFixed(6)}<br />
                {location.batteryVoltage && <>🔋 {location.batteryVoltage}V<br /></>}
                🕐 {fmtTime(location.last_Seen)}
              </div>
            </Popup>
          </Marker>
        )}
      </MapContainer>

      {/* Bottom coords badge */}
      <div style={{
        position: "absolute", bottom: 16, left: "50%",
        transform: "translateX(-50%)", zIndex: 1000,
        background: "rgba(15,23,42,0.88)",
        backdropFilter: "blur(10px)",
        border: "1px solid rgba(255,255,255,0.1)",
        borderRadius: 12, padding: "8px 20px",
        color: "#94a3b8", fontSize: 12,
        display: "flex", alignItems: "center", gap: 8
      }}>
        <span>📍</span>
        <span>
          {parseCoord(location.latitude).toFixed(6)}, {parseCoord(location.longitude).toFixed(6)}
        </span>
      </div>
    </div>
  )
}