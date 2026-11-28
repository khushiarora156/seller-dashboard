import { useEffect, useState } from "react";
import ProductForm from "./components/ProductForm.jsx";
import ProductTable from "./components/ProductTable.jsx";
import "./App.css";

function App() {
  const [products, setProducts] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("sellerProducts")) || [];
    } catch {
      return [];
    }
  });

  const [editProduct, setEditProduct] = useState(null);

  useEffect(() => {
    localStorage.setItem("sellerProducts", JSON.stringify(products));
  }, [products]);

  const addProduct = (product) => {
    setProducts((current) => [...current, { ...product, id: Date.now() }]);
  };

  const updateProduct = (updatedProduct) => {
    setProducts((current) =>
      current.map((product) =>
        product.id === updatedProduct.id ? updatedProduct : product
      )
    );
    setEditProduct(null);
  };

  const deleteProduct = (id) => {
    setProducts((current) => current.filter((product) => product.id !== id));
    if (editProduct?.id === id) setEditProduct(null);
  };

  return (
    <main className="page">
      <header className="page-header">
        <div>
          <p className="eyebrow">STORE MANAGEMENT</p>
          <h1>Seller Dashboard</h1>
          <p className="subtitle">Manage your products in one place.</p>
        </div>
        <div className="summary-card">
          <span>Total products</span>
          <strong>{products.length}</strong>
        </div>
      </header>

      <ProductForm
        addProduct={addProduct}
        editProduct={editProduct}
        updateProduct={updateProduct}
        cancelEdit={() => setEditProduct(null)}
      />

      <ProductTable
        products={products}
        onEdit={setEditProduct}
        onDelete={deleteProduct}
      />

      <p className="footer-note">
        Your product data is saved in this browser using local storage.
      </p>
    </main>
  );
}

export default App;
