import React from "react";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import "./PrintBill.css";
import { generateInvoice } from "./utils/GenerateInvoice";

import {
  FaUser,
  FaPhone,
  FaPrint,
  FaFileInvoiceDollar
} from "react-icons/fa";

function PrintBill() {

  const billData = {
    patient: "Rahul Sharma",
    mobile: "9876543210",
    items: [
      { name: "Consultation", qty: 1, price: 500 },
      { name: "Medicine", qty: 2, price: 200 }
    ]
  };

  const total = billData.items.reduce(
    (sum, item) => sum + item.qty * item.price,
    0
  );

  billData.total = total;

  return (
    <>
      <Header />

      <div className="bill-page">

        <h2 className="page-title">
          <FaFileInvoiceDollar /> Print Bill
        </h2>

        <div className="bill-card">

          {/* Patient Info */}

          <div className="patient-info">

            <p>
              <FaUser className="icon"/> {billData.patient}
            </p>

            <p>
              <FaPhone className="icon"/> {billData.mobile}
            </p>

          </div>

          {/* Bill Table */}

          <div className="bill-table">

            <div className="table-header">
              <span>Service</span>
              <span>Qty</span>
              <span>Price</span>
              <span>Total</span>
            </div>

            {billData.items.map((item, index) => (

              <div className="table-row" key={index}>

                <span>{item.name}</span>

                <span>{item.qty}</span>

                <span>₹{item.price}</span>

                <span>₹{item.qty * item.price}</span>

              </div>

            ))}

          </div>

          {/* Total */}

          <div className="total-row">

            <span>Total</span>

            <span>₹ {total}</span>

          </div>

          {/* Button */}

          <button
            className="print-btn"
            onClick={() => generateInvoice(billData)}
          >
            <FaPrint /> Generate Invoice PDF
          </button>

        </div>

      </div>

      <Footer />
    </>
  );
}

export default PrintBill;