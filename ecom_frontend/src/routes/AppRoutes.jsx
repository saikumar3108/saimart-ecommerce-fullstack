import { Navigate, Routes, Route } from "react-router-dom";

import Home from "../pages/Home";
import Cart from "../pages/Cart";
import Checkout from "../pages/Checkout";
import Login from "../pages/Login";
import Register from "../pages/Register";
import MyOrders from "../pages/MyOrders";
import ProductDetails from "../pages/ProductDetails";
import CategoryPage from "../pages/CategoryPage";
import AdminProducts from "../pages/AdminProducts";
import ProtectedRoute from "./ProtectedRoute";
import { useAuth } from "../context/AuthContext";

function AppRoutes() {
  const { isAdmin } = useAuth();

  return (
    <Routes>
      <Route
        path="/"
        element={isAdmin ? <Navigate to="/admin/products" replace /> : <Home />}
      />
      <Route path="/category" element={<CategoryPage />} />
      <Route path="/product/:id" element={<ProductDetails />} />
      <Route
        path="/cart"
        element={
          <ProtectedRoute customerOnly>
            <Cart />
          </ProtectedRoute>
        }
      />
      <Route
        path="/checkout"
        element={
          <ProtectedRoute customerOnly>
            <Checkout />
          </ProtectedRoute>
        }
      />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      <Route
        path="/orders"
        element={
          <ProtectedRoute customerOnly>
            <MyOrders />
          </ProtectedRoute>
        }
      />
      <Route
        path="/admin/products"
        element={
            <ProtectedRoute adminOnly>
            <AdminProducts />
          </ProtectedRoute>
        }
      />
    </Routes>
  );
}

export default AppRoutes;
