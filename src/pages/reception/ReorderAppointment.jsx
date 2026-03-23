import React, { useState } from "react";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import "./ReorderAppointment.css";

import {
  FaUser,
  FaPhone,
  FaClock,
  FaArrowUp,
  FaArrowDown
} from "react-icons/fa";

function ReorderAppointment() {

  const [appointments, setAppointments] = useState([
    { id: 1, name: "Rahul Sharma", mobile: "9876543210", time: "10:00 AM" },
    { id: 2, name: "Priya Patel", mobile: "9988776655", time: "10:30 AM" },
    { id: 3, name: "Amit Kumar", mobile: "9123456780", time: "11:00 AM" },
    { id: 4, name: "Sneha Verma", mobile: "9012345678", time: "11:30 AM" }
  ]);

  const moveUp = (index) => {
    if (index === 0) return;

    const newList = [...appointments];
    [newList[index - 1], newList[index]] = [newList[index], newList[index - 1]];
    setAppointments(newList);
  };

  const moveDown = (index) => {
    if (index === appointments.length - 1) return;

    const newList = [...appointments];
    [newList[index + 1], newList[index]] = [newList[index], newList[index + 1]];
    setAppointments(newList);
  };

  return (
    <>
      <Header />

      <div className="reorder-page">

        <h2 className="page-title">Reorder Appointments</h2>

        <div className="appointment-list">

          {appointments.map((app, index) => (
            <div className="appointment-card" key={app.id}>

              <div className="appointment-info">

                <p className="patient-name">
                  <FaUser className="icon"/> {app.name}
                </p>

                <p>
                  <FaPhone className="icon"/> {app.mobile}
                </p>

                <p>
                  <FaClock className="icon"/> {app.time}
                </p>

              </div>

              <div className="reorder-buttons">

                <button
                  className="btn-up"
                  onClick={() => moveUp(index)}
                >
                  <FaArrowUp />
                </button>

                <button
                  className="btn-down"
                  onClick={() => moveDown(index)}
                >
                  <FaArrowDown />
                </button>

              </div>

            </div>
          ))}

        </div>

      </div>

      <Footer />
    </>
  );
}

export default ReorderAppointment;