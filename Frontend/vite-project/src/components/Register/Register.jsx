import axios from "axios";
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

const Register = () => {
    const navigate = useNavigate();
  const [formData, setFormData] = useState({
    first_name: "",
    last_name: "",
    gender: "",
    dob: "",
    email: "",
    mobile: "",
    address: "",
    admission_date: "",
  });

  // handle change
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // handle submit
  const handleSubmit = (e) => {
    e.preventDefault();
    console.log("Form Submitted:", formData);
    axios.post("http://localhost:3000/register", formData)
      .then((res) => {
        console.log("Response:", res.data);
        navigate("/data");
      })
      .catch((err) => {
        console.error("Error:", err);
        alert("Error registering student.");
      });
    // Here you can call axios POST:
    // axios.post("http://localhost:5000/api/register", formData)
  };

  return (
    <div className="min-h-screen bg-gray-100 flex justify-center items-center p-6">
      <form
        className="bg-white p-6 rounded-xl shadow-lg w-full max-w-lg"
        onSubmit={handleSubmit}
      >
        <h2 className="text-2xl font-bold text-center mb-5">Student Registration</h2>

        {/* First Name */}
        <label className="block mb-2 font-medium">First Name</label>
        <input
          type="text"
          name="first_name"
          value={formData.first_name}
          onChange={handleChange}
          className="w-full p-2 border rounded mb-4"
          required
        />

        {/* Last Name */}
        <label className="block mb-2 font-medium">Last Name</label>
        <input
          type="text"
          name="last_name"
          value={formData.last_name}
          onChange={handleChange}
          className="w-full p-2 border rounded mb-4"
          required
        />

        {/* Gender */}
        <label className="block mb-2 font-medium">Gender</label>
        <select
          name="gender"
          value={formData.gender}
          onChange={handleChange}
          className="w-full p-2 border rounded mb-4"
          required
        >
          <option value="">Select Gender</option>
          <option value="M">Male (M)</option>
          <option value="F">Female (F)</option>
        </select>

        {/* DOB */}
        <label className="block mb-2 font-medium">Date of Birth</label>
        <input
          type="date"
          name="dob"
          value={formData.dob}
          onChange={handleChange}
          className="w-full p-2 border rounded mb-4"
          required
        />

        {/* Email */}
        <label className="block mb-2 font-medium">Email</label>
        <input
          type="email"
          name="email"
          value={formData.email}
          onChange={handleChange}
          className="w-full p-2 border rounded mb-4"
          required
        />

        {/* Mobile */}
        <label className="block mb-2 font-medium">Mobile</label>
        <input
          type="text"
          name="mobile"
          value={formData.mobile}
          onChange={handleChange}
          className="w-full p-2 border rounded mb-4"
          required
        />

        {/* Address */}
        <label className="block mb-2 font-medium">Address</label>
        <textarea
          name="address"
          value={formData.address}
          onChange={handleChange}
          className="w-full p-2 border rounded mb-4"
          rows="3"
          required
        ></textarea>

        {/* Admission Date */}
        <label className="block mb-2 font-medium">Admission Date</label>
        <input
          type="date"
          name="admission_date"
          value={formData.admission_date}
          onChange={handleChange}
          className="w-full p-2 border rounded mb-4"
          required
        />

        <button
          type="submit"
          className="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition"
        >
          Register
        </button>
      </form>
    </div>
  );
};

export default Register;
