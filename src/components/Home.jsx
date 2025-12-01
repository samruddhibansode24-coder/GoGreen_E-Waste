import React from "react";
import RegistrationForm from "./RegistrationForm";
import EwasteInfo from "./EwasteInfo";

const Home = () => {
  return (
    <div className="container mx-auto p-6">

      {/* 🌱 Hero Section */}
      <section className="text-center mb-10">
        <h2 className="text-4xl font-bold text-green-700 mb-4 animate-bounce">
          Join the E-Waste Revolution 🌍
        </h2>
        <p className="text-lg text-gray-700 max-w-2xl mx-auto">
          Let’s take a small step towards a cleaner, greener India by responsibly managing electronic waste.
          Be a part of the change — recycle smart, live sustainably!
        </p>

       <EwasteInfo />
      </section>

      {/* ♻️ Registration Section */}
      <section className="mt-16 mb-10">
        <h2 className="text-3xl font-bold text-green-700 text-center mb-6">
          Register Your E-Waste Today ♻️
        </h2>
        <p className="text-gray-700 text-center max-w-2xl mx-auto mb-6">
          Are you a student, teacher, or citizen? Register the electronic waste you wish to recycle!  
          The data will be securely shared with authorized government collection centers.
        </p>
        <RegistrationForm />
      </section>


    </div>
  );
};

export default Home;
