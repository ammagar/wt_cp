import React, { useState } from "react";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import "./TakeAppointment.css";

import DatePicker from "react-datepicker";
import "react-datepicker/dist/react-datepicker.css";

import { FaUserMd, FaCalendarAlt, FaClock, FaNotesMedical } from "react-icons/fa";

function TakeAppointment() {

  const [doctor, setDoctor] = useState("");
  const [date, setDate] = useState(null);
  const [time, setTime] = useState(null);
  const [symptoms, setSymptoms] = useState("");

  const doctors = [
    {name:"Dr. Sharma", spec:"General Physician"},
    {name:"Dr. Patil", spec:"Cardiologist"},
    {name:"Dr. Mehta", spec:"Dermatologist"}
  ];

  const handleSubmit = (e) => {
    e.preventDefault();

    alert("Appointment Booked Successfully");
  };

  return (
    <>
      <Header />

      <div className="appointment-container">

        <div className="appointment-card">

          <h2>Book Appointment</h2>

          <form onSubmit={handleSubmit} className="appointment-form">

            {/* Doctor */}

            <label><FaUserMd /> Select Doctor</label>

            <div className="doctor-list">
              {doctors.map((doc,index)=>(
                <div
                  key={index}
                  className={`doctor-card ${doctor === doc.name ? "active" : ""}`}
                  onClick={()=>setDoctor(doc.name)}
                >
                  <FaUserMd className="doctor-icon"/>
                  <h4>{doc.name}</h4>
                  <p>{doc.spec}</p>
                </div>
              ))}
            </div>


            {/* Date Picker */}

            <label><FaCalendarAlt /> Appointment Date</label>

            <DatePicker
              selected={date}
              onChange={(date)=>setDate(date)}
              minDate={new Date()}
              placeholderText="Select appointment date"
              className="date-picker"
            />


            {/* Time Picker */}

            <label><FaClock /> Appointment Time</label>

            <DatePicker
              selected={time}
              onChange={(time)=>setTime(time)}
              showTimeSelect
              showTimeSelectOnly
              timeIntervals={30}
              timeCaption="Time"
              dateFormat="h:mm aa"
              placeholderText="Select time"
              className="date-picker"
            />


            {/* Symptoms */}

            <label><FaNotesMedical /> Symptoms</label>

            <textarea
              placeholder="Describe your symptoms"
              value={symptoms}
              onChange={(e)=>setSymptoms(e.target.value)}
            />


            <button className="book-btn">
              Confirm Appointment
            </button>

          </form>

        </div>

      </div>

      <Footer />
    </>
  );
}

export default TakeAppointment;