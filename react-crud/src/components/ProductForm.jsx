import { useEffect, useState } from "react";

function ProductForm({
  product,
  onSubmit,
  onCancel,
}) {
  const [name, setName] = useState("");
  const [price, setPrice] = useState("");
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (product) {
      setName(product.name);
      setPrice(product.price);
    } else {
      setName("");
      setPrice("");
    }

    setErrors({});
  }, [product]);

  const validate = () => {
    const newErrors = {};

    if (!name.trim()) {
      newErrors.name = "Nama produk wajib diisi.";
    }

    if (!price) {
      newErrors.price = "Harga wajib diisi.";
    } else if (Number(price) <= 0) {
      newErrors.price = "Harga harus lebih dari 0.";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!validate()) {
      return;
    }

    onSubmit({
      name: name.trim(),
      price: Number(price),
    });
  };

  return (
    <div className="modal-overlay">
      <div className="modal">
        <div className="modal-header">
          <h2>
            {product
              ? "✏️ Edit Produk"
              : "➕ Tambah Produk"}
          </h2>

          <button
            className="close"
            onClick={onCancel}
          >
            ×
          </button>
        </div>

        <form onSubmit={handleSubmit}>
          <div className="form-group">
            <label>Nama Produk</label>

            <input
              type="text"
              value={name}
              placeholder="Contoh: Laptop"
              onChange={(e) => setName(e.target.value)}
            />

            {errors.name && (
              <small className="error">
                {errors.name}
              </small>
            )}
          </div>

          <div className="form-group">
            <label>Harga</label>

            <input
              type="number"
              value={price}
              placeholder="Contoh: 500000"
              onChange={(e) => setPrice(e.target.value)}
            />

            {errors.price && (
              <small className="error">
                {errors.price}
              </small>
            )}
          </div>

          <div className="form-actions">
            <button
              type="button"
              className="btn btn-secondary"
              onClick={onCancel}
            >
              Batal
            </button>

            <button
              type="submit"
              className="btn btn-primary"
            >
              {product ? "Update Produk" : "Simpan Produk"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default ProductForm;