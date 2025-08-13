import axios from "axios";

const API_URL = "https://fakestoreapi.com";

export const getProducts = () => axios.get(`${API_URL}/products`);
export const getCategories = () => axios.get(`${API_URL}/products/categories`);
export const addProduct = (data) => axios.post(`${API_URL}/products`, data);
export const updateProduct = (id, data) =>
  axios.put(`${API_URL}/products/${id}`, data);
export const deleteProduct = (id) =>
  axios.delete(`${API_URL}/products/${id}`);
