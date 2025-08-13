import React, { useEffect, useState } from "react";
import {
  getProducts,
  getCategories,
  addProduct,
  updateProduct,
  deleteProduct,
} from "./api/productApi";

import Header from "./components/Header";
import ProductList from "./components/ProductList";
import ProductFormModal from "./components/ProductFormModal";
import ConfirmDeleteModal from "./components/ConfirmDeleteModal";
import FloatingAddButton from "./components/FloatingAddButton";

export default function App() {
  const [products, setProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [isFormOpen, setIsFormOpen] = useState(false);
  const [isDeleteOpen, setIsDeleteOpen] = useState(false);
  const [currentProduct, setCurrentProduct] = useState(null);
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedCategory, setSelectedCategory] = useState("all");

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [productRes, categoryRes] = await Promise.all([
          getProducts(),
          getCategories(),
        ]);
        setProducts(productRes.data);
        setCategories(categoryRes.data);
      } catch (err) {
        console.error("Error fetching data:", err);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  const handleSaveProduct = async (data) => {
    try {
      if (currentProduct) {
        const res = await updateProduct(currentProduct.id, data);
        setProducts((prev) =>
          prev.map((p) => (p.id === currentProduct.id ? res.data : p))
        );
      } else {
        const res = await addProduct(data);
        setProducts([res.data, ...products]);
      }
    } catch (err) {
      console.error("Error saving product:", err);
    } finally {
      setCurrentProduct(null);
      setIsFormOpen(false);
    }
  };

  const handleDeleteProduct = async () => {
    try {
      await deleteProduct(currentProduct.id);
      setProducts((prev) => prev.filter((p) => p.id !== currentProduct.id));
    } catch (err) {
      console.error("Error deleting product:", err);
    } finally {
      setCurrentProduct(null);
      setIsDeleteOpen(false);
    }
  };

  const filteredProducts = products.filter((product) => {
    const matchesSearch = product.title
      .toLowerCase()
      .includes(searchTerm.toLowerCase());
    const matchesCategory =
      selectedCategory === "all" || product.category === selectedCategory;
    return matchesSearch && matchesCategory;
  });

  return (
    <div className="min-h-screen bg-gray-100 relative">
      <Header
        categories={categories}
        searchTerm={searchTerm}
        setSearchTerm={setSearchTerm}
        selectedCategory={selectedCategory}
        setSelectedCategory={setSelectedCategory}
      />

      <main className="max-w-7xl mx-auto p-4">
        <ProductList
          loading={loading}
          products={filteredProducts}
          onEdit={(product) => {
            setCurrentProduct(product);
            setIsFormOpen(true);
          }}
          onDelete={(product) => {
            setCurrentProduct(product);
            setIsDeleteOpen(true);
          }}
        />
      </main>

      <FloatingAddButton onClick={() => setIsFormOpen(true)} />

      {isFormOpen && (
        <ProductFormModal
          product={currentProduct}
          onClose={() => {
            setCurrentProduct(null);
            setIsFormOpen(false);
          }}
          onSave={handleSaveProduct}
        />
      )}

      {isDeleteOpen && (
        <ConfirmDeleteModal
          productName={currentProduct?.title}
          onClose={() => setIsDeleteOpen(false)}
          onConfirm={handleDeleteProduct}
        />
      )}
    </div>
  );
}
