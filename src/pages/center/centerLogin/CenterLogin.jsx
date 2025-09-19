import React from "react";
import "./login.css";

const Login = () => {
  return (
    <div className="login-container">
      {/* Left Side Logo000000000000000000000000 00000000000000000000000000000000000000000000000000000000000*/}
      <div className="login-left">
        <img
          src="/logo.png" // place your logo in public/logo.png
          alt="Logo"
          className="login-logo"
        />
      </div>

      {/* Right Sisdde Form */}
      <div className="login-right">
        <form className="login-form">
          <h2 className="login-title">Logins</h2>
          <div className="form-group">
            <label>Email</label>
            <input type="email" placeholder="Enter your email" required />
          </div>
          <div className="form-group">
            <label>Password</label>
            <input type="password" placeholder="Enter your password" required />
          </div>
          <button type="submit" className="login-btn">Login</button>
          <p className="signup-text">
            Don’t have an account? <a href="/signup">Sign up</a>
          </p>
        </form>
      </div>
    </div>
  );
};

export default Login;
