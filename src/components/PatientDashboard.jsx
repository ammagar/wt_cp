import React from "react";
import "./PatientDashboard.css";
import { useNavigate } from "react-router-dom";

import {
  FaCalendarCheck,
  FaFilePrescription,
  FaHistory,
  FaFileInvoiceDollar
} from "react-icons/fa";

function PatientDashboard() {

  const navigate = useNavigate();

  const cards = [
    {
      title: "Take Appointment",
      icon: <FaCalendarCheck />,
      desc: "Book a doctor appointment",
      path: "/patient/take-appointment"
    },
    {
      title: "View Prescription",
      icon: <FaFilePrescription />,
      desc: "Check doctor prescriptions",
      path: "/patient/view-prescription"
    },
    {
      title: "Last Visits",
      icon: <FaHistory />,
      desc: "View previous visits",
      path: "/patient/last-visits"
    },
    {
      title: "Billing",
      icon: <FaFileInvoiceDollar />,
      desc: "View payment history",
      path: "/patient/billing"
    }
  ];

  return (
    <div className="dashboard-container">

      <h2 className="dashboard-title">Patient Dashboard</h2>

      <div className="dashboard-grid">

        {cards.map((card, index) => (
          <div
            key={index}
            className="dashboard-card"
            onClick={() => navigate(card.path)}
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

export default PatientDashboard;