import React, { useState } from "react";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import "./PatientSearch.css";

import { FaSearch, FaUser, FaPhone, FaCheck } from "react-icons/fa";

function PatientSearch() {

  const [mobile, setMobile] = useState("");
  const [selectedPatient, setSelectedPatient] = useState(null);

  const [patients] = useState([
    {
      id: 1,
      name: "Rahul Sharma",
      mobile: "9876543210",
      age: 32,
      gender: "Male"
    },
    {
      id: 2,
      name: "Priya Patel",
      mobile: "9123456780",
      age: 28,
      gender: "Female"
    },
    {
      id: 3,
      name: "Amit Kumar",
      mobile: "9988776655",
      age: 40,
      gender: "Male"
    }
  ]);

  const result = patients.filter((p) =>
    p.mobile.includes(mobile)
  );

  return (
    <>
      <Header />

      <div className="search-page">

        <h2 className="page-title">Search Patient</h2>

        {/* Search */}

        <div className="search-box">

          <FaPhone />

          <input
            type="tel"
            placeholder="Enter mobile number"
            value={mobile}
            onChange={(e)=>setMobile(e.target.value)}
          />

          <FaSearch />

        </div>

        {/* Result List */}

        <div className="patient-list">

          {result.map((p)=>(
            <div
              className={`patient-card ${selectedPatient?.id === p.id ? "selected" : ""}`}
              key={p.id}
            >

              <div className="patient-info">

                <p className="name">
                  <FaUser/> {p.name}
                </p>

                <p>Mobile: {p.mobile}</p>
                <p>Age: {p.age}</p>
                <p>Gender: {p.gender}</p>

              </div>

              <button
                className="select-btn"
                onClick={()=>setSelectedPatient(p)}
              >
                <FaCheck/> Select
              </button>

            </div>
          ))}

        </div>

        {/* Selected Patient */}

        {selectedPatient && (

          <div className="selected-box">

            <h3>Selected Patient</h3>

            <p>
              <strong>{selectedPatient.name}</strong> ({selectedPatient.mobile})
            </p>

            <div className="action-buttons">

              <button>Open Case Paper</button>
              <button>Add Appointment</button>
              <button>Create Bill</button>

            </div>

          </div>

        )}

      </div>

      <Footer />
    </>
  );
}

export default PatientSearch;