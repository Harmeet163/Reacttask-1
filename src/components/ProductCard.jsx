import React from "react";
import { FiEdit2, FiTrash2, FiImage } from "react-icons/fi";

export default function ProductCard({ product, onEdit, onDelete }) {
  return (
    <div className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition-all flex flex-col border border-[#FFD93D]/30">

      <div className="bg-[#FFF9F0] flex justify-center items-center h-48 p-4">
        {product.image ? (
          <img
            src={product.image}
            alt={product.title}
            className="max-h-full max-w-full object-contain"
          />
        ) : (
          <FiImage className="text-6xl text-[#FFD93D]" />
        )}
      </div>

      <div className="p-4 flex flex-col flex-grow">
        <h3 className="font-semibold text-lg text-[#2D3436] line-clamp-1">
          {product.title}
        </h3>
        <p className="text-sm text-[#636E72] flex-grow mt-1 line-clamp-2">
          {product.description || "No description available."}
        </p>
        <p className="mt-2 font-bold text-[#FF6B6B]">${product.price}</p>


        <div className="mt-4 flex gap-2">
          <button
            onClick={() => onEdit(product)}
            className="flex-1 flex items-center justify-center gap-2 bg-[#FFD93D] text-[#2D3436] px-3 py-2 rounded-lg hover:bg-[#ffce00] transition"
          >
            <FiEdit2 /> Edit
          </button>
          <button
            onClick={() => onDelete(product)}
            className="flex-1 flex items-center justify-center gap-2 bg-[#FF6B6B] text-white px-3 py-2 rounded-lg hover:bg-[#e85c5c] transition"
          >
            <FiTrash2 /> Delete
          </button>
        </div>
      </div>
    </div>
  );
}
