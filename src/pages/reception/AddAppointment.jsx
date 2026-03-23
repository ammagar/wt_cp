import React, { useState } from "react";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import "./AddAppointment.css";

import {
  FaUser,
  FaPhone,
  FaUserMd,
  FaCalendarAlt,
  FaClock,
  FaNotesMedical
} from "react-icons/fa";

function AddAppointment() {

  const [formData, setFormData] = useState({
    patientName: "",
    mobile: "",
    doctor: "",
    date: "",
    time: "",
    notes: ""
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert("Appointment booked successfully!");
  };

  return (
    <>
      <Header />

      <div className="appointment-page">

        <h2 className="page-title">Add Appointment</h2>

        <form className="appointment-form" onSubmit={handleSubmit}>

          <div className="form-field">
            <FaUser className="icon"/>
            <input
              type="text"
              name="patientName"
              placeholder="Patient Name"
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-field">
            <FaPhone className="icon"/>
            <input
              type="tel"
              name="mobile"
              placeholder="Mobile Number"
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-field">
            <FaUserMd className="icon"/>
            <select name="doctor" onChange={handleChange} required>
              <option value="">Select Doctor</option>
              <option>Dr. Sharma</option>
              <option>Dr. Patel</option>
              <option>Dr. Mehta</option>
            </select>
          </div>

          <div className="form-field">
            <FaCalendarAlt className="icon"/>
            <input
              type="date"
              name="date"
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-field">
            <FaClock className="icon"/>
            <input
              type="time"
              name="time"
              onChange={handleChange}
              required
            />
          </div>

          <div className="form-field textarea">
            <FaNotesMedical className="icon"/>
            <textarea
              name="notes"
              placeholder="Symptoms / Notes"
              onChange={handleChange}
            />
          </div>

          <button className="submit-btn">
            Book Appointment
          </button>

        </form>

      </div>

      <Footer />
    </>
  );
}

export default AddAppointment;