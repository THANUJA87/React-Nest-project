import { Link } from "react-router-dom";

export default function SellOnLumaSection() {
  return (
    <section id="sell-on-luma" className="section section-muted">
      <div className="container">
        <div className="section-head reveal" style={{ "--delay": "80ms" }}>
          <p className="eyebrow">For sellers</p>
          <h2>Start selling on the shared marketplace.</h2>
          <p className="sell-teaser-copy">
            Register your store and list products from a dedicated onboarding page.
            Your listings are then shown with products from other sellers on the main marketplace.
          </p>
        </div>
        <div className="sell-teaser-actions reveal" style={{ "--delay": "120ms" }}>
          <Link to="/sell" className="btn btn-primary">
            Open seller onboarding
          </Link>
        </div>
      </div>
    </section>
  );
}
