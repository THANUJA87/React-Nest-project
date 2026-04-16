import FeatureCard from "../cards/FeatureCard";
import FeatureSkeletonCard from "../cards/FeatureSkeletonCard";

export default function FeaturesSection({ isLoading, products, onAddToCart, onSeeMore }) {
  return (
    <section id="features" className="section">
      <div className="container">
        <div className="section-head reveal" style={{ "--delay": "80ms" }}>
          <p className="eyebrow">Products</p>
          <h2>Shop trusted products from verified sellers.</h2>
        </div>
        <div className="cards-grid">
          {isLoading
            ? [0, 1, 2].map((item) => (
                <FeatureSkeletonCard key={item} delay={130 + item * 80} />
              ))
            : products.length === 0
              ? (
                  <p className="features-empty">
                    No products listed yet. New seller listings will appear here automatically.
                  </p>
                )
              : products.map((feature, idx) => (
                  <FeatureCard
                    key={feature.id}
                    feature={feature}
                    delay={130 + idx * 80}
                    onAddToCart={onAddToCart}
                    onSeeMore={onSeeMore}
                  />
                ))}
        </div>
      </div>
    </section>
  );
}

FeaturesSection.propTypes = {
  isLoading(props, propName, componentName) {
    if (typeof props[propName] !== "boolean") {
      return new Error(`${componentName}: 'isLoading' must be a boolean.`);
    }
    return null;
  },
  products(props, propName, componentName) {
    if (!Array.isArray(props[propName])) {
      return new Error(`${componentName}: 'products' must be an array.`);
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
