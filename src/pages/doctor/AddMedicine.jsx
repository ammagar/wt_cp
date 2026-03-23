import React, { useState } from "react";
import Header from "../../components/Header";
import Footer from "../../components/Footer";
import "./AddMedicine.css";

import {
  FaCapsules,
  FaRupeeSign,
  FaCalendarAlt,
  FaBoxOpen
} from "react-icons/fa";

function AddMedicine() {

  const [medicine, setMedicine] = useState({
    name: "",
    company: "",
    price: "",
    quantity: "",
    expiry: ""
  });

  const handleChange = (e) => {
    setMedicine({
      ...medicine,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Medicine Added:", medicine);
    alert("Medicine added successfully!");
  };

  return (
    <>
      <Header />

      <div className="addmedicine-page">

        <h2 className="page-title">Add Medicine</h2>

        <form className="medicine-form" onSubmit={handleSubmit}>

          {/* Medicine Name */}

          <div className="form-group">
            <label>
              <FaCapsules className="icon"/> Medicine Name
            </label>
            <input
              type="text"
              name="name"
              placeholder="Enter medicine name"
              value={medicine.name}
              onChange={handleChange}
              required
            />
          </div>

          {/* Company */}

          <div className="form-group">
            <label>Company Name</label>
            <input
              type="text"
              name="company"
              placeholder="Enter company name"
              value={medicine.company}
              onChange={handleChange}
              required
            />
          </div>

          {/* Price */}

          <div className="form-group">
            <label>
              <FaRupeeSign className="icon"/> Price
            </label>
            <input
              type="number"
              name="price"
              placeholder="Enter price"
              value={medicine.price}
              onChange={handleChange}
              required
            />
          </div>

          {/* Quantity */}

          <div className="form-group">
            <label>
              <FaBoxOpen className="icon"/> Quantity
            </label>
            <input
              type="number"
              name="quantity"
              placeholder="Enter quantity"
              value={medicine.quantity}
              onChange={handleChange}
              required
            />
          </div>

          {/* Expiry Date */}

          <div className="form-group">
            <label>
              <FaCalendarAlt className="icon"/> Expiry Date
            </label>
            <input
              type="date"
              name="expiry"
              value={medicine.expiry}
              onChange={handleChange}
              required
            />
          </div>

          {/* Submit Button */}

          <button className="submit-btn">
            Add Medicine
          </button>

        </form>

      </div>

      <Footer />
    </>
  );
}

export default AddMedicine;