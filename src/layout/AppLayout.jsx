import { Outlet } from "react-router-dom";
import AuthPanel from "../components/auth/AuthPanel";
import CartPanel from "../components/cart/CartPanel";
import Toast from "../components/feedback/Toast";
import Header from "../components/layout/Header";
import ProductModal from "../components/products/ProductModal";
import { useMarketplaceSession } from "../hooks/useMarketplaceSession";

export default function AppLayout() {
  const session = useMarketplaceSession();

  return (
    <div className="page-shell luma-motion">
      <a href="#main-content" className="skip-link">
        Skip to main content
      </a>
      <Header
        cartCount={session.cartCount}
        userEmail={session.user?.email}
        onToggleCart={() => session.setCartOpen((v) => !v)}
        onOpenAuth={() => session.setAuthOpen(true)}
      />
      <Outlet context={session} />
      <CartPanel
        cart={session.cart}
        products={session.products}
        isOpen={session.cartOpen}
        onClose={() => session.setCartOpen(false)}
        onInc={session.incItem}
        onDec={session.decItem}
      />
      <ProductModal
        product={session.selectedProduct}
        isOpen={Boolean(session.selectedProduct)}
        onClose={() => session.setSelectedProduct(null)}
        onAddToCart={session.addToCart}
      />
      <AuthPanel
        isOpen={session.authOpen}
        onClose={() => session.setAuthOpen(false)}
        onSuccess={session.bumpAfterAuth}
      />
      <Toast visible={session.toastVisible} message={session.toastMessage} />
    </div>
  );
}
