import { useEffect, useMemo, useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import API from "../services/api";

const initialForm = {
  name: "",
  description: "",
  category: "",
  brand: "",
  imageUrl: "",
  price: "",
  stockQuantity: "",
};

const orderStatuses = ["Placed", "Packed", "Shipped", "Delivered"];

const getAdminErrorMessage = (err) => {
  const status = err.response?.status;
  const backendMessage = err.response?.data?.message;

  if (backendMessage) return backendMessage;
  if (status === 401) return "Your session expired. Please log in again.";
  if (status === 403) return "You do not have permission to manage products.";
  if (status === 404) return "Admin API was not found. Restart the backend and try again.";
  if (status === 400) return "Please check the submitted details and try again.";

  return "Could not complete this admin action.";
};

function AdminPanelPage() {
  const location = useLocation();
  const navigate = useNavigate();
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);
  const [formData, setFormData] = useState(initialForm);
  const [editingId, setEditingId] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isOrdersLoading, setIsOrdersLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState("");
  const [ordersError, setOrdersError] = useState("");
  const [success, setSuccess] = useState("");
  const [showFormModal, setShowFormModal] = useState(false);
  const [productSearch, setProductSearch] = useState("");
  const [updatingOrderId, setUpdatingOrderId] = useState(null);

  useEffect(() => {
    fetchProducts();
    fetchOrders();
  }, []);

  const fetchProducts = async () => {
    try {
      setIsLoading(true);
      setError("");
      const res = await API.get("/products");
      setProducts(res.data);
    } catch (err) {
      console.error("Error fetching admin products", err);
      setError("Could not load products.");
    } finally {
      setIsLoading(false);
    }
  };

  const fetchOrders = async () => {
    try {
      setIsOrdersLoading(true);
      setOrdersError("");
      const res = await API.get("/admin/orders");
      setOrders(res.data);
    } catch (err) {
      console.error("Error fetching admin orders", err);
      setOrdersError("Could not load recent orders.");
    } finally {
      setIsOrdersLoading(false);
    }
  };

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const closeForm = () => {
    setFormData(initialForm);
    setEditingId(null);
    setShowFormModal(false);
  };

  const openCreateForm = () => {
    setSuccess("");
    setError("");
    setEditingId(null);
    setFormData(initialForm);
    setShowFormModal(true);
  };

  const handleEdit = (product) => {
    setEditingId(product.productId);
    setSuccess("");
    setError("");
    setFormData({
      name: product.name || "",
      description: product.description || "",
      category: product.category || "",
      brand: product.brand || "",
      imageUrl: product.imageUrl || "",
      price: product.price ?? "",
      stockQuantity: product.stockQuantity ?? "",
    });
    setShowFormModal(true);
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setIsSaving(true);
    setError("");
    setSuccess("");

    const payload = {
      ...formData,
      price: Number(formData.price),
      stockQuantity: Number(formData.stockQuantity),
    };

    try {
      if (editingId) {
        await API.put(`/admin/products/${editingId}`, payload);
        setSuccess("Product updated successfully.");
      } else {
        await API.post("/admin/products", payload);
        setSuccess("Product created successfully.");
      }

      closeForm();
      await fetchProducts();
      await fetchOrders();
    } catch (err) {
      console.error("Error saving product", err);
      setError(getAdminErrorMessage(err));
    } finally {
      setIsSaving(false);
    }
  };

  const handleDelete = async (productId) => {
    const confirmed = window.confirm("Delete this product?");
    if (!confirmed) return;

    try {
      setError("");
      setSuccess("");
      await API.delete(`/admin/products/${productId}`);
      if (editingId === productId) {
        closeForm();
      }
      setSuccess("Product deleted successfully.");
      await fetchProducts();
      await fetchOrders();
    } catch (err) {
      console.error("Error deleting product", err);
      setError(getAdminErrorMessage(err));
    }
  };

  const handleOrderStatusChange = async (orderId, status) => {
    try {
      setUpdatingOrderId(orderId);
      setOrdersError("");
      setSuccess("");
      await API.put(`/admin/orders/${orderId}/status`, { status });
      setOrders((prevOrders) =>
        prevOrders.map((order) =>
          order.orderId === orderId ? { ...order, status } : order
        )
      );
      setSuccess(`Order #${orderId} updated to ${status}.`);
    } catch (err) {
      console.error("Error updating order status", err);
      setOrdersError(getAdminErrorMessage(err));
    } finally {
      setUpdatingOrderId(null);
    }
  };

  const formatPrice = (value) =>
    new Intl.NumberFormat("en-IN", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(value ?? 0);

  const formatDate = (value) => {
    if (!value) return "Recently updated";

    return new Date(value).toLocaleString("en-IN", {
      dateStyle: "medium",
      timeStyle: "short",
    });
  };

  const stats = useMemo(() => {
    const totalProducts = products.length;
    const lowStockCount = products.filter(
      (product) => (product.stockQuantity ?? 0) > 0 && (product.stockQuantity ?? 0) <= 5
    ).length;
    const outOfStockCount = products.filter((product) => (product.stockQuantity ?? 0) === 0).length;

    return { totalProducts, lowStockCount, outOfStockCount };
  }, [products]);

  const filteredProducts = useMemo(() => {
    const query = productSearch.trim().toLowerCase();

    if (!query) return products;

    return products.filter((product) =>
      [product.name, product.brand, product.category]
        .filter(Boolean)
        .some((value) => value.toLowerCase().includes(query))
    );
  }, [productSearch, products]);

  const isOrdersViewOpen = new URLSearchParams(location.search).get("view") === "orders";

  const closeOrdersView = () => {
    navigate("/admin/products");
  };

  return (
    <div className="min-h-[70vh] bg-stone-50 px-4 py-8 sm:px-6">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col gap-4 rounded-[2rem] bg-white p-6 shadow-sm sm:flex-row sm:items-end sm:justify-between">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.3em] text-amber-600">
              Admin Panel
            </p>
            <h1 className="mt-2 text-3xl font-bold text-slate-900 sm:text-4xl">
              Manage products and orders
            </h1>
            <p className="mt-3 max-w-2xl text-slate-600">
              Keep catalog updates fast, edit stock without jumping to the top, and watch recent orders.
            </p>
          </div>

          <button
            type="button"
            onClick={openCreateForm}
            className="rounded-full bg-slate-900 px-6 py-3 font-semibold text-white"
          >
            Add Product
          </button>
        </div>

        {success ? (
          <p className="mt-5 rounded-2xl bg-emerald-50 px-4 py-3 text-sm text-emerald-700">
            {success}
          </p>
        ) : null}

        {error ? (
          <p className="mt-5 rounded-2xl bg-red-50 px-4 py-3 text-sm text-red-600">
            {error}
          </p>
        ) : null}

        <div className="mt-6 grid gap-4 sm:grid-cols-3">
          <div className="rounded-3xl bg-white p-5 shadow-sm">
            <p className="text-sm text-slate-500">Products</p>
            <p className="mt-2 text-3xl font-bold text-slate-900">{stats.totalProducts}</p>
          </div>
          <div className="rounded-3xl bg-white p-5 shadow-sm">
            <p className="text-sm text-slate-500">Low stock</p>
            <p className="mt-2 text-3xl font-bold text-amber-600">{stats.lowStockCount}</p>
          </div>
          <div className="rounded-3xl bg-white p-5 shadow-sm">
            <p className="text-sm text-slate-500">Out of stock</p>
            <p className="mt-2 text-3xl font-bold text-red-600">{stats.outOfStockCount}</p>
          </div>
        </div>

        <div className="mt-6">
          <div className="rounded-3xl bg-white p-6 shadow-sm">
            <div className="flex items-center justify-between gap-4">
              <div>
                <h2 className="text-2xl font-bold text-slate-900">Products</h2>
                <p className="mt-1 text-sm text-slate-500">
                  Edit or remove products directly from this list.
                </p>
              </div>
              <span className="rounded-full bg-slate-100 px-4 py-2 text-sm font-medium text-slate-600">
                {filteredProducts.length} shown
              </span>
            </div>

            <div className="mt-5">
              <input
                type="search"
                value={productSearch}
                onChange={(event) => setProductSearch(event.target.value)}
                placeholder="Search by product, brand, or category"
                className="w-full rounded-2xl border border-slate-200 px-4 py-3 outline-none"
              />
            </div>

            {isLoading ? (
              <div className="mt-6 rounded-2xl bg-slate-50 p-8 text-center text-slate-500">
                Loading products...
              </div>
            ) : (
              <div className="mt-6 space-y-4">
                {filteredProducts.length === 0 ? (
                  <div className="rounded-2xl bg-slate-50 p-8 text-center text-slate-500">
                    No products matched your search.
                  </div>
                ) : null}
                {filteredProducts.map((product) => {
                  const stockQuantity = product.stockQuantity ?? 0;

                  return (
                    <div
                      key={product.productId}
                      className="rounded-3xl border border-slate-200 p-4"
                    >
                      <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                        <div className="flex items-center gap-4">
                          <img
                            src={product.imageUrl || "https://placehold.co/200x150?text=Product"}
                            alt={product.name}
                            className="h-20 w-20 rounded-2xl object-cover"
                          />

                          <div>
                            <h3 className="font-bold text-slate-900">{product.name}</h3>
                            <p className="text-sm text-slate-500">
                              {[product.brand, product.category].filter(Boolean).join(" / ")}
                            </p>
                            <p className="mt-2 text-lg font-semibold text-emerald-600">
                              Rs. {formatPrice(product.price)}
                            </p>
                          </div>
                        </div>

                        <div className="flex flex-wrap items-center gap-3">
                          <span
                            className={`rounded-full px-3 py-2 text-sm font-semibold ${
                              stockQuantity > 0
                                ? "bg-emerald-50 text-emerald-700"
                                : "bg-red-50 text-red-700"
                            }`}
                          >
                            Stock: {stockQuantity}
                          </span>
                          <button
                            type="button"
                            onClick={() => handleEdit(product)}
                            className="rounded-full bg-amber-400 px-4 py-2 font-semibold text-slate-950"
                          >
                            Edit
                          </button>
                          <button
                            type="button"
                            onClick={() => handleDelete(product.productId)}
                            className="rounded-full bg-red-500 px-4 py-2 font-semibold text-white"
                          >
                            Delete
                          </button>
                        </div>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </div>
        </div>
      </div>

      {isOrdersViewOpen ? (
        <div className="fixed inset-0 z-40 flex justify-end bg-slate-950/40 p-0">
          <div className="h-full w-full max-w-2xl overflow-y-auto bg-white p-6 shadow-2xl sm:p-8">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.24em] text-amber-600">
                  Recent Orders
                </p>
                <h2 className="mt-2 text-2xl font-bold text-slate-900">Latest customer activity</h2>
              </div>
              <button
                type="button"
                onClick={closeOrdersView}
                className="rounded-full border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-600"
              >
                Close
              </button>
            </div>

            <div className="mt-6">
              {isOrdersLoading ? (
                <div className="rounded-2xl bg-slate-50 p-8 text-center text-slate-500">
                  Loading recent orders...
                </div>
              ) : ordersError ? (
                <div className="rounded-2xl bg-red-50 p-4 text-sm text-red-600">
                  {ordersError}
                </div>
              ) : orders.length === 0 ? (
                <div className="rounded-2xl bg-slate-50 p-8 text-center text-slate-500">
                  No orders yet.
                </div>
              ) : (
                <div className="space-y-4">
                  {orders.slice(0, 12).map((order) => (
                    <section key={order.orderId} className="rounded-2xl border border-slate-200 p-4">
                      <div className="flex items-start justify-between gap-4">
                        <div>
                          <p className="text-sm font-semibold uppercase tracking-[0.18em] text-slate-500">
                            Order #{order.orderId}
                          </p>
                          <h3 className="mt-2 font-bold text-slate-900">{order.fullName}</h3>
                          <p className="mt-1 text-sm text-slate-500">{order.userEmail}</p>
                        </div>
                      <div className="text-right">
                        <p className="font-semibold text-slate-900">
                          Rs. {formatPrice(order.totalAmount)}
                        </p>
                        <div className="mt-2 flex items-center justify-end gap-2">
                          <select
                            value={order.status || "Placed"}
                            onChange={(event) =>
                              handleOrderStatusChange(order.orderId, event.target.value)
                            }
                            disabled={updatingOrderId === order.orderId}
                            className="rounded-full border border-slate-200 px-3 py-1 text-sm text-slate-700 outline-none"
                          >
                            {orderStatuses.map((status) => (
                              <option key={status} value={status}>
                                {status}
                              </option>
                            ))}
                          </select>
                        </div>
                      </div>
                    </div>

                      <p className="mt-3 text-sm text-slate-600">
                        {order.address}, {order.city} - {order.pincode}
                      </p>
                      <p className="mt-1 text-xs text-slate-500">
                        {formatDate(order.orderDate)} | {order.paymentMethod}
                      </p>

                      <div className="mt-4 space-y-2">
                        {order.items?.map((item) => (
                          <div
                            key={item.orderItemId}
                            className="flex items-center justify-between rounded-xl bg-slate-50 px-3 py-2 text-sm"
                          >
                            <span className="text-slate-700">
                              {item.productName} x {item.quantity}
                            </span>
                            <span className="font-medium text-slate-900">
                              Rs. {formatPrice(item.price * item.quantity)}
                            </span>
                          </div>
                        ))}
                      </div>
                    </section>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      ) : null}

      {showFormModal ? (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-slate-950/40 p-4">
          <div className="max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-[2rem] bg-white p-6 shadow-2xl sm:p-8">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-sm font-semibold uppercase tracking-[0.24em] text-amber-600">
                  {editingId ? "Edit Product" : "Add Product"}
                </p>
                <h2 className="mt-2 text-2xl font-bold text-slate-900">
                  {editingId ? "Update product details" : "Create a new product"}
                </h2>
              </div>
              <button
                type="button"
                onClick={closeForm}
                className="rounded-full border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-600"
              >
                Close
              </button>
            </div>

            <form onSubmit={handleSubmit} className="mt-6">
              <div className="grid gap-4">
                <input
                  required
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  placeholder="Product name"
                  className="rounded-2xl border border-slate-200 px-4 py-3 outline-none"
                />
                <textarea
                  required
                  name="description"
                  value={formData.description}
                  onChange={handleChange}
                  placeholder="Product description"
                  rows="4"
                  className="rounded-2xl border border-slate-200 px-4 py-3 outline-none"
                />
                <div className="grid gap-4 sm:grid-cols-2">
                  <input
                    required
                    name="category"
                    value={formData.category}
                    onChange={handleChange}
                    placeholder="Category"
                    className="rounded-2xl border border-slate-200 px-4 py-3 outline-none"
                  />
                  <input
                    required
                    name="brand"
                    value={formData.brand}
                    onChange={handleChange}
                    placeholder="Brand"
                    className="rounded-2xl border border-slate-200 px-4 py-3 outline-none"
                  />
                </div>
                <input
                  required
                  name="imageUrl"
                  value={formData.imageUrl}
                  onChange={handleChange}
                  placeholder="Image URL"
                  className="rounded-2xl border border-slate-200 px-4 py-3 outline-none"
                />
                <div className="grid gap-4 sm:grid-cols-2">
                  <input
                    required
                    min="0"
                    step="0.01"
                    type="number"
                    name="price"
                    value={formData.price}
                    onChange={handleChange}
                    placeholder="Price"
                    className="rounded-2xl border border-slate-200 px-4 py-3 outline-none"
                  />
                  <input
                    required
                    min="0"
                    type="number"
                    name="stockQuantity"
                    value={formData.stockQuantity}
                    onChange={handleChange}
                    placeholder="Stock quantity"
                    className="rounded-2xl border border-slate-200 px-4 py-3 outline-none"
                  />
                </div>
              </div>

              <div className="mt-6 flex flex-wrap gap-3">
                <button
                  type="submit"
                  disabled={isSaving}
                  className="rounded-full bg-slate-900 px-6 py-3 font-semibold text-white disabled:opacity-60"
                >
                  {isSaving ? "Saving..." : editingId ? "Update Product" : "Add Product"}
                </button>
                <button
                  type="button"
                  onClick={closeForm}
                  className="rounded-full border border-slate-300 px-6 py-3 font-semibold text-slate-700"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        </div>
      ) : null}
    </div>
  );
}

export default AdminPanelPage;
