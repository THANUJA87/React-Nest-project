export default function FeatureSkeletonCard({ delay }) {
  return (
    <article
      className="card reveal"
      style={{ "--delay": `${delay}ms` }}
      aria-hidden="true"
    >
      <div className="skeleton skeleton-title" />
      <div className="skeleton skeleton-line" />
      <div className="skeleton skeleton-line short" />
    </article>
  );
}

FeatureSkeletonCard.propTypes = {
  delay(props, propName, componentName) {
    if (typeof props[propName] !== "number") {
      return new Error(`${componentName}: 'delay' must be a number.`);
    }
    return null;
  },
};
