import { Route, Routes } from "react-router-dom";
import AppLayout from "./layout/AppLayout";
import MarketplacePage from "./pages/MarketplacePage";
import ProfilePage from "./pages/ProfilePage";
import SellerOnboardingPage from "./pages/SellerOnboardingPage";
import ShopPage from "./pages/ShopPage";

export default function App() {
  return (
    <Routes>
      <Route element={<AppLayout />}>
        <Route index element={<MarketplacePage />} />
        <Route path="shop" element={<ShopPage />} />
        <Route path="profile" element={<ProfilePage />} />
        <Route path="sell" element={<SellerOnboardingPage />} />
      </Route>
    </Routes>
  );
}
