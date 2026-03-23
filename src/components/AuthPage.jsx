import React, { useState } from "react";
import "./AuthPage.css";

import PatientDashboard from "./PatientDashboard";
import DoctorDashboard from "./DoctorDashboard";
import ReceptionistDashboard from "./ReceptionistDashboard";

import logo from "../assets/logo.png";

import {
  FaUser,
  FaEnvelope,
  FaLock,
  FaStethoscope,
  FaPhone
} from "react-icons/fa";

function AuthPage() {

  const [role, setRole] = useState("patient");
  const [isLogin, setIsLogin] = useState(true);
  const [loggedRole, setLoggedRole] = useState(null);

  const handleSubmit = (e) => {
    e.preventDefault();

    // simulate login success
    setLoggedRole(role);
  };

  // Render dashboard based on role
  if (loggedRole === "patient") {
    return <PatientDashboard />;
  }

  if (loggedRole === "doctor") {
    return <DoctorDashboard />;
  }

  if (loggedRole === "receptionist") {
    return <ReceptionistDashboard />;
  }

  return (
    <div className="auth-container">

      <div className="auth-card">

        <div className="logo-container">
          <img src={logo} alt="Aadira Clinic" className="logo"/>
        </div>

        {/* Role Tabs */}
        <div className="role-tabs">

          <button
            className={role === "patient" ? "active" : ""}
            onClick={() => setRole("patient")}
          >
            Patient
          </button>

          <button
            className={role === "doctor" ? "active" : ""}
            onClick={() => setRole("doctor")}
          >
            Doctor
          </button>

          <button
            className={role === "receptionist" ? "active" : ""}
            onClick={() => setRole("receptionist")}
          >
            Receptionist
          </button>

        </div>

        <h2>{isLogin ? "Login" : "Register"} as {role}</h2>

        <form className="auth-form" onSubmit={handleSubmit}>

          {!isLogin && (
            <div className="input-group">
              <FaUser />
              <input type="text" placeholder="Full Name" required />
            </div>
          )}

          <div className="input-group">
            <FaEnvelope />
            <input type="email" placeholder="Email" required />
          </div>

          <div className="input-group">
            <FaLock />
            <input type="password" placeholder="Password" required />
          </div>

          {!isLogin && role === "patient" && (
            <div className="input-group">
              <FaPhone />
              <input type="text" placeholder="Mobile Number" />
            </div>
          )}

          {!isLogin && role === "doctor" && (
            <div className="input-group">
              <FaStethoscope />
              <input type="text" placeholder="Specialization" />
            </div>
          )}

          <button className="auth-btn">
            {isLogin ? "Login" : "Create Account"}
          </button>

        </form>

        <p className="switch-text">
          {isLogin ? "Don't have an account?" : "Already have an account?"}

          <span onClick={() => setIsLogin(!isLogin)}>
            {isLogin ? " Register" : " Login"}
          </span>
        </p>

      </div>

    </div>
  );
}

export default AuthPage;