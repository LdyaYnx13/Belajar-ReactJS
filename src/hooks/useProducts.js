import { useEffect, useState } from "react";

import {
  getProducts,
  addProduct,
  updateProduct,
  deleteProduct,
} from "../services/productlogic";

export function useProducts() {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // GET
  const fetchProducts = async () => {
    try {
      setLoading(true);
      setError("");

      const data = await getProducts();

      setProducts(data);
    } catch (error) {
      console.error("GET ERROR:", error);
      setError("Gagal mengambil data.");
    } finally {
      setLoading(false);
    }
  };

  // POST
  const createProduct = async (product) => {
    try {
      setError("");

      const newProduct = await addProduct(product);

      setProducts((currentProducts) => [
        ...currentProducts,
        newProduct,
      ]);
    } catch (error) {
      console.error("POST ERROR:", error);
      setError("Gagal menambahkan produk.");
    }
  };

  // PUT
  const editProduct = async (id, product) => {
    try {
      setError("");

      const updatedProduct = await updateProduct(
        id,
        product
      );

      setProducts((currentProducts) =>
        currentProducts.map((item) =>
          item.id === id
            ? updatedProduct
            : item
        )
      );
    } catch (error) {
      console.error("PUT ERROR:", error);
      setError("Gagal mengupdate produk.");
    }
  };

  // DELETE
  const removeProduct = async (id) => {
    try {
      setError("");

      await deleteProduct(id);

      setProducts((currentProducts) =>
        currentProducts.filter(
          (product) => product.id !== id
        )
      );
    } catch (error) {
      console.error("DELETE ERROR:", error);
      setError("Gagal menghapus produk.");
    }
  };

  // GET saat pertama kali halaman dibuka
  useEffect(() => {
    fetchProducts();
  }, []);

  return {
    products,
    loading,
    error,
    createProduct,
    editProduct,
    removeProduct,
  };
}