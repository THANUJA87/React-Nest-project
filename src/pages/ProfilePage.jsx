import { useEffect, useState } from "react";
import { Link, useOutletContext } from "react-router-dom";
import { loadProfile, saveProfile } from "../utils/profileStorage";

export default function ProfilePage() {
  const { user, setAuthOpen, handleLogout } = useOutletContext();
  const [isEditing, setIsEditing] = useState(false);
  const [saved, setSaved] = useState(false);
  const [form, setForm] = useState({
    fullName: "",
    phone: "",
    city: "",
    address: "",
  });

  useEffect(() => {
    if (!user?.email) {
      setForm({ fullName: "", phone: "", city: "", address: "" });
      return;
    }
    setForm(loadProfile(user.email));
    setIsEditing(false);
    setSaved(false);
  }, [user?.email]);

  function updateField(key, value) {
    setSaved(false);
    setForm((prev) => ({ ...prev, [key]: value }));
  }

  function onSave(event) {
    event.preventDefault();
    if (!user?.email) return;
    const ok = saveProfile(user.email, form);
    if (ok) {
      setSaved(true);
      setIsEditing(false);
    }
  }

  return (
    <main id="main-content" className="profile-page">
      <section className="section section-muted">
        <div className="container">
          <div className="profile-head">
            <Link to="/" className="seller-back-link">
              ← Back to marketplace
            </Link>
            <p className="eyebrow">Profile</p>
            <h1>Your account details</h1>
            <p className="seller-lead">
              Add your personal details so your seller profile and support communication stay up to
              date.
            </p>
          </div>

          {user ? (
            <form className="card profile-card reveal" onSubmit={onSave}>
              <div className="profile-card-head">
                <div>
                  <h3>{form.fullName || "My profile"}</h3>
                </div>
                <button
                  type="button"
                  className="btn btn-ghost"
                  onClick={() => setIsEditing((v) => !v)}
                >
                  {isEditing ? "Cancel" : "Edit profile"}
                </button>
              </div>

              <div className="profile-grid">
                <label className="profile-field">
                  <span>Email address</span>
                  <input className="store-input" value={user.email} disabled readOnly />
                </label>
                <label className="profile-field">
                  <span>Full name</span>
                  <input
                    className="store-input"
                    value={form.fullName}
                    onChange={(e) => updateField("fullName", e.target.value)}
                    disabled={!isEditing}
                    placeholder="Enter your full name"
                  />
                </label>
                <label className="profile-field">
                  <span>Phone number</span>
                  <input
                    className="store-input"
                    value={form.phone}
                    onChange={(e) => updateField("phone", e.target.value)}
                    disabled={!isEditing}
                    placeholder="Enter your phone number"
                  />
                </label>
                <label className="profile-field">
                  <span>City</span>
                  <input
                    className="store-input"
                    value={form.city}
                    onChange={(e) => updateField("city", e.target.value)}
                    disabled={!isEditing}
                    placeholder="Enter your city"
                  />
                </label>
                <label className="profile-field profile-field-full">
                  <span>Address</span>
                  <textarea
                    className="store-input profile-textarea"
                    value={form.address}
                    onChange={(e) => updateField("address", e.target.value)}
                    disabled={!isEditing}
                    placeholder="Enter your address"
                  />
                </label>
              </div>

              {isEditing ? (
                <div className="profile-actions">
                  <button type="submit" className="btn btn-primary">
                    Save details
                  </button>
                  <button type="button" className="btn btn-ghost" onClick={handleLogout}>
                    Log out
                  </button>
                </div>
              ) : (
                <div className="profile-actions">
                  <button type="button" className="btn btn-ghost" onClick={handleLogout}>
                    Log out
                  </button>
                </div>
              )}
              {saved ? <p className="profile-saved">Profile details saved.</p> : null}
            </form>
          ) : (
            <div className="seller-gate card reveal">
              <p>Please sign in to view and edit your profile details.</p>
              <button type="button" className="btn btn-primary" onClick={() => setAuthOpen(true)}>
                Sign in
              </button>
            </div>
          )}
        </div>
      </section>
    </main>
  );
}
