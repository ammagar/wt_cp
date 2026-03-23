import React, { useState } from "react";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import "./MonthlyCollection.css";

import { FaCalendarAlt, FaRupeeSign } from "react-icons/fa";

function MonthlyCollection() {

  const [month, setMonth] = useState("2026-03");

  const [records] = useState([
    { id: 1, date: "01 Mar", patients: 12, amount: 4500 },
    { id: 2, date: "02 Mar", patients: 9, amount: 3200 },
    { id: 3, date: "03 Mar", patients: 15, amount: 5200 },
    { id: 4, date: "04 Mar", patients: 10, amount: 3900 },
    { id: 5, date: "05 Mar", patients: 13, amount: 4800 },
    { id: 6, date: "06 Mar", patients: 11, amount: 4200 },
    { id: 7, date: "07 Mar", patients: 14, amount: 5100 }
  ]);

  const total = records.reduce((sum, r) => sum + r.amount, 0);

  return (
    <>
      <Header />

      <div className="monthly-container">

        <h2 className="title">Monthly Collection</h2>

        {/* Month Selector */}

        <div className="month-box">
          <FaCalendarAlt />
          <input
            type="month"
            value={month}
            onChange={(e) => setMonth(e.target.value)}
          />
        </div>

        {/* Total Collection */}

        <div className="total-box">
          <FaRupeeSign className="rupee-icon"/>
          <div>
            <p>Total Collection</p>
            <h3>₹ {total.toLocaleString()}</h3>
          </div>
        </div>

        {/* Scrollable Table */}

        <div className="table-wrapper">

          <table className="collection-table">

            <thead>
              <tr>
                <th>Date</th>
                <th>Patients</th>
                <th>Amount</th>
              </tr>
            </thead>

            <tbody>

              {records.map((r) => (
                <tr key={r.id}>
                  <td>{r.date}</td>
                  <td>{r.patients}</td>
                  <td>₹ {r.amount.toLocaleString()}</td>
                </tr>
              ))}

            </tbody>

          </table>

        </div>

      </div>

      <Footer />
    </>
  );
}

export default MonthlyCollection;