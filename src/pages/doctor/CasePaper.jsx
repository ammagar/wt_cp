import React, { useState } from "react";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import "./CasePaper.css";

import {
  FaUser,
  FaStethoscope,
  FaNotesMedical,
  FaCapsules,
  FaPrint
} from "react-icons/fa";

function CasePaper() {

  const [caseData, setCaseData] = useState({
    patientName: "",
    age: "",
    gender: "",
    date: "",
    symptoms: "",
    diagnosis: "",
    medicines: "",
    notes: ""
  });

  const handleChange = (e) => {
    setCaseData({
      ...caseData,
      [e.target.name]: e.target.value
    });
  };

  const handlePrint = () => {
    window.print();
  };

  return (
    <>
      <Header />

      <div className="casepaper-page">

        <h2 className="page-title">Patient Case Paper</h2>

        <form className="case-form">

          {/* Patient Info */}

          <div className="section">

            <h3>
              <FaUser /> Patient Information
            </h3>

            <div className="form-grid">

              <input
                type="text"
                name="patientName"
                placeholder="Patient Name"
                value={caseData.patientName}
                onChange={handleChange}
              />

              <input
                type="number"
                name="age"
                placeholder="Age"
                value={caseData.age}
                onChange={handleChange}
              />

              <select
                name="gender"
                value={caseData.gender}
                onChange={handleChange}
              >
                <option value="">Gender</option>
                <option>Male</option>
                <option>Female</option>
              </select>

              <input
                type="date"
                name="date"
                value={caseData.date}
                onChange={handleChange}
              />

            </div>

          </div>

          {/* Symptoms */}

          <div className="section">

            <h3>
              <FaNotesMedical /> Symptoms
            </h3>

            <textarea
              name="symptoms"
              placeholder="Enter symptoms..."
              value={caseData.symptoms}
              onChange={handleChange}
            />

          </div>

          {/* Diagnosis */}

          <div className="section">

            <h3>
              <FaStethoscope /> Diagnosis
            </h3>

            <textarea
              name="diagnosis"
              placeholder="Enter diagnosis..."
              value={caseData.diagnosis}
              onChange={handleChange}
            />

          </div>

          {/* Medicines */}

          <div className="section">

            <h3>
              <FaCapsules /> Medicines Prescribed
            </h3>

            <textarea
              name="medicines"
              placeholder="Enter medicines..."
              value={caseData.medicines}
              onChange={handleChange}
            />

          </div>

          {/* Notes */}

          <div className="section">

            <h3>Doctor Notes</h3>

            <textarea
              name="notes"
              placeholder="Additional notes..."
              value={caseData.notes}
              onChange={handleChange}
            />

          </div>

          {/* Buttons */}

          <div className="button-row">

            <button type="button" className="print-btn" onClick={handlePrint}>
              <FaPrint /> Print Case Paper
            </button>

          </div>

        </form>

      </div>

      <Footer />
    </>
  );
}

export default CasePaper;