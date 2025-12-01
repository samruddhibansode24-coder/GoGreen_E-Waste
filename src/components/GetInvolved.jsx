import React from "react";

const campaigns = [
  { name: "NGO Green Earth", image: "/images/ngo1.jpg", role: "Collects e-waste from schools and offices." },
  { name: "Govt E-Waste Unit", image: "/images/govt1.jpg", role: "Properly disposes and recycles electronics." },
  { name: "PCCOE Campus Drive", image: "/images/pccoe.jpg", role: "Runs awareness campaigns and collection drives." },
];

function GetInvolved() {
  return (
    <section id="get-involved" className="bg-green-50 py-16">
      <div className="container mx-auto px-4">
      <h2 className="text-3xl font-bold text-green-800 mb-6 text-center relative inline-block">
  Get Involved
  <span className="block h-1 bg-gradient-to-r from-green-600 to-green-400 mt-2 w-2/3 mx-auto rounded-full"></span>
</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {campaigns.map((camp, idx) => (
            <div key={idx} className="bg-white rounded-lg shadow-md p-6 hover:shadow-xl hover:scale-105 transition-transform duration-300">
              <img src={camp.image} alt={camp.name} className="rounded-md mb-4 w-full h-48 object-cover" />
              <h3 className="text-green-800 font-semibold text-xl mb-2">{camp.name}</h3>
              <p className="text-gray-700">{camp.role}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default GetInvolved;
