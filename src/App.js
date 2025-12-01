import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from "./components/Navbar";
import Home from "./components/Home";
import SDGGoals from "./components/SDGGoals";
import About from "./components/About";
import WhyRecycle from "./components/WhyRecycle";
import Impacts from "./components/Impacts";
import GetInvolved from "./components/GetInvolved";
import Calculate from "./components/Calculate";
import RegistrationForm from "./components/RegistrationForm";
import Footer from "./components/Footer";

function App() {
  return (
    <Router>
      <Navbar />
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/sdgs" element={<SDGGoals />} />
        <Route path="/about" element={<About />} />
        <Route path="/why" element={<WhyRecycle />} />
        <Route path="/impacts" element={<Impacts />} />
        <Route path="/getinvolved" element={<GetInvolved />} />
        <Route path="/calculate" element={<Calculate />} />
        <Route path="/register" element={<RegistrationForm />} />
      </Routes>
      <Footer />
    </Router>
  );
}

export default App;
