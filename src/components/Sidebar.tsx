import "./Sidebar.css";
import { Link, useLocation } from "react-router-dom";

function Sidebar() {
  const location = useLocation();

  return (
    <aside className="sidebar">

      <div className="logo-section">
        <img
          src="/logo.png"
          alt="Dantastra Logo"
          className="sidebar-logo"
        />

        <h2>Dantastra OS</h2>
      </div>

      <nav>

        <Link
          to="/"
          className={
            location.pathname === "/"
              ? "nav-link active"
              : "nav-link"
          }
        >
          🏠 Dashboard
        </Link>

        <Link
          to="/patients"
          className={
            location.pathname === "/patients"
              ? "nav-link active"
              : "nav-link"
          }
        >
          👤 Patients
        </Link>

        <a href="#" className="nav-link">
          📅 Appointments
        </a>

        <a href="#" className="nav-link">
          🦷 Treatments
        </a>

        <a href="#" className="nav-link">
          💰 Billing
        </a>

        <a href="#" className="nav-link">
          📷 Imaging
        </a>

        <a href="#" className="nav-link">
          📊 Reports
        </a>

        <a href="#" className="nav-link">
          ⚙ Settings
        </a>

      </nav>

    </aside>
  );
}

export default Sidebar;
