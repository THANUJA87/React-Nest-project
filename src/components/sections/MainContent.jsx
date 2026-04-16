import CtaSection from "./CtaSection";
import FeaturesSection from "./FeaturesSection";
import HeroSection from "./HeroSection";
import HowItWorksSection from "./HowItWorksSection";
import SellOnLumaSection from "./SellOnLumaSection";

export default function MainContent({ isLoading, products, onAddToCart, onSeeMore }) {
  return (
    <main id="main-content">
      <HeroSection isLoading={isLoading} products={products} />
      <FeaturesSection
        isLoading={isLoading}
        products={products}
        onAddToCart={onAddToCart}
        onSeeMore={onSeeMore}
      />
      <SellOnLumaSection />
      <HowItWorksSection />
      <CtaSection />
    </main>
  );
}

MainContent.propTypes = {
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
  onAddToCart(props, propName, componentName) {
    if (typeof props[propName] !== "function") {
      return new Error(`${componentName}: 'onAddToCart' must be a function.`);
    }
    return null;
  },
  onSeeMore(props, propName, componentName) {
    if (typeof props[propName] !== "function") {
      return new Error(`${componentName}: 'onSeeMore' must be a function.`);
    }
    return null;
  },
};
