import { useState } from "react";
import { useProducts } from "./hooks/useProducts";
import "./App.css";

function App() {
  const {
    products,
    loading,
    error,
    createProduct,
    editProduct,
    removeProduct,
  } = useProducts();

  const [form, setForm] = useState({
    name: "",
    price: "",
  });

  const [editingId, setEditingId] = useState(null);

  // State untuk search
  const [search, setSearch] = useState("");

  // =========================
  // HANDLE INPUT
  // =========================

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  // =========================
  // RESET FORM
  // =========================

  const resetForm = () => {
    setForm({
      name: "",
      price: "",
    });

    setEditingId(null);
  };

  // =========================
  // SUBMIT
  // =========================

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.name.trim() || !form.price) {
      alert("Nama dan harga wajib diisi!");
      return;
    }

    if (editingId) {
      await editProduct(editingId, form);
    } else {
      await createProduct(form);
    }

    resetForm();
  };

  // =========================
  // EDIT
  // =========================

  const handleEdit = (product) => {
    setEditingId(product.id);

    setForm({
      name: product.name,
      price: product.price,
    });

    // Scroll ke form
    window.scrollTo({
      top: 0,
      behavior: "smooth",
    });
  };

  // =========================
  // DELETE
  // =========================

  const handleDelete = async (id) => {
    const yakin = window.confirm(
      "Apakah kamu yakin ingin menghapus produk ini?"
    );

    if (!yakin) return;

    await removeProduct(id);
  };

  // =========================
  // SEARCH
  // =========================

  const filteredProducts = products.filter((product) =>
    product.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="app">
      {/* ================= HEADER ================= */}

      <header className="header">
        <div>
          <h1>CRUD Products</h1>
          <p>Kelola data produk dengan mudah</p>
        </div>

        <div className="total-product">
          <span>Total Produk</span>
          <strong>{products.length}</strong>
        </div>
      </header>

      {/* ================= FORM ================= */}

      <section className="card">
        <div className="card-title">
          <h2>{editingId ? "Edit Produk" : "Tambah Produk"}</h2>

          <p>
            {editingId
              ? "Ubah informasi produk"
              : "Tambahkan produk baru"}
          </p>
        </div>

        <form onSubmit={handleSubmit} className="product-form">
          <div className="form-group">
            <label>Nama Produk</label>

            <input
              type="text"
              name="name"
              placeholder="Contoh: Laptop"
              value={form.name}
              onChange={handleChange}
            />
          </div>

          <div className="form-group">
            <label>Harga</label>

            <input
              type="number"
              name="price"
              placeholder="Contoh: 5000000"
              value={form.price}
              onChange={handleChange}
            />
          </div>

          <div className="form-buttons">
            <button
              type="submit"
              className="btn btn-primary"
              disabled={loading}
            >
              {loading
                ? "Memproses..."
                : editingId
                ? "Update Produk"
                : "Tambah Produk"}
            </button>

            {editingId && (
              <button
                type="button"
                className="btn btn-secondary"
                onClick={resetForm}
              >
                Batal
              </button>
            )}
          </div>
        </form>
      </section>

      {/* ================= ERROR ================= */}

      {error && (
        <div className="alert-error">
          <strong>Terjadi kesalahan</strong>
          <span>{error}</span>
        </div>
      )}

      {/* ================= PRODUCT LIST ================= */}

      <section className="card">
        <div className="list-header">
          <div>
            <h2>Daftar Produk</h2>
            <p>
              {filteredProducts.length} produk ditemukan
            </p>
          </div>

          {/* SEARCH */}

          <div className="search-box">
            <span>🔎</span>

            <input
              type="text"
              placeholder="Cari produk..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>
        </div>

        {/* ================= LOADING ================= */}

        {loading && products.length === 0 ? (
          <div className="state">
            <div className="spinner"></div>
            <p>Memuat data produk...</p>
          </div>
        ) : filteredProducts.length === 0 ? (
          <div className="state">
            <div className="empty-icon">📦</div>

            <h3>
              {search
                ? "Produk tidak ditemukan"
                : "Belum ada produk"}
            </h3>

            <p>
              {search
                ? "Coba gunakan kata kunci lain."
                : "Silakan tambahkan produk melalui form di atas."}
            </p>
          </div>
        ) : (
          /* ================= TABLE ================= */

          <div className="table-wrapper">
            <table>
              <thead>
                <tr>
                  <th>ID</th>
                  <th>Nama Produk</th>
                  <th>Harga</th>
                  <th>Aksi</th>
                </tr>
              </thead>

              <tbody>
                {filteredProducts.map((product, index) => (
  <tr key={product.id}>
    <td>
      <span className="product-id">
        {index + 1}
      </span>
    </td>

                    <td>
                      <strong>{product.name}</strong>
                    </td>

                    <td>
                      <span className="price">
                        Rp{" "}
                        {Number(product.price).toLocaleString(
                          "id-ID"
                        )}
                      </span>
                    </td>

                    <td>
                      <div className="actions">
                        <button
                          className="btn-edit"
                          onClick={() => handleEdit(product)}
                        >
                          ✏️ Edit
                        </button>

                        <button
                          className="btn-delete"
                          onClick={() =>
                            handleDelete(product.id)
                          }
                        >
                          🗑️ Hapus
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      {/* ================= FOOTER ================= */}

      <footer>
        <p>React CRUD • Axios • JSON Server</p>
      </footer>
    </div>
  );
}

export default App;