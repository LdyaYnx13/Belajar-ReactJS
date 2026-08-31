import { useEffect, useState } from "react";
import ProductForm from "./components/ProductForm";
import ProductList from "./components/ProductList";
import SearchBar from "./components/SearchBar";
import {
  getProducts,
  saveProducts,
} from "./services/productService";

function App() {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");
  const [editingProduct, setEditingProduct] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    loadProducts();
  }, []);

  const loadProducts = () => {
    try {
      setLoading(true);

      const data = getProducts();
      setProducts(data);

      setError("");
    } catch (err) {
      setError("Gagal mengambil data produk.");
    } finally {
      setLoading(false);
    }
  };

  const handleAdd = () => {
    setEditingProduct(null);
    setShowForm(true);
  };

  const handleEdit = (product) => {
    setEditingProduct(product);
    setShowForm(true);
  };

  const handleDelete = (id) => {
    const confirmDelete = window.confirm(
      "Apakah kamu yakin ingin menghapus produk ini?"
    );

    if (!confirmDelete) {
      return;
    }

    const updatedProducts = products.filter(
      (product) => product.id !== id
    );

    setProducts(updatedProducts);
    saveProducts(updatedProducts);
  };

  const handleSubmit = (formData) => {
    try {
      let updatedProducts;

      if (editingProduct) {
        updatedProducts = products.map((product) =>
          product.id === editingProduct.id
            ? {
                ...product,
                ...formData,
              }
            : product
        );
      } else {
       const newProduct = {
  id: products.length > 0
    ? Math.max(...products.map((product) => product.id)) + 1
    : 1,
  ...formData,
};

        updatedProducts = [...products, newProduct];
      }

      setProducts(updatedProducts);
      saveProducts(updatedProducts);

      setShowForm(false);
      setEditingProduct(null);
      setError("");
    } catch (err) {
      setError("Gagal menyimpan data.");
    }
  };

  const filteredProducts = products.filter((product) =>
    product.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="container">
      <header className="header">
        <div>
          <h1>📦 Manajemen Produk</h1>
          <p>CRUD React JS + LocalStorage</p>
        </div>

        <button
          className="btn btn-primary"
          onClick={handleAdd}
        >
          + Tambah Produk
        </button>
      </header>

      <SearchBar
        search={search}
        setSearch={setSearch}
      />

      {error && (
        <div className="alert-error">
          {error}
        </div>
      )}

      {loading ? (
        <div className="loading">
          Loading data...
        </div>
      ) : (
        <ProductList
          products={filteredProducts}
          onEdit={handleEdit}
          onDelete={handleDelete}
        />
      )}

      {showForm && (
        <ProductForm
          product={editingProduct}
          onSubmit={handleSubmit}
          onCancel={() => {
            setShowForm(false);
            setEditingProduct(null);
          }}
        />
      )}
    </div>
  );
}

export default App;