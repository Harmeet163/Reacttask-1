import React from "react";
import { FiPlus } from "react-icons/fi";

export default function FloatingAddButton({ onClick }) {
  return (
    <button
      onClick={onClick}
      className="fixed bottom-6 right-6 bg-[#FF6B6B] text-white rounded-full w-16 h-16 flex items-center justify-center shadow-lg hover:bg-[#e85c5c] transition-transform transform hover:scale-110"
      aria-label="Add Product"
    >
      <FiPlus size={28} />
    </button>
  );
}
