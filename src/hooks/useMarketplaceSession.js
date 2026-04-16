import { useCallback, useEffect, useMemo, useState } from "react";
import {
  createProduct,
  createStore,
  getAccessToken,
  getMe,
  logout,
} from "../services/api";
import { loadCatalogFromApi } from "../services/loadCatalog";
import { sellerAccountHint } from "../utils/marketplace";

export function useMarketplaceSession() {
  const [boot, setBoot] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const [user, setUser] = useState(null);
  const [authOpen, setAuthOpen] = useState(false);
  const [cartOpen, setCartOpen] = useState(false);
  const [cart, setCart] = useState({});
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [toastMessage, setToastMessage] = useState("");
  const [toastVisible, setToastVisible] = useState(false);
  const [myStores, setMyStores] = useState([]);
  const [products, setProducts] = useState([]);

  const refreshUser = useCallback(async () => {
    if (!getAccessToken()) {
      setUser(null);
      return;
    }
    try {
      setUser(await getMe());
    } catch {
      setUser(null);
    }
  }, []);

  const refreshCatalog = useCallback(async () => {
    const { products: nextProducts, myStores: nextStores } = await loadCatalogFromApi();
    setProducts(nextProducts);
    setMyStores(nextStores);
  }, []);

  useEffect(() => {
    let alive = true;
    (async () => {
      setIsLoading(true);
      try {
        await refreshUser();
        if (!alive) return;
        await refreshCatalog();
      } catch {
        if (!alive) return;
        setToastMessage("Could not load marketplace. Is the API running?");
        setToastVisible(true);
        setProducts([]);
        setMyStores([]);
      } finally {
        if (alive) setIsLoading(false);
      }
    })();
    return () => {
      alive = false;
    };
  }, [boot, refreshUser, refreshCatalog]);

  useEffect(() => {
    if (!toastVisible) return undefined;
    const timer = setTimeout(() => setToastVisible(false), 2200);
    return () => clearTimeout(timer);
  }, [toastVisible]);

  function bumpAfterAuth() {
    setBoot((b) => b + 1);
  }

  async function handleLogout() {
    await logout();
    setUser(null);
    bumpAfterAuth();
  }

  const cartCount = useMemo(
    () => Object.values(cart).reduce((sum, qty) => sum + qty, 0),
    [cart]
  );

  function addToCart(productOrId) {
    if (!user) {
      setAuthOpen(true);
      setToastMessage("Please sign in to add items to cart.");
      setToastVisible(true);
      return;
    }
    const id = typeof productOrId === "string" ? productOrId : productOrId?.id;
    const title =
      typeof productOrId === "object" && productOrId?.title
        ? productOrId.title
        : "Product";
    if (!id) return;
    setCart((prev) => ({ ...prev, [id]: (prev[id] || 0) + 1 }));
    setToastMessage(`${title} added to cart`);
    setToastVisible(true);
  }

  async function addStore(name) {
    try {
      await createStore({ name });
      await refreshCatalog();
      setToastMessage(`${name} registered`);
      setToastVisible(true);
    } catch {
      setToastMessage("Could not create store. Sign in as a seller.");
      setToastVisible(true);
    }
  }

  async function addProduct(productInput) {
    const store = myStores.find((s) => s.id === productInput.storeId);
    if (!store) return;
    try {
      await createProduct({
        storeId: store.id,
        title: productInput.title,
        description: productInput.details || productInput.description,
        price: Number(productInput.price),
        stock: 100,
        imageUrl: productInput.image || undefined,
      });
      await refreshCatalog();
      setToastMessage(`${productInput.title} added`);
      setToastVisible(true);
    } catch {
      setToastMessage("Could not add product. Check seller login and store.");
      setToastVisible(true);
    }
  }

  function incItem(id) {
    setCart((prev) => ({ ...prev, [id]: (prev[id] || 0) + 1 }));
  }

  function decItem(id) {
    setCart((prev) => {
      const qty = (prev[id] || 0) - 1;
      if (qty <= 0) {
        const next = { ...prev };
        delete next[id];
        return next;
      }
      return { ...prev, [id]: qty };
    });
  }

  const sellerHint = sellerAccountHint(user);

  return {
    isLoading,
    user,
    sellerHint,
    myStores,
    products,
    cart,
    cartCount,
    selectedProduct,
    setSelectedProduct,
    authOpen,
    setAuthOpen,
    cartOpen,
    setCartOpen,
    toastMessage,
    toastVisible,
    bumpAfterAuth,
    handleLogout,
    addToCart,
    addStore,
    addProduct,
    incItem,
    decItem,
    refreshCatalog,
  };
}
