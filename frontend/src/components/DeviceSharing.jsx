import { useState, useContext } from "react"
import { AuthContext } from "../context/AuthContext"

function DeviceSharing({ device }) {

  const { token } = useContext(AuthContext)

  const [shareEmail, setShareEmail] = useState("")
  const [sharing, setSharing] = useState(false)

  async function handleShareDevice() {

    if (!shareEmail) return

    setSharing(true)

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

        alert("Device shared successfully")
        setShareEmail("")

      } else {

        alert(data.detail || "Share failed")

      }

    } catch (error) {

      console.error("Share error:", error)

    }

    setSharing(false)
  }

  return (

    <div className="mt-4 border-t pt-4">

      <h3 className="text-lg font-semibold mb-2">
        Share Device
      </h3>

      <div className="flex gap-2">

        <input
          type="email"
          placeholder="Enter email"
          value={shareEmail}
          onChange={(e)=>setShareEmail(e.target.value)}
          className="flex-1 border p-2 rounded"
        />

        <button
          onClick={handleShareDevice}
          disabled={sharing}
          className="bg-blue-600 text-white px-4 py-2 rounded"
        >
          {sharing ? "Sharing..." : "Share"}
        </button>

      </div>

    </div>

  )
}

export default DeviceSharing