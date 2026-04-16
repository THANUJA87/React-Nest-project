import { formatCurrency } from "../../utils/currency";

export default function ProductModal({ product, isOpen, onClose, onAddToCart }) {
  if (!isOpen || !product) return null;

  return (
    <>
      <div className="product-modal-backdrop" onClick={onClose} />
      <div className="product-modal" role="dialog" aria-modal="true" aria-label={product.title}>
        <img className="product-modal-image" src={product.image} alt={product.title} />
        <div className="product-modal-body">
          <h3>{product.title}</h3>
          <p className="product-store">Sold by {product.storeName || "Marketplace store"}</p>
          <p>{product.details}</p>
          <div className="product-modal-row">
            <strong>{formatCurrency(product.price)}</strong>
            <div className="product-actions">
              <button type="button" className="btn btn-ghost" onClick={onClose}>
                Close
              </button>
              <button
                type="button"
                className="btn btn-primary"
                onClick={() => onAddToCart(product)}
              >
                Add to cart
              </button>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}

ProductModal.propTypes = {
  product(props, propName, componentName) {
    const value = props[propName];
    if (value == null) return null;
    if (
      typeof value !== "object" ||
      typeof value.id !== "string" ||
      typeof value.title !== "string" ||
      typeof value.details !== "string" ||
      typeof value.image !== "string" ||
      typeof value.price !== "number"
    ) {
      return new Error(`${componentName}: invalid 'product' object.`);
    }
    return null;
  },
  isOpen(props, propName, componentName) {
    if (typeof props[propName] !== "boolean") return new Error(`${componentName}: 'isOpen' must be a boolean.`);
    return null;
  },
  onClose(props, propName, componentName) {
    if (typeof props[propName] !== "function") return new Error(`${componentName}: 'onClose' must be a function.`);
    return null;
  },
  onAddToCart(props, propName, componentName) {
    if (typeof props[propName] !== "function") return new Error(`${componentName}: 'onAddToCart' must be a function.`);
    return null;
  },
};
