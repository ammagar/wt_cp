import React from "react";
import "./ReceptionistDashboard.css";
import { useNavigate } from "react-router-dom";

import {
  FaCalendarPlus,
  FaExchangeAlt,
  FaCalendarTimes,
  FaPrint,
  FaMoneyBillWave,
  FaChartLine
} from "react-icons/fa";

function ReceptionistDashboard() {

  const navigate = useNavigate();

  const cards = [
    {
      title: "Add New Appointment",
      icon: <FaCalendarPlus />,
      desc: "Book patient appointment",
      action: () => navigate("/reception/add-appointment")
    },
    {
      title: "Reorder Appointment",
      icon: <FaExchangeAlt />,
      desc: "Change appointment order",
      action: () => navigate("/reception/reorder-appointment")
    },
    {
      title: "Cancel Appointment",
      icon: <FaCalendarTimes />,
      desc: "Cancel patient appointment",
      action: () => navigate("/reception/cancel-appointment")
    },
    {
      title: "Print Bill",
      icon: <FaPrint />,
      desc: "Generate patient bill",
      action: () => navigate("/reception/print-bill")
    },
    {
      title: "Daily Collection",
      icon: <FaMoneyBillWave />,
      desc: "View today's revenue",
      action: () => navigate("/reception/daily-collection")
    },
    {
      title: "Monthly Collection",
      icon: <FaChartLine />,
      desc: "View monthly report",
      action: () => navigate("/reception/monthly-collection")
    }
  ];

  return (
    <div className="reception-dashboard">

      <h1 className="dashboard-title">Receptionist Dashboard</h1>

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

export default ReceptionistDashboard;