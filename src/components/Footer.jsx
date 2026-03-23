import React from "react";
import "./Footer.css";

function Footer() {

  const year = new Date().getFullYear();

  return (
    <footer className="footer">
      
      <p>
        © {year} Aadira Clinic. All Rights Reserved.
      </p>

    </footer>
  );
}

export default Footer;