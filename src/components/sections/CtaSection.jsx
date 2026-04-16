import { Link } from "react-router-dom";

export default function CtaSection() {
  return (
    <section id="cta" className="section">
      <div className="container">
        <div className="cta-card reveal" style={{ "--delay": "120ms" }}>
          <div>
            <p className="eyebrow">Ready to grow?</p>
            <h2>Open your store and reach more customers today.</h2>
            <p>
              Join the marketplace, publish your products, and let shoppers discover
              your brand alongside trusted sellers.
            </p>
          </div>
          <Link to="/sell" className="btn btn-primary">
            Become a seller
          </Link>
        </div>
      </div>
    </section>
  );
}
