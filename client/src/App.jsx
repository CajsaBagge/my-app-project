import { Route, Routes } from "react-router-dom";
import "./App.css";

// Layouts
import DefaultLayout from "./layouts/DefaultLayout";
import AdminLayout from "./layouts/AdminLayout";

// Pages
import Home from "./routes/Home";
import ProductDetails from "./routes/ProductDetails";
import BasketPage from "./routes/BasketPage";
import CategoryPage from "./routes/CategoryPage";
import CheckoutPage from "./routes/CheckoutPage";
import FavoritePage from "./routes/FavoritePage";
import LoginPage from "./routes/LoginPage";
import NewsPage from "./routes/NewsPage";
import OrderPage from "./routes/OrderPage";
import RegisterPage from "./routes/RegisterPage";
import SearchPage from "./routes/SearchPage";

// Admin pages
import AdminCategories from "./routes/admin/AdminCategories";
import AdminNewCategori from "./routes/admin/AdminNewCategori";
import AdminProducts from "./routes/admin/AdminProducts";
import AdminAddProducts from "./routes/admin/AdminAddProducts";
import AdminLoginPage from "./routes/admin/AdminLoginPage";

// Context
import { AuthProvider } from "./context/AuthContext";
import { ProductProvider } from "./context/ProductContext";
import { CartProvider } from "./context/CartContext";
import { CategoryProvider } from "./context/CategoryContext";
import { FavoritesProvider } from "./context/FavoritesContext";
import { AdminProvider } from "./context/Admin/AdminAuthContext";

// Components
import ProtectedRoute from "./components/ProtectedRoute";
import ProtectedAdminRoute from "./components/Admin/ProtectedAdminRoute";
import ScrollToTop from "./components/ScrollToTop";

function App() {
  return (
    <AuthProvider>
      <FavoritesProvider>
        <CategoryProvider>
          <ProductProvider>
            <CartProvider>
              <AdminProvider>
                <ScrollToTop /> 
                <Routes>
                  {/* --- Publika sidor --- */}
                  <Route element={<DefaultLayout />}>
                    <Route path="/" element={<Home />} />
                    <Route path="/products/:slug" element={<ProductDetails />} />
                    <Route path="/categories/:categorySlug" element={<CategoryPage />} />
                    <Route path="/search" element={<SearchPage />} />
                    <Route path="/news" element={<NewsPage />} />
                    <Route path="/login" element={<LoginPage />} />
                    <Route path="/register" element={<RegisterPage />} />
                    <Route path="/basket" element={<BasketPage />} />
                    <Route path="/checkout" element={<CheckoutPage />} />
                  </Route>

                  {/* --- Skyddade vanliga sidor --- */}
                  <Route element={<ProtectedRoute />}>
                    <Route element={<DefaultLayout />}>
                      <Route path="/favorites" element={<FavoritePage />} />
                      <Route path="/order/confirmation" element={<OrderPage />} />
                    </Route>
                  </Route>

                  {/* --- Admin login (publik) --- */}
                  <Route path="/admin/login" element={<AdminLoginPage />} />

                  {/* --- Skyddade admin-sidor --- */}
                  <Route element={<ProtectedAdminRoute />}>
                    <Route element={<AdminLayout />}>
                      <Route path="/admin/categories" element={<AdminCategories />} />
                      <Route path="/admin/categories/new" element={<AdminNewCategori />} />
                      <Route path="/admin/products" element={<AdminProducts />} />
                      <Route path="/admin/products/new" element={<AdminAddProducts />} />
                    </Route>
                  </Route>
                </Routes>
              </AdminProvider>
            </CartProvider>
          </ProductProvider>
        </CategoryProvider>
      </FavoritesProvider>
    </AuthProvider>
  );
}

export default App;
