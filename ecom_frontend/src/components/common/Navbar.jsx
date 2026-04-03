import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useCart } from "../../context/CartContext";
import { useAuth } from "../../context/AuthContext";

function Navbar() {
  const location = useLocation();
  const navigate = useNavigate();
  const { cartItems } = useCart();
  const { user, isLoggedIn, isAdmin, logout } = useAuth();
  const [searchTerm, setSearchTerm] = useState("");
  const cartCount = cartItems.reduce((total, item) => total + item.quantity, 0);
  const isAdminRoute = location.pathname.startsWith("/admin");

  const handleSearch = (event) => {
    event.preventDefault();
    const trimmedSearch = searchTerm.trim();

    if (!trimmedSearch) {
      navigate("/category");
      return;
    }

    navigate(`/category?search=${encodeURIComponent(trimmedSearch)}`);
  };

  if (isAdmin && isAdminRoute) {
    const isOrdersView = new URLSearchParams(location.search).get("view") === "orders";

    return (
      <div className="border-b border-slate-200 bg-white px-6 py-4">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 md:flex-row md:items-center md:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.25em] text-amber-600">
              SaiMart Admin
            </p>
            <h1 className="mt-1 text-2xl font-bold text-slate-900">Admin Panel</h1>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <span className="text-sm text-slate-500">Hello, {user?.name}</span>
            <button
              onClick={() => navigate("/admin/products")}
              className={`rounded-full px-5 py-2 text-sm font-semibold ${
                !isOrdersView
                  ? "bg-slate-900 text-white"
                  : "border border-slate-300 text-slate-700"
              }`}
            >
              Products
            </button>
            <button
              onClick={() => navigate("/admin/products?view=orders")}
              className={`rounded-full px-5 py-2 text-sm font-semibold ${
                isOrdersView
                  ? "bg-slate-900 text-white"
                  : "border border-slate-300 text-slate-700"
              }`}
            >
              Recent Orders
            </button>
            <button
              onClick={logout}
              className="rounded-full border border-slate-300 px-5 py-2 text-sm font-semibold text-slate-700"
            >
              Logout
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-gray-900 text-white p-4 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
      <h1
        className="text-xl font-bold cursor-pointer"
        onClick={() => navigate(isAdmin ? "/admin/products" : "/")}
      >
        SaiMart
      </h1>

      <form onSubmit={handleSearch} className="flex w-full max-w-xl items-center gap-3">
        <input
          type="search"
          value={searchTerm}
          onChange={(event) => setSearchTerm(event.target.value)}
          placeholder="Search products, brands, categories..."
          className="w-full rounded-full border border-white/10 bg-white px-4 py-2 text-slate-900 outline-none"
        />
        <button
          type="submit"
          className="rounded-full bg-amber-500 px-5 py-2 font-semibold text-slate-950"
        >
          Search
        </button>
      </form>

      <div className="flex flex-wrap items-center gap-4 md:gap-6">
        {isLoggedIn ? (
          <span className="text-sm text-gray-300">
            Hello, {user?.name}
          </span>
        ) : null}
        {!isAdmin ? (
          <button onClick={() => navigate("/cart")}>
            Cart ({cartCount})
          </button>
        ) : null}
        {isLoggedIn ? (
          <button onClick={logout}>Logout</button>
        ) : (
          <button onClick={() => navigate("/login")}>Login</button>
        )}
        {!isLoggedIn ? (
          <button onClick={() => navigate("/register")}>Register</button>
        ) : null}
        {!isAdmin ? (
          <button onClick={() => navigate("/orders")}>My Orders</button>
        ) : null}
        {isAdmin ? (
          <button onClick={() => navigate("/admin/products")}>Admin</button>
        ) : null}
      </div>
    </div>
  );
}

export default Navbar;
