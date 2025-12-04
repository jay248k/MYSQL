import React, { useEffect, useState } from "react";
import axios from "axios";

const Data = () => {
  const [data, setData] = useState([]);
  const formatDate = (dateString) => {
  if (!dateString) return "";
  const date = new Date(dateString);
  return date.toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
};

  useEffect(() => {
    axios
      .get("http://localhost:3000/api/data")
      .then((res) => {
        console.log("Fetched Data:", res.data);
        setData(res.data);
      })
      .catch((err) => {
        console.error("Error:", err);
      });
  }, []);

  return (
    <div className="p-6">
      <h2 className="text-3xl font-bold mb-6 text-center text-blue-700">
        Student Details
      </h2>

      <div className="overflow-x-auto">
        <table className="min-w-full bg-white border border-gray-300 rounded-lg shadow-lg">
          <thead>
            <tr className="bg-blue-100 text-gray-700 font-semibold">
              <th className="p-3 border">First Name</th>
              <th className="p-3 border">Last Name</th>
              <th className="p-3 border">Gender</th>
              <th className="p-3 border">DOB</th>
              <th className="p-3 border">Email</th>
              <th className="p-3 border">Mobile</th>
              <th className="p-3 border">Address</th>
              <th className="p-3 border">Admission Date</th>
              <th className="p-3 border">Class ID</th>
              <th className="p-3 border">Status</th>
            </tr>
          </thead>

          <tbody>
            {data.length > 0 ? (
              data.map((item, index) => (
                <tr
                  key={index}
                  className="hover:bg-gray-100 transition-all duration-150"
                >
                  <td className="p-3 border">{item.first_name}</td>
                  <td className="p-3 border">{item.last_name}</td>
                  <td className="p-3 border">{item.gender}</td>
                  <td className="p-3 border">{formatDate(item.dob)}</td>
                  <td className="p-3 border">{item.email}</td>
                  <td className="p-3 border">{item.mobile}</td>
                  <td className="p-3 border">{item.address}</td>
                  <td className="p-3 border">{formatDate(item.dob)}</td>
                  <td className="p-3 border">{item.class_id}</td>
                  <td className="p-3 border">{item.status}</td>
                </tr>
              ))
            ) : (
              <tr>
                <td
                  colSpan="11"
                  className="text-center p-4 text-gray-500 italic"
                >
                  No Data Found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default Data;
