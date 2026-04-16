import { useState } from "react";
import { Link } from "react-router-dom";
import { NAV_LINKS } from "../../constants/content";

export default function Header({ cartCount, userEmail, onToggleCart, onOpenAuth }) {
  const isLoggedIn = Boolean(userEmail);
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="site-header">
      <div className="container nav-row">
        <Link to="/" className="brand reveal" style={{ "--delay": "40ms" }}>
          Luma Marketplace
        </Link>
        <button
          type="button"
          className="btn btn-ghost menu-toggle"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-label="Toggle menu"
          aria-expanded={menuOpen}
        >
          {menuOpen ? "Close" : "Menu"}
        </button>
        <nav
          className={`nav-links reveal ${menuOpen ? "nav-links-open" : ""}`}
          aria-label="Primary"
          style={{ "--delay": "90ms" }}
        >
          {NAV_LINKS.map((link) => {
            const to = link.hash ? { pathname: link.to, hash: `#${link.hash}` } : link.to;
            return (
              <Link key={`${link.to}-${link.label}`} to={to} onClick={() => setMenuOpen(false)}>
                {link.label}
              </Link>
            );
          })}
        </nav>
        <div className="nav-actions reveal" style={{ "--delay": "120ms" }}>
          <button
            type="button"
            className="btn btn-ghost reveal cart-toggle"
            style={{ "--delay": "140ms" }}
            onClick={onToggleCart}
          >
            Cart <span className="cart-badge">{cartCount}</span>
          </button>

          {isLoggedIn ? (
            <Link to="/profile" className="btn btn-ghost profile-icon-btn" aria-label="Profile">
              <span className="profile-icon" aria-hidden="true">
                👤
              </span>
            </Link>
          ) : (
            <button type="button" className="btn btn-ghost" onClick={onOpenAuth}>
              Sign in
            </button>
          )}
        </div>
      </div>
    </header>
  );
}

Header.propTypes = {
  cartCount(props, propName, componentName) {
    if (typeof props[propName] !== "number") {
      return new Error(`${componentName}: 'cartCount' must be a number.`);
    }
    return null;
  },
  userEmail(props, propName) {
    const v = props[propName];
    if (v != null && typeof v !== "string") {
      return new Error("Header: userEmail must be a string.");
    }
    return null;
  },
  onToggleCart(props, propName, componentName) {
    if (typeof props[propName] !== "function") {
      return new Error(`${componentName}: 'onToggleCart' must be a function.`);
    }
    return null;
  },
  onOpenAuth(props, propName) {
    if (typeof props[propName] !== "function") {
      return new Error("Header: onOpenAuth must be a function.");
    }
    return null;
  },
};
