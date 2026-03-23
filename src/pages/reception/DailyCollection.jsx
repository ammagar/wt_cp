import React, { useState } from "react";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import "./DailyCollection.css";

import {
  FaUser,
  FaRupeeSign,
  FaClock,
  FaMoneyBillWave,
  FaCreditCard
} from "react-icons/fa";

function DailyCollection() {

  const [payments] = useState([
    {
      id: 1,
      patient: "Rahul Sharma",
      service: "Consultation",
      amount: 500,
      method: "Cash",
      time: "10:15 AM"
    },
    {
      id: 2,
      patient: "Priya Patel",
      service: "Follow-up",
      amount: 300,
      method: "UPI",
      time: "11:00 AM"
    },
    {
      id: 3,
      patient: "Amit Kumar",
      service: "Prescription",
      amount: 400,
      method: "Card",
      time: "12:20 PM"
    }
  ]);

  const total = payments.reduce((sum, p) => sum + p.amount, 0);

  return (
    <>
      <Header />

      <div className="daily-page">

        <h2 className="page-title">Daily Collection</h2>

        {/* Total Card */}

        <div className="total-card">
          <FaRupeeSign className="total-icon"/>
          <div>
            <p className="total-label">Today's Total</p>
            <h3>₹ {total.toLocaleString()}</h3>
          </div>
        </div>

        {/* Scrollable Payment List */}

        <div className="payment-list">

          {payments.map((p) => (
            <div className="payment-card" key={p.id}>

              <div className="payment-info">

                <p className="patient-name">
                  <FaUser className="icon"/> {p.patient}
                </p>

                <p className="service">{p.service}</p>

                <p className="time">
                  <FaClock className="icon"/> {p.time}
                </p>

              </div>

              <div className="payment-right">

                <p className="amount">
                  ₹ {p.amount}
                </p>

                <p className="method">
                  {p.method === "Cash"
                    ? <FaMoneyBillWave/>
                    : <FaCreditCard/>
                  }
                  {p.method}
                </p>

              </div>

            </div>
          ))}

        </div>

      </div>

      <Footer />
    </>
  );
}

export default DailyCollection;