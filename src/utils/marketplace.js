export const PLACEHOLDER_IMG =
  "https://placehold.co/480x360/f4f1ec/7a6a5a?text=Luma+Market";

export function inferCategory(product) {
  const text = `${product.title || ""} ${product.description || ""}`.toLowerCase();
  if (/(kurta|shirt|dress|top|jeans|fashion|clothing|wear)/.test(text)) return "Fashion";
  if (/(bag|tote|wallet|purse|backpack)/.test(text)) return "Accessories";
  if (/(mug|tray|kitchen|cook|home|decor|furniture)/.test(text)) return "Home & Kitchen";
  if (/(phone|laptop|charger|device|headphone|tech)/.test(text)) return "Electronics";
  return "General";
}

export function sellerAccountHint(user) {
  if (!user) return "Sign in as a seller to register stores and add products.";
  if (user.role === "SELLER" || user.role === "ADMIN") return null;
  return "Use a seller account to manage stores and products.";
}

export function normalizeProduct(product, storesMap) {
  return {
    id: product.id,
    storeId: product.storeId,
    storeName: product.store?.name || storesMap.get(product.storeId) || "Marketplace store",
    title: product.title,
    description: product.description,
    details: product.details || product.description,
    price: Number(product.price),
    image: product.image || product.imageUrl || PLACEHOLDER_IMG,
    category: product.category || inferCategory(product),
  };
}
