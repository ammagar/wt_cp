import React from "react";
import "./DoctorDashboard.css";
import { useNavigate } from "react-router-dom";

import {
  FaSearch,
  FaNotesMedical,
  FaFilePrescription,
  FaCapsules,
  FaCalendarCheck
} from "react-icons/fa";

function DoctorDashboard() {

  const navigate = useNavigate();

  const cards = [
    {
      title: "Search Patient",
      icon: <FaSearch />,
      desc: "Find patient records",
      action: () => navigate("/doctor/patient-search")
    },
    {
      title: "Patient Case Paper",
      icon: <FaNotesMedical />,
      desc: "View case history",
      action: () => navigate("/doctor/case-paper")
    },
    {
      title: "Prescription",
      icon: <FaFilePrescription />,
      desc: "Create prescription",
      action: () => navigate("/doctor/prescription")
    },
    {
      title: "Add Medicine",
      icon: <FaCapsules />,
      desc: "Add new medicine",
      action: () => navigate("/doctor/add-medicine")
    },
    {
      title: "Followup",
      icon: <FaCalendarCheck />,
      desc: "Schedule follow-up",
      action: () => navigate("/doctor/followup")
    }
  ];

  return (
    <div className="doctor-dashboard">

      <h1 className="dashboard-title">Doctor Dashboard</h1>

      <div className="dashboard-grid">

        {cards.map((card, index) => (
          <div
            className="dashboard-card"
            key={index}
            onClick={card.action}
            style={{ cursor: "pointer" }}
          >

            <div className="card-icon">
              {card.icon}
            </div>

            <h3>{card.title}</h3>

            <p>{card.desc}</p>

          </div>
        ))}

      </div>

    </div>
  );
}

export default DoctorDashboard;