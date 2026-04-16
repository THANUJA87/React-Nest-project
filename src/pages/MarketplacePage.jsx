import { useOutletContext } from "react-router-dom";
import MainContent from "../components/sections/MainContent";

export default function MarketplacePage() {
  const {
    isLoading,
    products,
    addToCart,
    setSelectedProduct,
  } = useOutletContext();

  return (
    <MainContent
      isLoading={isLoading}
      products={products}
      onAddToCart={addToCart}
      onSeeMore={(product) => setSelectedProduct(product)}
    />
  );
}
