import { useState } from "react";

export default function RegisterStoreForm({ disabled = false, onAddStore }) {
  const [storeName, setStoreName] = useState("");

  function submitStore(event) {
    event.preventDefault();
    if (disabled) return;
    const name = storeName.trim();
    if (!name) return;
    onAddStore(name);
    setStoreName("");
  }

  return (
    <form
      className="store-form card reveal seller-form-card"
      style={{ "--delay": "120ms" }}
      onSubmit={submitStore}
    >
      <h3 className="seller-form-title">Register your store</h3>
      <p className="seller-step-desc">
        Choose a display name. You can add products after your store is created.
      </p>
      <input
        className="store-input"
        value={storeName}
        onChange={(e) => setStoreName(e.target.value)}
        placeholder="Store name"
        disabled={disabled}
        aria-disabled={disabled}
      />
      <button type="submit" className="btn btn-primary" disabled={disabled}>
        Register store
      </button>
    </form>
  );
}

RegisterStoreForm.propTypes = {
  disabled(props, propName) {
    const v = props[propName];
    if (v != null && typeof v !== "boolean") {
      return new Error("RegisterStoreForm: disabled must be a boolean.");
    }
    return null;
  },
  onAddStore(props, propName, componentName) {
    if (typeof props[propName] !== "function") {
      return new Error(`${componentName}: onAddStore must be a function.`);
    }
    return null;
  },
};
