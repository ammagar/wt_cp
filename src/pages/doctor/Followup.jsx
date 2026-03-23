import React, { useState } from "react";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import "./Followup.css";

import {
  FaUser,
  FaCalendarAlt,
  FaNotesMedical,
  FaClock
} from "react-icons/fa";

function Followup() {

  const [followups, setFollowups] = useState([
    {
      id: 1,
      name: "Rahul Sharma",
      date: "2026-03-20",
      reason: "Check fever progress"
    },
    {
      id: 2,
      name: "Priya Patel",
      date: "2026-03-22",
      reason: "Blood pressure review"
    }
  ]);

  const [form, setForm] = useState({
    name: "",
    date: "",
    reason: ""
  });

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  const addFollowup = (e) => {
    e.preventDefault();

    const newFollowup = {
      id: Date.now(),
      ...form
    };

    setFollowups([...followups, newFollowup]);

    setForm({
      name: "",
      date: "",
      reason: ""
    });
  };

  return (
    <>
      <Header />

      <div className="followup-page">

        <h2 className="page-title">Patient Follow-Up</h2>

        {/* Add Followup */}

        <form className="followup-form" onSubmit={addFollowup}>

          <input
            type="text"
            name="name"
            placeholder="Patient Name"
            value={form.name}
            onChange={handleChange}
            required
          />

          <input
            type="date"
            name="date"
            value={form.date}
            onChange={handleChange}
            required
          />

          <input
            type="text"
            name="reason"
            placeholder="Follow-up reason"
            value={form.reason}
            onChange={handleChange}
            required
          />

          <button>Add Follow-Up</button>

        </form>

        {/* Followup List */}

        <div className="followup-list">

          {followups.map((f) => (

            <div className="followup-card" key={f.id}>

              <div className="followup-info">

                <p className="patient">
                  <FaUser /> {f.name}
                </p>

                <p className="date">
                  <FaCalendarAlt /> {f.date}
                </p>

                <p className="reason">
                  <FaNotesMedical /> {f.reason}
                </p>

              </div>

              <div className="status">
                <FaClock /> Upcoming
              </div>

            </div>

          ))}

        </div>

      </div>

      <Footer />
    </>
  );
}

export default Followup;