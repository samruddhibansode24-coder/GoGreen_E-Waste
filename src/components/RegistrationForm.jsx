import React, { useState } from "react";

const RegistrationForm = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    ewasteWeight: "",
  });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(
      `Thank you ${formData.name}! You have registered ${formData.ewasteWeight} kg of e-waste. Data sent to government centers.`
    );
    setFormData({ name: "", email: "", ewasteWeight: "" });
  };

  return (
    <div className="max-w-lg mx-auto bg-green-50 border border-green-200 rounded-2xl p-6 shadow-md hover:shadow-lg transition-shadow duration-300">
      <form onSubmit={handleSubmit}>
        <div className="mb-4">
          <label className="block text-green-800 font-semibold mb-1">Full Name</label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
            className="w-full p-2 rounded-lg border border-green-300 focus:ring-2 focus:ring-green-500 outline-none"
          />
        </div>

        <div className="mb-4">
          <label className="block text-green-800 font-semibold mb-1">Email Address</label>
          <input
            type="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            required
            className="w-full p-2 rounded-lg border border-green-300 focus:ring-2 focus:ring-green-500 outline-none"
          />
        </div>

        <div className="mb-4">
          <label className="block text-green-800 font-semibold mb-1">E-Waste (in kg)</label>
          <input
            type="number"
            name="ewasteWeight"
            value={formData.ewasteWeight}
            onChange={handleChange}
            required
            className="w-full p-2 rounded-lg border border-green-300 focus:ring-2 focus:ring-green-500 outline-none"
          />
        </div>

        <button
          type="submit"
          className="w-full bg-green-600 hover:bg-green-700 text-white font-semibold py-2 rounded-lg transition-all duration-300"
        >
          Submit
        </button>
      </form>
    </div>
  );
};

export default RegistrationForm;
