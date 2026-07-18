import { Link } from "react-router-dom"
import DeviceSharing from "./DeviceSharing"

function DeviceCard({ device }) {

  return (

    <div className="bg-white p-4 rounded shadow">

      <Link to={`/device/${device.id}`}>

        <h2 className="text-xl font-bold mb-2">
          {device.name}
        </h2>

        <p>Device ID: {device.deviceID}</p>

        <p>Battery: {device.batteryVoltage} V</p>

        <p>Last Seen: {device.last_Seen}</p>

      </Link>

      {/* Device Sharing UI */}
      <DeviceSharing device={device} />

    </div>

  )
}

export default DeviceCard