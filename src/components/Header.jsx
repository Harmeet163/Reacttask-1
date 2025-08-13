import React from "react";
import { FiSearch } from "react-icons/fi";

export default function Header({
  categories,
  searchTerm,
  setSearchTerm,
  selectedCategory,
  setSelectedCategory,
}) {
  return (
    <header className="bg-[#FF6B6B] text-white sticky top-0 z-10 shadow-md">
      <div className="max-w-7xl mx-auto px-4 py-3 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
       
        <h1 className="text-xl font-bold whitespace-nowrap">
          Product Inventory
        </h1>

       
        <div className="flex flex-wrap items-center gap-3 w-full sm:w-auto">
          <div className="relative flex-1 min-w-[200px]">
            <FiSearch className="absolute left-3 top-1/2 -translate-y-1/2 text-[#636E72]" />
            <input
              type="text"
              placeholder="Search products..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-3 py-2 rounded-full bg-white border border-[#FFD93D]/60 shadow-md focus:border-[#FFD93D] focus:ring focus:ring-[#FFD93D]/50 text-[#2D3436] placeholder-[#636E72]"
            />
          </div>


          <select
            value={selectedCategory}
            onChange={(e) => setSelectedCategory(e.target.value)}
            className="px-3 py-2 rounded-full bg-white capitalize border border-[#FFD93D]/60 shadow-md focus:border-[#FFD93D] focus:ring focus:ring-[#FFD93D]/50 text-[#2D3436]"
          >
            <option value="all">All Categories</option>
            {categories.map((cat) => (
              <option key={cat} value={cat} className="capitalize">
                {cat}
              </option>
            ))}
          </select>
        </div>
      </div>
    </header>
  );
}
