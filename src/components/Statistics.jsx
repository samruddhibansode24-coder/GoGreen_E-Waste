import React from "react";
import { Pie } from "react-chartjs-2";
import { Chart as ChartJS, ArcElement, Tooltip, Legend } from "chart.js";

ChartJS.register(ArcElement, Tooltip, Legend);

const data = {
  labels: ["Properly Recycled", "Informal Sector", "Discarded"],
  datasets: [
    {
      label: 'E-Waste Statistics',
      data: [40, 35, 25],
      backgroundColor: ['#16a34a', '#86efac', '#d1fae5'],
      borderColor: ['#14532d', '#4d7c0f', '#065f46'],
      borderWidth: 1,
    },
  ],
};

function Statistics() {
  return (
    <section id="statistics" className="bg-white py-16">
      <div className="container mx-auto px-4 text-center">
        <h2 className="text-3xl font-bold text-green-800 mb-6 text-center relative inline-block">
  E-Waste Statistics
  <span className="block h-1 bg-gradient-to-r from-green-600 to-green-400 mt-2 w-2/3 mx-auto rounded-full"></span>
</h2>

        <p className="text-gray-700 mb-8">This pie chart shows the percentage of e-waste handled properly versus the informal sector and discarded.</p>
        <div className="max-w-md mx-auto bg-green-50 rounded-lg p-6 shadow-md hover:shadow-xl transition-shadow duration-300">
          <Pie data={data} />
        </div>
      </div>
    </section>
  );
}

export default Statistics;
