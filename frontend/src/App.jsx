import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom"

import Login from "./pages/Login"
import Register from "./pages/Register"
import Dashboard from "./pages/Dashboard"
import DeviceDetail from "./pages/DeviceDetail"
import Home from "./pages/Home"
import Instruction from "./pages/Instruction"
import About from "./pages/About"
import PublicShareMap from "./pages/PublicShareMap"
import './App.css'

// Pages where Navibar and Footer should NOT appear
const hiddenLayoutRoutes = ["/login", "/register", "/dashboard", "/device"]

const Layout = ({ children }) => {
  const location = useLocation();
  const hideLayout = hiddenLayoutRoutes.some(route =>
    location.pathname.startsWith(route)
  );

  // FIX: You must return the children so the routes can render!
  return (
    <>
      {children}
    </>
  );
};

function App() {
  return (
    <BrowserRouter>
      <Layout>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/usage" element={<Instruction />} />
          <Route path="/about" element={<About />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/dashboard" element={<Dashboard />} />
          <Route path="/device/:id" element={<DeviceDetail />} />
          <Route path="/share/:deviceId" element={<PublicShareMap />} />
        </Routes>
      </Layout>
    </BrowserRouter>
  )
}

export default App