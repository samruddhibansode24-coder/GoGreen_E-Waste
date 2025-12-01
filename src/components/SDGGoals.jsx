import React from "react";

const sdgs = [
  { 
    id: 3, 
    title: "Good Health & Well-being",
    desc: "Handle e-waste safely to protect people from harmful chemicals. Train workers and communities to stay safe while managing waste.", 
    logo: "/images/sdg3.png" 
  },
  { 
    id: 8, 
    title: "Decent Work & Economic Growth",
    desc: "Create green jobs in recycling, repair, and refurbishment. Help people learn skills for safe and sustainable work in this sector.", 
    logo: "/images/sdg8.png" 
  },
  { 
    id: 9, 
    title: "Industry, Innovation & Infrastructure",
    desc: "Build modern recycling facilities and promote eco-friendly designs. Encourage new ideas to recover and reuse materials efficiently.", 
    logo: "/images/sdg9.png" 
  },
  { 
    id: 11, 
    title: "Sustainable Cities & Communities",
    desc: "Set up convenient e-waste collection points in cities. Teach citizens how to dispose of electronics responsibly.", 
    logo: "/images/sdg11.png" 
  },
  { 
    id: 12, 
    title: "Responsible Consumption & Production",
    desc: "Reuse, repair, and recycle to reduce electronic waste. Make manufacturers responsible for taking back old products.", 
    logo: "/images/sdg12.png" 
  },
  { 
    id: 13, 
    title: "Climate Action",
    desc: "Recover materials from e-waste to reduce mining and emissions. Recycle in ways that lower greenhouse gases and landfill waste.", 
    logo: "/images/sdg13.png" 
  },
  { 
    id: 14, 
    title: "Life Below Water",
    desc: "Stop e-waste from entering rivers, lakes, and oceans. Protect aquatic life from toxic chemicals leaking from waste.", 
    logo: "/images/sdg14.png" 
  },
  { 
    id: 15, 
    title: "Life on Land",
    desc: "Keep land and soil clean by preventing illegal dumping. Safeguard plants, animals, and biodiversity from harmful pollution.", 
    logo: "/images/sdg15.png" 
  },
  { 
    id: 17, 
    title: "Partnerships for the Goals",
    desc: "Work together—governments, businesses, and communities—to manage e-waste. Share knowledge and technology globally to improve recycling and safety.", 
    logo: "/images/sdg17.png" 
  },
];

function SDGGoals() {
  return (
    <section id="sdg" className="bg-green-50 py-16">
      <div className="container mx-auto px-4">
        {/* Heading with underline effect */}
        <h2 className="text-3xl font-bold text-green-800 mb-6 text-center relative">
          Sustainable Development Goals (SDGs)
          <span className="block h-1 bg-gradient-to-r from-green-600 to-green-400 mt-3 w-24 mx-auto rounded-full"></span>
        </h2>

        <p className="text-center text-gray-700 mb-12 max-w-2xl mx-auto">
          The SDGs are a set of global goals designed to make the world a better and more sustainable place. 
          E-waste management contributes to many of these goals through cleaner practices and innovation.
        </p>

        {/* SDG Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
          {sdgs.map((sdg) => (
            <div
              key={sdg.id}
              className="bg-white rounded-xl shadow-md p-6 flex flex-col items-center border border-green-200 hover:shadow-xl hover:border-green-600 hover:scale-105 transition-transform duration-300"
            >
              <img src={sdg.logo} alt={sdg.title} className="w-20 h-20 mb-4" />
              <h3 className="font-semibold text-green-700 text-center mb-2 text-lg">{sdg.title}</h3>
              <p className="text-gray-700 text-center text-sm">{sdg.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export default SDGGoals;
