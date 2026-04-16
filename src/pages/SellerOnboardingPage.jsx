import { Link, useOutletContext } from "react-router-dom";
import AddProductForm from "../components/seller/AddProductForm";
import RegisterStoreForm from "../components/seller/RegisterStoreForm";

export default function SellerOnboardingPage() {
  const { user, sellerHint, myStores, addStore, addProduct, setAuthOpen } = useOutletContext();

  const canSell = user && (user.role === "SELLER" || user.role === "ADMIN");

  return (
    <main id="main-content" className="seller-onboarding">
      <section className="section section-muted">
        <div className="container">
          <div className="seller-onboarding-head">
            <Link to="/" className="seller-back-link">
              ← Back to marketplace
            </Link>
            <p className="eyebrow">Seller onboarding</p>
            <h1>Set up your store</h1>
            <p className="seller-lead">
              Register your storefront, then add products. Everything you publish joins the shared
              marketplace catalog.
            </p>
          </div>

          <ol className="seller-steps" aria-label="Onboarding steps">
            <li className={myStores.length > 0 ? "seller-step seller-step-done" : "seller-step seller-step-active"}>
              <span className="seller-step-num">1</span>
              <span>Register store</span>
            </li>
            <li
              className={
                myStores.length > 0 ? "seller-step seller-step-active" : "seller-step"
              }
            >
              <span className="seller-step-num">2</span>
              <span>Add products</span>
            </li>
          </ol>

          {user ? null : (
            <div className="seller-gate card reveal">
              <p>Sign in with a seller account to register a store and list products.</p>
              <button type="button" className="btn btn-primary" onClick={() => setAuthOpen(true)}>
                Sign in
              </button>
            </div>
          )}

          {user && sellerHint ? (
            <div className="seller-gate card reveal">
              <p>{sellerHint}</p>
              <button type="button" className="btn btn-ghost" onClick={() => setAuthOpen(true)}>
                Switch account
              </button>
            </div>
          ) : null}

          {user && canSell ? (
            <div className="seller-onboarding-grid">
              <RegisterStoreForm onAddStore={addStore} />
              <div>
                {myStores.length > 0 ? (
                  <p className="store-tags seller-store-tags" aria-live="polite">
                    Your stores:{" "}
                    {myStores.map((store) => (
                      <span key={store.id} className="store-tag">
                        {store.name}
                      </span>
                    ))}
                  </p>
                ) : (
                  <p className="seller-hint-muted">Complete step 1 to enable product listings.</p>
                )}
                <AddProductForm stores={myStores} onAddProduct={addProduct} />
              </div>
            </div>
          ) : null}
        </div>
      </section>
    </main>
  );
}
