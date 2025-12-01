import React from "react";

function Footer() {
  return (
    <footer className="bg-green-700 text-white py-8 mt-10">
      <div className="container mx-auto px-4 text-center">
        <p className="text-lg font-semibold mb-2">
          Together, we can make India greener and cleaner 🌱
        </p>
        <p className="text-sm text-green-100 mb-4">
          This initiative supports the college e-waste collection drive.
        </p>

        <hr className="border-green-500 my-4 w-3/4 mx-auto" />

        <p className="text-sm text-green-200">
          © {new Date().getFullYear()} E-Waste Portal | All Rights Reserved
        </p>
      </div>
    </footer>
  );
}

export default Footer;
