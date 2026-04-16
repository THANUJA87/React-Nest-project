import { useMemo, useState } from "react";
import { Link, useOutletContext } from "react-router-dom";
import FeatureCard from "../components/cards/FeatureCard";
import FeatureSkeletonCard from "../components/cards/FeatureSkeletonCard";

export default function ShopPage() {
  const { products, isLoading, addToCart, setSelectedProduct } = useOutletContext();
  const [category, setCategory] = useState("All");
  const [minPrice, setMinPrice] = useState("");
  const [maxPrice, setMaxPrice] = useState("");

  const categories = useMemo(
    () =>
      [
        "All",
        ...Array.from(new Set(products.map((item) => item.category))).sort((a, b) =>
          a.localeCompare(b)
        ),
      ],
    [products]
  );

  const filtered = useMemo(() => {
    const min = minPrice === "" ? 0 : Number(minPrice);
    const max = maxPrice === "" ? Number.POSITIVE_INFINITY : Number(maxPrice);
    return products.filter((item) => {
      const categoryMatch = category === "All" || item.category === category;
      const priceMatch = item.price >= min && item.price <= max;
      return categoryMatch && priceMatch;
    });
  }, [products, category, minPrice, maxPrice]);

  let shopContent = null;
  if (isLoading) {
    shopContent = [0, 1, 2].map((item) => <FeatureSkeletonCard key={item} delay={130 + item * 80} />);
  } else if (filtered.length === 0) {
    shopContent = <p className="features-empty">No products match the selected filters.</p>;
  } else {
    shopContent = filtered.map((item, index) => (
      <FeatureCard
        key={item.id}
        feature={item}
        delay={120 + index * 50}
        onAddToCart={addToCart}
        onSeeMore={(product) => setSelectedProduct(product)}
      />
    ));
  }

  return (
    <main id="main-content" className="section section-muted">
      <div className="container">
        <div className="profile-head">
          <Link to="/" className="seller-back-link">
            ← Back to marketplace
          </Link>
          <p className="eyebrow">Shop</p>
          <h1>Browse all products</h1>
          <p className="seller-lead">Filter products by category and price to find what you need.</p>
        </div>

        <div className="shop-filters card">
          <label className="profile-field">
            <span>Category</span>
            <select
              className="store-input"
              value={category}
              onChange={(event) => setCategory(event.target.value)}
            >
              {categories.map((item) => (
                <option key={item} value={item}>
                  {item}
                </option>
              ))}
            </select>
          </label>
          <label className="profile-field">
            <span>Min price</span>
            <input
              className="store-input"
              type="number"
              min="0"
              value={minPrice}
              onChange={(event) => setMinPrice(event.target.value)}
              placeholder="0"
            />
          </label>
          <label className="profile-field">
            <span>Max price</span>
            <input
              className="store-input"
              type="number"
              min="0"
              value={maxPrice}
              onChange={(event) => setMaxPrice(event.target.value)}
              placeholder="5000"
            />
          </label>
        </div>

        <div className="cards-grid">{shopContent}</div>
      </div>
    </main>
  );
}
