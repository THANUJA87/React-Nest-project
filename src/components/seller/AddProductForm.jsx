import { useEffect, useState } from "react";

export default function AddProductForm({ stores, disabled = false, onAddProduct }) {
  const [productForm, setProductForm] = useState({
    storeId: stores[0]?.id || "",
    title: "",
    description: "",
    details: "",
    price: "",
    image: "",
  });

  useEffect(() => {
    setProductForm((prev) => {
      if (stores.some((s) => s.id === prev.storeId)) return prev;
      return { ...prev, storeId: stores[0]?.id || "" };
    });
  }, [stores]);

  function submitProduct(event) {
    event.preventDefault();
    if (disabled) return;
    const title = productForm.title.trim();
    const description = productForm.description.trim();
    const details = productForm.details.trim();
    const price = Number(productForm.price);
    if (!productForm.storeId || !title || !description || !details || Number.isNaN(price)) {
      return;
    }
    onAddProduct({
      ...productForm,
      title,
      description,
      details,
      price,
      image: productForm.image.trim(),
    });
    setProductForm((prev) => ({
      ...prev,
      title: "",
      description: "",
      details: "",
      price: "",
      image: "",
    }));
  }

  const noStores = stores.length === 0;

  return (
    <form
      className="store-form card reveal seller-form-card"
      style={{ "--delay": "170ms" }}
      onSubmit={submitProduct}
    >
      <h3 className="seller-form-title">Add a product</h3>
      <p className="seller-step-desc">
        Listings appear on the main marketplace for all shoppers once your store is active.
      </p>
      <select
        className="store-input"
        value={noStores ? "" : productForm.storeId}
        onChange={(e) => setProductForm((prev) => ({ ...prev, storeId: e.target.value }))}
        disabled={disabled || noStores}
        aria-disabled={disabled || noStores}
      >
        {noStores ? (
          <option value="">Create a store first</option>
        ) : (
          stores.map((store) => (
            <option key={store.id} value={store.id}>
              {store.name}
            </option>
          ))
        )}
      </select>
      <input
        className="store-input"
        value={productForm.title}
        onChange={(e) => setProductForm((prev) => ({ ...prev, title: e.target.value }))}
        placeholder="Product title"
        disabled={disabled || noStores}
      />
      <input
        className="store-input"
        value={productForm.description}
        onChange={(e) => setProductForm((prev) => ({ ...prev, description: e.target.value }))}
        placeholder="Short description"
        disabled={disabled || noStores}
      />
      <input
        className="store-input"
        value={productForm.details}
        onChange={(e) => setProductForm((prev) => ({ ...prev, details: e.target.value }))}
        placeholder="Full details"
        disabled={disabled || noStores}
      />
      <input
        className="store-input"
        type="number"
        min="1"
        step="0.01"
        value={productForm.price}
        onChange={(e) => setProductForm((prev) => ({ ...prev, price: e.target.value }))}
        placeholder="Price (USD)"
        disabled={disabled || noStores}
      />
      <input
        className="store-input"
        value={productForm.image}
        onChange={(e) => setProductForm((prev) => ({ ...prev, image: e.target.value }))}
        placeholder="Image URL (optional)"
        disabled={disabled || noStores}
      />
      <button type="submit" className="btn btn-primary" disabled={disabled || noStores}>
        Add product
      </button>
    </form>
  );
}

AddProductForm.propTypes = {
  stores(props, propName, componentName) {
    if (!Array.isArray(props[propName])) {
      return new Error(`${componentName}: stores must be an array.`);
    }
    return null;
  },
  disabled(props, propName) {
    const v = props[propName];
    if (v != null && typeof v !== "boolean") {
      return new Error("AddProductForm: disabled must be a boolean.");
    }
    return null;
  },
  onAddProduct(props, propName, componentName) {
    if (typeof props[propName] !== "function") {
      return new Error(`${componentName}: onAddProduct must be a function.`);
    }
    return null;
  },
};
