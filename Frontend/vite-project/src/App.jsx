import { useEffect, useState } from "react";
import axios from "axios";
import { BrowserRouter as Router, Routes, Route, Link } from "react-router-dom";
import Register from "./components/Register/Register.jsx";
import Data from "./components/showdata/Data.jsx";    
const App = () => {
  return (
    <Routes>
      <Route path="/" element={<Register />} />
      <Route path="/data" element={<Data />} />
    </Routes>
  );
};

export default App;
