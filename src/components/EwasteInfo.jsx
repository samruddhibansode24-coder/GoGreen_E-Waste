import React from "react";

const infos = [
  {
    image: "/images/ewaste1.jpg",
    title: "What is E-Waste?",
    desc: "E-waste includes old electronics like phones, laptops, TVs, and batteries that need proper disposal."
  },
  {
    image: "/images/ewaste2.jpg",
    title: "Why Recycle?",
    desc: "Improper disposal of e-waste can harm the environment, pollute water and soil, and affect human health."
  },
  {
    image: "/images/ewaste3.jpg",
    title: "How We Help",
    desc: "Our portal connects students, citizens, and organizations to authorized e-waste recycling centers safely."
  },
  {
    image: "/images/ewaste4.jpg",
    title: "Make a Difference",
    desc: "Even small contributions of e-waste can help save valuable resources and reduce pollution."
  },
];

function EwasteInfo() {
  return (
    <section id="ewaste-info" className="bg-green-50 py-16">
      <div className="container mx-auto px-4">
        <h2 className="text-3xl font-bold text-green-800 mb-8 text-center relative inline-block">
          Learn About E-Waste
          <span className="block h-1 bg-gradient-to-r from-green-600 to-green-400 mt-2 w-2/3 mx-auto rounded-full"></span>
        </h2>
        <p>E-waste is discarded electronic equipment, like phones and computers, that contains toxic materials such as lead and mercury. It harms the environment and human health through air, soil, and water contamination from improper disposal, and can cause respiratory issues, neurological damage, and cancer.</p>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {infos.map((info, idx) => (
            <div
              key={idx}
              className="bg-white rounded-lg shadow-md p-4 flex flex-col items-center hover:shadow-xl transition-shadow duration-300">
              <img src={info.image} alt={info.title} className="w-full h-40 object-cover rounded-md mb-4" />
              <h3 className="text-green-700 font-semibold text-lg mb-2 text-center">{info.title}</h3>
              <p className="text-gray-700 text-sm text-center">{info.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default EwasteInfo;
