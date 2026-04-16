import { formatCurrency } from "../../utils/currency";

function cartItems(cart, products) {
  return Object.entries(cart)
    .filter(([, qty]) => qty > 0)
    .map(([id, qty]) => {
      const product = products.find((p) => p.id === id);
      if (!product) return null;
      return { ...product, qty };
    })
    .filter(Boolean);
}

export default function CartPanel({ cart, products, isOpen, onClose, onInc, onDec }) {
  const items = cartItems(cart, products);
  const subtotal = items.reduce((sum, item) => sum + item.price * item.qty, 0);
  const deliveryFee = items.length > 0 ? 49 : 0;
  const total = subtotal + deliveryFee;

  return (
    <>
      <button
        type="button"
        className="cart-backdrop"
        hidden={!isOpen}
        aria-label="Close cart panel"
        onClick={onClose}
      />
      <aside className="cart-panel" hidden={!isOpen}>
        <div className="cart-panel-head">
          <h3>Your cart</h3>
          <button type="button" className="btn btn-ghost" onClick={onClose}>
            Close
          </button>
        </div>
        <div className="cart-lines">
          {items.length === 0 ? (
            <p>Your cart is empty.</p>
          ) : (
            items.map((item) => (
              <div key={item.id} className="cart-line">
                <img className="cart-item-image" src={item.image} alt={item.title} />
                <div className="cart-line-details">
                  <strong className="cart-item-title">{item.title}</strong>
                  <p className="cart-item-meta">Sold by {item.storeName || "Marketplace store"}</p>
                  <p className="cart-item-meta">
                    {formatCurrency(item.price)} x {item.qty}
                  </p>
                </div>
                <div className="cart-actions">
                  <button type="button" className="btn btn-ghost" onClick={() => onDec(item.id)}>
                    -
                  </button>
                  <span>{item.qty}</span>
                  <button type="button" className="btn btn-ghost" onClick={() => onInc(item.id)}>
                    +
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
        <div className="cart-footer">
          <div className="cart-price-row">
            <p>Subtotal</p>
            <strong>{formatCurrency(subtotal)}</strong>
          </div>
          <div className="cart-price-row">
            <p>Delivery fee</p>
            <strong>{formatCurrency(deliveryFee)}</strong>
          </div>
          <div className="cart-price-row cart-price-total">
            <p>Total</p>
            <strong>{formatCurrency(total)}</strong>
          </div>
          <button type="button" className="btn btn-primary cart-pay-btn" disabled={items.length === 0}>
            Proceed to payment
          </button>
        </div>
      </aside>
    </>
  );
}

CartPanel.propTypes = {
  cart(props, propName, componentName) {
    const value = props[propName];
    if (!value || typeof value !== "object" || Array.isArray(value)) {
      return new Error(`${componentName}: 'cart' must be an object map.`);
    }
    return null;
  },
  products(props, propName, componentName) {
    if (!Array.isArray(props[propName])) {
      return new Error(`${componentName}: 'products' must be an array.`);
    }
    return null;
  },
  isOpen(props, propName, componentName) {
    if (typeof props[propName] !== "boolean") {
      return new Error(`${componentName}: 'isOpen' must be a boolean.`);
    }
    return null;
  },
  onClose(props, propName, componentName) {
    if (typeof props[propName] !== "function") return new Error(`${componentName}: 'onClose' must be a function.`);
    return null;
  },
  onInc(props, propName, componentName) {
    if (typeof props[propName] !== "function") return new Error(`${componentName}: 'onInc' must be a function.`);
    return null;
  },
  onDec(props, propName, componentName) {
    if (typeof props[propName] !== "function") return new Error(`${componentName}: 'onDec' must be a function.`);
    return null;
  },
};
