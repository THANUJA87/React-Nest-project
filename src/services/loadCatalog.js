import { normalizeProduct } from "../utils/marketplace";
import { fetchMyStores, fetchProducts, fetchStores, getAccessToken } from "./api";

export async function loadCatalogFromApi() {
  const [productsRes, approvedRes] = await Promise.all([
    fetchProducts({ page: 1, limit: 24 }),
    fetchStores(),
  ]);
  let mineRes = [];
  if (getAccessToken()) {
    try {
      mineRes = await fetchMyStores();
    } catch {
      mineRes = [];
    }
  }
  const approved = Array.isArray(approvedRes) ? approvedRes : [];
  const mine = Array.isArray(mineRes) ? mineRes : [];
  const storesMap = new Map();
  for (const s of [...approved, ...mine]) {
    storesMap.set(s.id, s.name);
  }
  const items = Array.isArray(productsRes?.items)
    ? productsRes.items.map((p) => normalizeProduct(p, storesMap))
    : [];
  return {
    products: items,
    myStores: mine.map((s) => ({ id: s.id, name: s.name })),
  };
}
