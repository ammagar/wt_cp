import React, { useEffect } from "react";
import "./SplashScreen.css";
import logo from "../assets/logo.png";

const SplashScreen = ({ onFinish }) => {

  useEffect(() => {
    const timer = setTimeout(() => {
      onFinish();
    }, 3000); // splash duration

    return () => clearTimeout(timer);
  }, [onFinish]);

  return (
    <div className="splash-container">
      <img src={logo} alt="Aadira Clinic Logo" className="splash-logo" />
      
    </div>
  );
};

export default SplashScreen;