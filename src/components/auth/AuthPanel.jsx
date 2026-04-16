import { useState } from "react";
import { clearSession, login, register } from "../../services/api";

export default function AuthPanel({ isOpen, onClose, onSuccess }) {
  const [mode, setMode] = useState("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [role, setRole] = useState("SELLER");
  const [error, setError] = useState("");
  const [pending, setPending] = useState(false);

  if (!isOpen) return null;

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");
    const trimmedEmail = email.trim();
    if (!trimmedEmail || password.length < 8) {
      setError("Use a valid email and password (min 8 characters).");
      return;
    }
    setPending(true);
    clearSession();
    try {
      if (mode === "register") {
        await register({ email: trimmedEmail, password, role });
      } else {
        await login({ email: trimmedEmail, password });
      }
      onSuccess?.();
      onClose();
      setEmail("");
      setPassword("");
    } catch (e) {
      const msg = e instanceof Error ? e.message : "Request failed.";
      setError(msg);
    } finally {
      setPending(false);
    }
  }

  return (
    <>
      <div className="product-modal-backdrop" onClick={onClose} />
      <div className="product-modal auth-modal" role="dialog" aria-modal="true" aria-label="Account">
        <div className="product-modal-body auth-modal-body">
          <h3>{mode === "login" ? "Sign in" : "Create account"}</h3>
          <p className="auth-modal-hint">
            Sellers need a seller account to register stores and add products.
          </p>
          <form className="auth-form" onSubmit={handleSubmit}>
            <label className="auth-label">
              Email
              <input
                className="store-input"
                type="email"
                autoComplete="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
            </label>
            <label className="auth-label">
              Password
              <input
                className="store-input"
                type="password"
                autoComplete={mode === "login" ? "current-password" : "new-password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
              />
            </label>
            {mode === "register" ? (
              <label className="auth-label">
                Role
                <select className="store-input" value={role} onChange={(e) => setRole(e.target.value)}>
                  <option value="SELLER">Seller (manage stores)</option>
                  <option value="BUYER">Buyer</option>
                </select>
              </label>
            ) : null}
            {error ? <p className="auth-error">{error}</p> : null}
            <div className="product-modal-row auth-actions">
              <button type="button" className="btn btn-ghost" onClick={onClose}>
                Cancel
              </button>
              <button type="submit" className="btn btn-primary" disabled={pending}>
                {pending ? "Please wait…" : mode === "login" ? "Sign in" : "Register"}
              </button>
            </div>
          </form>
          <button
            type="button"
            className="btn btn-ghost auth-switch"
            onClick={() => {
              setMode((m) => (m === "login" ? "register" : "login"));
              setError("");
            }}
          >
            {mode === "login" ? "Need an account? Register" : "Already have an account? Sign in"}
          </button>
        </div>
      </div>
    </>
  );
}

AuthPanel.propTypes = {
  isOpen(props, propName) {
    if (typeof props[propName] !== "boolean") {
      return new Error("AuthPanel: isOpen must be a boolean.");
    }
    return null;
  },
  onClose(props, propName) {
    if (typeof props[propName] !== "function") {
      return new Error("AuthPanel: onClose must be a function.");
    }
    return null;
  },
  onSuccess(props, propName) {
    const v = props[propName];
    if (v != null && typeof v !== "function") {
      return new Error("AuthPanel: onSuccess must be a function.");
    }
    return null;
  },
};
