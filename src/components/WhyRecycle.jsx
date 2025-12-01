import React from "react";

const reasons = [
  { title: "Environmental Protection", image: "/images/bad_practice.jpg", desc: "Prevent pollution caused by improper e-waste disposal." },
  { title: "Resource Conservation", image: "/images/ewaste1.jpg", desc: "Recover valuable materials like gold, silver, and copper." },
  { title: "Health Safety", image: "/images/bad_practice.jpg", desc: "Reduce health risks caused by informal recycling." },
  { title: "Energy Saving", image: "/images/ewaste2.jpg", desc: "Recycling electronics consumes less energy than producing from raw materials." },
  { title: "Community Awareness", image: "/images/ewaste3.jpg", desc: "Educates citizens about responsible e-waste disposal and sustainability." },
];

function WhyRecycle() {
  return (
    <section id="why-recycle" className="bg-white py-16">
      <div className="container mx-auto px-4">
        {/* Section Heading */}
        <h2 className="text-3xl font-bold text-green-800 mb-6 text-center relative inline-block">
          Why Recycle E-Waste?
          <span className="block h-1 bg-gradient-to-r from-green-600 to-green-400 mt-2 w-2/3 mx-auto rounded-full"></span>
        </h2>

        <p className="text-gray-700 text-center mb-12 max-w-2xl mx-auto">
          Recycling e-waste is crucial for protecting the environment, saving resources, and ensuring the health and safety of communities.
        </p>

        {/* Reasons Cards */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {reasons.map((reason, idx) => (
            <div
              key={idx}
              className="bg-green-50 rounded-xl shadow-md p-6 flex flex-col items-center border border-green-200 hover:shadow-xl hover:border-green-600 hover:scale-105 transition-transform duration-300"
            >
              <img
                src={reason.image}
                alt={reason.title}
                className="w-full h-40 object-cover rounded mb-4"
              />
              <h3 className="text-green-700 font-semibold text-xl mb-2 text-center">
                {idx + 1}️⃣ {reason.title}
              </h3>
              <p className="text-gray-700 text-center text-sm">{reason.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default WhyRecycle;
