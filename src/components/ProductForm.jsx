import { useEffect, useState } from "react";

const emptyForm = {
  name: "",
  description: "",
  category: "",
  price: "",
  quantity: "",
  image: ""
};

function ProductForm({ addProduct, editProduct, updateProduct, cancelEdit }) {
  const [form, setForm] = useState(emptyForm);

  useEffect(() => {
    if (editProduct) {
      setForm({
        name: editProduct.name ?? "",
        description: editProduct.description ?? "",
        category: editProduct.category ?? "",
        price: editProduct.price ?? "",
        quantity: editProduct.quantity ?? "",
        image: editProduct.image ?? "",
        id: editProduct.id
      });
    } else {
      setForm(emptyForm);
    }
  }, [editProduct]);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, [name]: value }));
  };

  const handleSubmit = (event) => {
    event.preventDefault();

    if (!form.name.trim() || !form.description.trim() || !form.category ||
        form.price === "" || form.quantity === "") {
      alert("Please fill in all required fields.");
      return;
    }

    const product = {
      ...form,
      name: form.name.trim(),
      description: form.description.trim(),
      price: Number(form.price),
      quantity: Number(form.quantity)
    };

    if (product.price < 0 || product.quantity < 0) {
      alert("Price and quantity cannot be negative.");
      return;
    }

    if (editProduct) {
      updateProduct(product);
    } else {
      addProduct(product);
    }

    setForm(emptyForm);
  };

  return (
    <section className="panel">
      <div className="section-heading">
        <div>
          <p className="eyebrow">PRODUCT DETAILS</p>
          <h2>{editProduct ? "Edit product" : "Add a product"}</h2>
        </div>
        {editProduct && <span className="editing-badge">Editing product</span>}
      </div>

      <form className="product-form" onSubmit={handleSubmit}>
        <label>
          Product name <span>*</span>
          <input name="name" value={form.name} onChange={handleChange}
            placeholder="e.g. Classic sneakers" required />
        </label>

        <label>
          Category <span>*</span>
          <select name="category" value={form.category} onChange={handleChange} required>
            <option value="">Select category</option>
            <option value="Fashion">Fashion</option>
            <option value="Electronics">Electronics</option>
            <option value="Accessories">Accessories</option>
            <option value="Home">Home</option>
            <option value="Beauty">Beauty</option>
            <option value="Other">Other</option>
          </select>
        </label>

        <label className="full-width">
          Description <span>*</span>
          <textarea name="description" value={form.description} onChange={handleChange}
            placeholder="Write a short product description" rows="3" required />
        </label>

        <label>
          Price (₹) <span>*</span>
          <input type="number" name="price" min="0" step="0.01"
            value={form.price} onChange={handleChange} placeholder="999" required />
        </label>

        <label>
          Stock quantity <span>*</span>
          <input type="number" name="quantity" min="0" step="1"
            value={form.quantity} onChange={handleChange} placeholder="10" required />
        </label>

        <label className="full-width">
          Image URL <small>(optional)</small>
          <input type="url" name="image" value={form.image} onChange={handleChange}
            placeholder="https://example.com/product.jpg" />
        </label>

        <div className="form-actions full-width">
          <button className="primary-button" type="submit">
            {editProduct ? "Update product" : "Add product"}
          </button>
          {editProduct && (
            <button className="secondary-button" type="button" onClick={cancelEdit}>
              Cancel
            </button>
          )}
        </div>
      </form>
    </section>
  );
}

export default ProductForm;
