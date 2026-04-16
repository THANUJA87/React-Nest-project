import { formatCurrency } from "../../utils/currency";

export default function FeatureCard({ feature, delay, onAddToCart, onSeeMore }) {
  return (
    <article className="card reveal lift-card product-card" style={{ "--delay": `${delay}ms` }}>
      <img className="product-image" src={feature.image} alt={feature.title} loading="lazy" />
      <h3 className="product-title">{feature.title}</h3>
      <p className="product-store">Sold by {feature.storeName || "Marketplace store"}</p>
      <p className="product-summary">{feature.description}</p>
      <div className="product-row">
        <strong>{formatCurrency(feature.price)}</strong>
        <div className="product-actions">
          <button type="button" className="btn btn-ghost" onClick={() => onSeeMore(feature)}>
            See more
          </button>
          <button type="button" className="btn btn-primary" onClick={() => onAddToCart(feature)}>
            Add to cart
          </button>
        </div>
      </div>
    </article>
  );
}

FeatureCard.propTypes = {
  feature(props, propName, componentName) {
    const value = props[propName];
    if (!value || typeof value !== "object") {
      return new Error(`${componentName}: 'feature' must be an object.`);
    }
    if (
      typeof value.id !== "string" ||
      typeof value.title !== "string" ||
      typeof value.description !== "string" ||
      typeof value.details !== "string" ||
      typeof value.image !== "string" ||
      typeof value.price !== "number"
    ) {
      return new Error(
        `${componentName}: 'feature' must include id, title, description, details, image, and price.`
      );
    }
    return null;
  },
  delay(props, propName, componentName) {
    if (typeof props[propName] !== "number") {
      return new Error(`${componentName}: 'delay' must be a number.`);
    }
    return null;
  },
  onAddToCart(props, propName, componentName) {
    if (typeof props[propName] !== "function") {
      return new Error(`${componentName}: 'onAddToCart' must be a function.`);
    }
    return null;
  },
  onSeeMore(props, propName, componentName) {
    if (typeof props[propName] !== "function") {
      return new Error(`${componentName}: 'onSeeMore' must be a function.`);
    }
    return null;
  },
};
