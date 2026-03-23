import React, { useState } from "react";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import "./Prescription.css";
import jsPDF from "jspdf";
import autoTable from "jspdf-autotable";
import { FaPlus } from "react-icons/fa";

function Prescription() {

  const [patient, setPatient] = useState({
    name: "",
    age: "",
    date: ""
  });

  const [medicines, setMedicines] = useState([]);

  const [medicine, setMedicine] = useState({
    name: "",
    dose: "",
    days: ""
  });

  const handlePatientChange = (e) => {
    setPatient({
      ...patient,
      [e.target.name]: e.target.value
    });
  };

  const handleMedicineChange = (e) => {
    setMedicine({
      ...medicine,
      [e.target.name]: e.target.value
    });
  };

  const addMedicine = () => {

    if (!medicine.name) return;

    setMedicines([...medicines, medicine]);

    setMedicine({
      name: "",
      dose: "",
      days: ""
    });
  };

  /* ---------- PDF GENERATOR ---------- */

  const downloadPDF = () => {

    const doc = new jsPDF();

    doc.setFontSize(18);
    doc.text("Aadira Clinic", 14, 15);

    doc.setFontSize(12);
    doc.text("Doctor Prescription", 14, 25);

    doc.text(`Patient: ${patient.name}`, 14, 40);
    doc.text(`Age: ${patient.age}`, 14, 48);
    doc.text(`Date: ${patient.date}`, 14, 56);

    const tableData = medicines.map((m) => [
      m.name,
      m.dose,
      m.days
    ]);

    autoTable(doc, {
      startY: 65,
      head: [["Medicine", "Dose", "Days"]],
      body: tableData
    });

    const finalY = doc.lastAutoTable.finalY + 20;

    doc.text("Doctor Signature", 150, finalY);

    doc.save("Prescription.pdf");
  };

  return (
    <>
      <Header />

      <div className="prescription-page">

        <h2 className="title">Doctor Prescription</h2>

        {/* Patient Info */}

        <div className="patient-info">

          <input
            type="text"
            name="name"
            placeholder="Patient Name"
            value={patient.name}
            onChange={handlePatientChange}
          />

          <input
            type="number"
            name="age"
            placeholder="Age"
            value={patient.age}
            onChange={handlePatientChange}
          />

          <input
            type="date"
            name="date"
            value={patient.date}
            onChange={handlePatientChange}
          />

        </div>

        {/* Medicine Entry */}

        <div className="medicine-entry">

          <input
            type="text"
            name="name"
            placeholder="Medicine Name"
            value={medicine.name}
            onChange={handleMedicineChange}
          />

          <input
            type="text"
            name="dose"
            placeholder="Dose (1-0-1)"
            value={medicine.dose}
            onChange={handleMedicineChange}
          />

          <input
            type="number"
            name="days"
            placeholder="Days"
            value={medicine.days}
            onChange={handleMedicineChange}
          />

          <button onClick={addMedicine}>
            <FaPlus /> Add
          </button>

        </div>

        {/* Medicine Table */}

        <div className="table-wrapper">

          <table className="medicine-table">

            <thead>
              <tr>
                <th>Medicine</th>
                <th>Dose</th>
                <th>Days</th>
              </tr>
            </thead>

            <tbody>

              {medicines.map((m, i) => (
                <tr key={i}>
                  <td>{m.name}</td>
                  <td>{m.dose}</td>
                  <td>{m.days}</td>
                </tr>
              ))}

            </tbody>

          </table>

        </div>

        <textarea
          className="notes"
          placeholder="Doctor Notes..."
        />

        {/* PDF Button */}

        <button className="print-btn" onClick={downloadPDF}>
          Download Prescription PDF
        </button>

      </div>

      <Footer />
    </>
  );
}

export default Prescription;