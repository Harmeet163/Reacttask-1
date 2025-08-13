import React from "react";

export default function ConfirmDeleteModal({ productName, onClose, onConfirm }) {
  return (
    <div className="fixed inset-0 bg-black/40 backdrop-blur-sm flex justify-center items-center z-50 animate-fadeIn">
      <div className="bg-[#FFF9F0] p-6 rounded-2xl shadow-xl w-full max-w-sm border border-[#FFD93D]/30">
        <h2 className="text-xl font-bold text-[#2D3436] mb-3">Delete Product</h2>
        <p className="text-[#636E72]">
          Are you sure you want to delete <strong className="text-[#2D3436]">{productName}</strong>?
        </p>
        <div className="mt-6 flex gap-3">
          <button
            onClick={onClose}
            className="flex-1 bg-[#FFD93D] text-[#2D3436] px-4 py-2 rounded-lg shadow-sm hover:bg-[#f2c92d] transition"
          >
            Cancel
          </button>
          <button
            onClick={onConfirm}
            className="flex-1 bg-[#FF6B6B] text-white px-4 py-2 rounded-lg shadow-sm hover:bg-[#e85c5c] transition"
          >
            Delete
          </button>
        </div>
      </div>
    </div>
  );
}
