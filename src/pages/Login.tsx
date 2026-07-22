import "./Login.css";
import { useNavigate } from "react-router-dom";
import { useEffect } from "react";

function Login() {
  const navigate = useNavigate();
  
useEffect(() => {
  if (localStorage.getItem("loggedIn") === "true") {
    navigate("/dashboard");
  }
}, [navigate]);
  const handleLogin = () => {
  localStorage.setItem("loggedIn", "true");
  navigate("/dashboard");
};
  return (
    <div className="login-page">
      <div className="login-card">

        <img
          src="/logo.png"
          alt="Dantastra Logo"
          className="login-logo"
        />

        <h1>Dantastra OS</h1>

        <p>Dental Practice Management System</p>

        <div className="input-group">
          <input
            type="text"
            placeholder="Username"
          />
        </div>

        <div className="input-group">
          <input
            type="password"
            placeholder="Password"
          />
        </div>

        <button
          className="login-btn"
          onClick={handleLogin}
        >
          Sign In
        </button>

        <div className="footer">
          © 2026 Dantastra Dental Hub
        </div>

      </div>
    </div>
  );
}

export default Login;
