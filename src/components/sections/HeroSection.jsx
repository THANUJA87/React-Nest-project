import { Link } from "react-router-dom";

function formatCount(value) {
  return new Intl.NumberFormat("en-IN").format(value);
}

export default function HeroSection({ isLoading, products }) {
  const activeSellers = new Set(products.map((product) => product.storeId)).size;
  const liveListings = products.length;
  const shopNowLink = "/shop";

  return (
    <section id="hero" className="section hero-section">
      <div className="container hero-grid">
        <div className="reveal" style={{ "--delay": "120ms" }}>
          <p className="eyebrow">Multi-seller marketplace</p>
          <h1 className="hero-title">Shop quality products from independent sellers.</h1>
          <p className="hero-copy">
            Discover curated products, compare offers, and checkout in minutes.
            Sellers can register stores and publish listings from a dedicated onboarding flow.
          </p>
          <div className="hero-actions">
            <Link to={shopNowLink} className="btn btn-primary pulse-on-hover">
              Shop now
            </Link>
            <Link to="/sell" className="btn btn-ghost pulse-on-hover">
              Start selling
            </Link>
          </div>
        </div>
        <aside
          className="hero-card reveal"
          style={{ "--delay": "220ms" }}
          aria-label="Platform highlights"
        >
          <p className="eyebrow">Marketplace snapshot</p>
          <h2>Built for buyers and sellers</h2>
          <div className="hero-kpis">
            <div className="hero-kpi">
              <span className="hero-kpi-label">Active sellers</span>
              <strong>{isLoading ? "..." : formatCount(activeSellers)}</strong>
            </div>
            <div className="hero-kpi">
              <span className="hero-kpi-label">Live listings</span>
              <strong>{isLoading ? "..." : formatCount(liveListings)}</strong>
            </div>
          </div>
          <div className="hero-track" aria-hidden="true">
            <span className="hero-track-fill" />
          </div>
          <ul className="hero-highlights">
            <li>Consistent product cards and clean catalog browsing</li>
            <li>Seller onboarding with store setup and product listing</li>
            <li>Marketplace feed that combines products from all sellers</li>
          </ul>
        </aside>
      </div>
    </section>
  );
}

HeroSection.propTypes = {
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
};
