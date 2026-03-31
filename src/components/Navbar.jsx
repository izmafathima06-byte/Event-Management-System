import { Link, useNavigate } from "react-router-dom";
import { useState, useEffect } from "react";
import "../styles/Navbar.css";

function Navbar() {

  const navigate = useNavigate();

  const [user, setUser] = useState(null);

  useEffect(() => {

  const updateUser = () => {
    const storedUser = JSON.parse(localStorage.getItem("user"));
    setUser(storedUser);
  };

  updateUser();

  window.addEventListener("storage", updateUser);

  return () => window.removeEventListener("storage", updateUser);

}, []);

  const handleLogout = () => {

    localStorage.removeItem("user");

    setUser(null);

    navigate("/");

  };

  return (

    <nav className="navbar">

      <h2 className="logo">MES Event Hub</h2>

      <ul className="nav-links">

        <li><Link to="/">Home</Link></li>

        {/* USER NAVBAR */}
        {user && user.role === "user" && (
          <>
            <li><Link to="/events">Events</Link></li>
            <li><Link to="/activities">Activities</Link></li>
            <li><Link to="/my-events">My Events</Link></li>
          </>
        )}

        {/* ADMIN NAVBAR */}
        {user && user.role === "admin" && (
          <>
            <li><Link to="/dashboard">Dashboard</Link></li>
            <li><Link to="/manage-events">Manage Events</Link></li>
            <li><Link to="/admin-registrations">Registrations</Link></li>
          </>
        )}

        {/* NOT LOGGED IN */}
        {!user && (
          <>
            <li><Link to="/login">Login</Link></li>
            <li><Link to="/register">Register</Link></li>
          </>
        )}

        {/* LOGOUT BUTTON */}
        {user && (
          <li>
            <button className="logout-btn" onClick={handleLogout}>
              Logout
            </button>
          </li>
        )}

      </ul>

    </nav>

  );
}

export default Navbar;