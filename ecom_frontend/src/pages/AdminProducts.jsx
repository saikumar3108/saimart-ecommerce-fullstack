import { useEffect, useState } from "react";
import API from "../services/api";
import AdminPanelPage from "./AdminPanelPage";

const initialForm = {
  name: "",
  description: "",
  category: "",
  brand: "",
  imageUrl: "",
  price: "",
  stockQuantity: "",
};

const getAdminErrorMessage = (err) => {
  const status = err.response?.status;
  const backendMessage = err.response?.data?.message;

  if (backendMessage) {
    return backendMessage;
  }

  if (status === 401) {
    return "Your session expired. Please log in again.";
  }

  if (status === 403) {
    return "You do not have permission to manage products.";
  }

  if (status === 404) {
    return "Admin product API was not found. Restart the backend and try again.";
  }

  if (status === 400) {
    return "Please check the product details and try again.";
  }

  return "Could not save this product.";
};

function LegacyAdminProducts() {
  const [products, setProducts] = useState([]);
  const [formData, setFormData] = useState(initialForm);
  const [editingId, setEditingId] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  useEffect(() => {
    fetchProducts();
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

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const resetForm = () => {
    setFormData(initialForm);
    setEditingId(null);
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

      resetForm();
      await fetchProducts();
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
        resetForm();
      }
      setSuccess("Product deleted successfully.");
      await fetchProducts();
    } catch (err) {
      console.error("Error deleting product", err);
      setError(getAdminErrorMessage(err));
    }
  };

  return (
    <div className="min-h-[70vh] bg-stone-50 px-6 py-10">
      <div className="mx-auto max-w-7xl">
        <div className="mb-8">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-amber-600">
            Admin Panel
          </p>
          <h1 className="mt-2 text-4xl font-bold text-slate-900">
            Manage products
          </h1>
          <p className="mt-3 max-w-2xl text-slate-600">
            Add new products, edit existing ones, and keep your store catalog up to date.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-[0.95fr_1.05fr]">
          <form onSubmit={handleSubmit} className="rounded-3xl bg-white p-8 shadow-sm">
            <h2 className="text-2xl font-bold text-slate-900">
              {editingId ? "Edit Product" : "Add Product"}
            </h2>

            <div className="mt-6 grid gap-4">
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
              <div className="grid gap-4 md:grid-cols-2">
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
              <div className="grid gap-4 md:grid-cols-2">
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

              {editingId ? (
                <button
                  type="button"
                  onClick={resetForm}
                  className="rounded-full border border-slate-300 px-6 py-3 font-semibold text-slate-700"
                >
                  Cancel Edit
                </button>
              ) : null}
            </div>

            {success ? (
              <p className="mt-4 rounded-2xl bg-emerald-50 px-4 py-3 text-sm text-emerald-700">
                {success}
              </p>
            ) : null}

            {error ? (
              <p className="mt-4 rounded-2xl bg-red-50 px-4 py-3 text-sm text-red-600">
                {error}
              </p>
            ) : null}
          </form>

          <div className="rounded-3xl bg-white p-8 shadow-sm">
            <h2 className="text-2xl font-bold text-slate-900">Product List</h2>

            {isLoading ? (
              <div className="mt-6 rounded-2xl bg-slate-50 p-8 text-center text-slate-500">
                Loading products...
              </div>
            ) : (
              <div className="mt-6 space-y-4">
                {products.map((product) => (
                  <div
                    key={product.productId}
                    className="flex flex-col gap-4 rounded-2xl border border-slate-200 p-4 md:flex-row md:items-center md:justify-between"
                  >
                    <div className="flex items-center gap-4">
                      <img
                        src={product.imageUrl || "https://placehold.co/200x150?text=Product"}
                        alt={product.name}
                        className="h-20 w-20 rounded-2xl object-cover"
                      />

                      <div>
                        <h3 className="font-bold text-slate-900">{product.name}</h3>
                        <p className="text-sm text-slate-500">
                          {product.brand} • {product.category}
                        </p>
                        <p className="mt-1 text-sm font-medium text-emerald-600">
                          Rs. {new Intl.NumberFormat("en-IN").format(product.price || 0)}
                        </p>
                      </div>
                    </div>

                    <div className="flex gap-3">
                      <button
                        onClick={() => handleEdit(product)}
                        className="rounded-full bg-amber-400 px-4 py-2 font-semibold text-slate-950"
                      >
                        Edit
                      </button>
                      <button
                        onClick={() => handleDelete(product.productId)}
                        className="rounded-full bg-red-500 px-4 py-2 font-semibold text-white"
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default AdminPanelPage;
