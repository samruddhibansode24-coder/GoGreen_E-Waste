import React, { useState } from "react";

function Calculate() {
  const [weight, setWeight] = useState("");
  const [result, setResult] = useState(null);

  const handleCalculate = () => {
    const res = weight * 0.7; // Example: 70% recoverable material
    setResult(res.toFixed(2));
  };

  return (
    <section id="calculate" className="bg-white py-16">
      <div className="container mx-auto px-4 text-center">
        <h2 className="text-3xl font-bold text-green-800 mb-6 text-center relative inline-block">
 E-Waste Recycling Calculator
  <span className="block h-1 bg-gradient-to-r from-green-600 to-green-400 mt-2 w-2/3 mx-auto rounded-full"></span>
</h2>
        <p className="text-gray-700 mb-6">Enter the weight of your e-waste to estimate the amount of recyclable material.</p>
        <div className="max-w-md mx-auto bg-green-50 rounded-lg shadow-md p-6 hover:shadow-xl transition-shadow duration-300">
          <input
            type="number"
            placeholder="Enter weight in kg"
            className="border border-green-300 rounded p-2 w-full mb-4 focus:outline-none focus:ring-2 focus:ring-green-600"
            value={weight}
            onChange={(e) => setWeight(e.target.value)}
          />
          <button
            onClick={handleCalculate}
            className="bg-green-600 text-white px-6 py-2 rounded hover:bg-green-700 transition-colors duration-300"
          >
            Calculate
          </button>
          {result && (
            <p className="mt-4 text-green-800 font-semibold text-lg">
              Estimated recyclable material: {result} kg
            </p>
          )}
        </div>
      </div>
    </section>
  );
}

export default Calculate;
