import React from "react";
import ProductCard from "./ProductCard";
import { FiPackage } from "react-icons/fi";

export default function ProductList({ loading, products, onEdit, onDelete }) {
  if (loading) {
    return (
      <p className="text-center text-[#636E72] py-8 text-lg">
        Loading products...
      </p>
    );
  }

  if (products.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-12 text-center">
        <FiPackage className="text-6xl text-[#FFD93D] mb-4" />
        <p className="text-[#636E72] text-lg font-medium">
          No products found.
        </p>
      </div>
    );
  }

  return (
    <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
      {products.map((product) => (
        <ProductCard
          key={product.id}
          product={product}
          onEdit={onEdit}
          onDelete={onDelete}
        />
      ))}
    </div>
  );
}
