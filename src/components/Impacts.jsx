import React from "react";

const impacts = [
  { title: "Environmental Damage", desc: "Toxic substances from e-waste harm air, soil, and water." },
  { title: "Health Risks", desc: "Workers in informal recycling sectors face exposure to harmful chemicals." },
  { title: "Economic Loss", desc: "Improper recycling leads to loss of valuable metals and energy resources." },
  { title: "Water Pollution", desc: "Chemicals from e-waste can contaminate rivers, lakes, and groundwater." },
  { title: "Biodiversity Threat", desc: "Wildlife can be affected by hazardous chemicals and improper disposal." },
  { title: "Climate Impact", desc: "E-waste in landfills increases greenhouse gas emissions due to decomposition." },
];

function Impacts() {
  return (
    <section id="impacts" className="bg-green-50 py-16">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold text-green-800 mb-6 text-center relative inline-block">
          Impacts of Improper E-Waste Disposal
          <span className="block h-1 bg-gradient-to-r from-green-600 to-green-400 mt-2 w-2/3 mx-auto rounded-full"></span>
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {impacts.map((impact, idx) => (
            <div
              key={idx}
              className="bg-white rounded-lg shadow-md border border-green-200 hover:border-green-500 hover:shadow-lg p-6 transition-transform duration-300 hover:scale-105"
            >
              <h3 className="text-green-700 font-semibold mb-2">{impact.title}</h3>
              <p className="text-gray-700 text-sm">{impact.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default Impacts;
