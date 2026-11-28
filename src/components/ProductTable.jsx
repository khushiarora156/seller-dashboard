function ProductTable({ products, onEdit, onDelete }) {
  return (
    <section className="panel">
      <div className="section-heading">
        <div>
          <p className="eyebrow">YOUR INVENTORY</p>
          <h2>Product list</h2>
        </div>
        <span className="count-badge">{products.length} products</span>
      </div>

      {products.length === 0 ? (
        <div className="empty-state">
          <div className="empty-icon">▦</div>
          <h3>No products added yet</h3>
          <p>Use the form above to add your first product.</p>
        </div>
      ) : (
        <div className="table-wrap">
          <table>
            <thead>
              <tr>
                <th>Product</th>
                <th>Description</th>
                <th>Category</th>
                <th>Price</th>
                <th>Stock</th>
                <th>Actions</th>
              </tr>
            </thead>
            <tbody>
              {products.map((product) => (
                <tr key={product.id}>
                  <td>
                    <div className="product-cell">
                      {product.image ? (
                        <img
                          className="product-thumb"
                          src={product.image}
                          alt={product.name}
                          onError={(event) => { event.currentTarget.style.display = "none"; }}
                        />
                      ) : (
                        <div className="product-placeholder">▧</div>
                      )}
                      <strong>{product.name}</strong>
                    </div>
                  </td>
                  <td className="description-cell">{product.description}</td>
                  <td><span className="category-badge">{product.category}</span></td>
                  <td>₹{Number(product.price).toLocaleString("en-IN")}</td>
                  <td>{product.quantity}</td>
                  <td>
                    <div className="action-buttons">
                      <button className="edit-button" onClick={() => onEdit(product)}>Edit</button>
                      <button className="delete-button"
                        onClick={() => {
                          if (window.confirm(`Delete "${product.name}"?`)) onDelete(product.id);
                        }}>
                        Delete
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
  );
}

export default ProductTable;
