function ProductList({
  products,
  onEdit,
  onDelete,
}) {
  if (products.length === 0) {
    return (
      <div className="empty">
        <h3>📭 Data tidak ditemukan</h3>
        <p>
          Belum ada produk yang sesuai dengan pencarian.
        </p>
      </div>
    );
  }

  return (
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
          {products.map((product) => (
            <tr key={product.id}>
              <td>{product.id}</td>

              <td>
                <strong>{product.name}</strong>
              </td>

              <td>
                Rp {product.price.toLocaleString("id-ID")}
              </td>

              <td>
                <button
                  className="btn btn-edit"
                  onClick={() => onEdit(product)}
                >
                  Edit
                </button>

                <button
                  className="btn btn-delete"
                  onClick={() => onDelete(product.id)}
                >
                  Hapus
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default ProductList;