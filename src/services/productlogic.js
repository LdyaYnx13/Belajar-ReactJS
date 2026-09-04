import axios from "axios";

const API_URL = import.meta.env.VITE_API_URL;

// GET
export const getProducts = async () => {
  const response = await axios.get(API_URL);
  return response.data;
};

// POST
export const addProduct = async (product) => {
  // Ambil data yang sudah ada
  const products = await getProducts();

  // Ambil ID yang berupa angka
  const numericIds = products
    .map((item) => Number(item.id))
    .filter((id) => !isNaN(id));

  // Cari ID terbesar
  const maxId = numericIds.length > 0
    ? Math.max(...numericIds)
    : 0;

  // ID berikutnya
  const newId = String(maxId + 1);

  const response = await axios.post(API_URL, {
    id: newId,
    name: product.name,
    price: Number(product.price),
  });

  return response.data;
};

// PUT
export const updateProduct = async (id, product) => {
  const response = await axios.put(`${API_URL}/${id}`, {
    name: product.name,
    price: Number(product.price),
  });

  return response.data;
};

// DELETE
export const deleteProduct = async (id) => {
  const response = await axios.delete(`${API_URL}/${id}`);

  return response.data;
};