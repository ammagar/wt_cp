import React, { useState } from "react";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import "./CancelAppointment.css";

import { FaUser, FaPhone, FaCalendarAlt, FaClock, FaTimesCircle } from "react-icons/fa";

function CancelAppointment() {

  const [appointments, setAppointments] = useState([
    {
      id: 1,
      name: "Rahul Sharma",
      mobile: "9876543210",
      date: "2026-03-20",
      time: "10:30 AM"
    },
    {
      id: 2,
      name: "Priya Patel",
      mobile: "9988776655",
      date: "2026-03-20",
      time: "11:00 AM"
    },
    {
      id: 3,
      name: "Amit Kumar",
      mobile: "9123456780",
      date: "2026-03-21",
      time: "09:45 AM"
    }
  ]);

  const cancelAppointment = (id) => {
    const confirmCancel = window.confirm("Cancel this appointment?");
    if (confirmCancel) {
      setAppointments(appointments.filter(app => app.id !== id));
    }
  };

  return (
    <>
      <Header />

      <div className="cancel-page">

        <h2 className="page-title">Cancel Appointment</h2>

        {appointments.length === 0 ? (
          <p className="empty-text">No appointments available</p>
        ) : (
          <div className="appointment-list">

            {appointments.map((app) => (
              <div className="appointment-card" key={app.id}>

                <div className="appointment-info">

                  <p><FaUser className="icon"/> {app.name}</p>
                  <p><FaPhone className="icon"/> {app.mobile}</p>
                  <p><FaCalendarAlt className="icon"/> {app.date}</p>
                  <p><FaClock className="icon"/> {app.time}</p>

                </div>

                <button
                  className="cancel-btn"
                  onClick={() => cancelAppointment(app.id)}
                >
                  <FaTimesCircle/> Cancel
                </button>

              </div>
            ))}

          </div>
        )}

      </div>

      <Footer />
    </>
  );
}

export default CancelAppointment;