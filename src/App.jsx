import { Routes, Route, Navigate } from "react-router-dom"
import Login from "./components/Login"
import Registration from "./components/Registration"
import Dashboard from "./components/Dashboard"
import ProtectedRoute from "./routes/ProtectedRoute"
import { useAuth } from "./auth/AuthContext"
import "./components/style.css"



function App() {
  const { user } = useAuth()

  return (
    <Routes>
      <Route path="/" element={user ? <Navigate to="/dashboard" /> : <Login />} />
      <Route path="/registration" element={<Registration />} />
      <Route
        path="/dashboard"
        element={
          <ProtectedRoute>
            <Dashboard />
          </ProtectedRoute>
        }
      />
    </Routes>
  )
}

export default App