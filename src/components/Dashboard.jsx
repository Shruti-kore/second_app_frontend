import { useAuth } from "../auth/AuthContext"
import { useNavigate, Outlet } from "react-router-dom"
import "./style.css"

export default function Dashboard() {
  const { user, logout } = useAuth()
  const navigate = useNavigate()

  const handleLogout = () => {
    logout()
    navigate("/")
  }

  return (
    <div className="dashboard-wrapper">
      <header className="dashboard-header">
        <h3>Welcome, {user?.fullName}</h3>
        <button onClick={handleLogout}>Logout</button>
      </header>

   
        <Outlet />
      
    </div>
  )
}