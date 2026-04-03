import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import API from "../services/api";
import { useCart } from "../context/CartContext";
import { useAuth } from "../context/AuthContext";

function ProductDetails() {
  const fallbackImage = "https://placehold.co/800x600?text=SaiMart+Product";
  const navigate = useNavigate();
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isAdding, setIsAdding] = useState(false);
  const [feedback, setFeedback] = useState("");
  const [error, setError] = useState("");
  const { addToCart } = useCart();
  const { isLoggedIn, isAdmin } = useAuth();

  useEffect(() => {
    fetchProduct();
  }, [id]);

  const fetchProduct = async () => {
    try {
      setIsLoading(true);
      setError("");
      const res = await API.get(`/products/${id}`);
      setProduct(res.data);
    } catch (err) {
      console.error("Error fetching product", err);
      setError("Could not load this product right now.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleAddToCart = async () => {
    if (isAdmin) {
      setFeedback("Admin accounts cannot add products to cart");
      return;
    }

    if (!isLoggedIn) {
      navigate("/login", { state: { from: { pathname: `/product/${id}` } } });
      return;
    }

    try {
      setIsAdding(true);
      setFeedback("");
      await addToCart(product);
      setFeedback("Added to cart");
    } catch (err) {
      console.error("Error adding to cart", err);
      setFeedback(err.message || "Could not add to cart");
    } finally {
      setIsAdding(false);
    }
  };

  const formatPrice = (value) =>
    new Intl.NumberFormat("en-IN", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(value ?? 0);

  if (isLoading) {
    return (
      <div className="bg-slate-50 px-6 py-10">
        <div className="mx-auto max-w-6xl rounded-3xl bg-white p-10 text-center shadow-sm">
          <p className="text-slate-600">Loading product details...</p>
        </div>
      </div>
    );
  }

  if (error || !product) {
    return (
      <div className="bg-slate-50 px-6 py-10">
        <div className="mx-auto max-w-4xl rounded-3xl bg-white p-10 text-center shadow-sm">
          <h2 className="text-2xl font-bold text-slate-900">Product unavailable</h2>
          <p className="mt-3 text-slate-600">
            {error || "We could not find this product."}
          </p>
          <button
            onClick={() => navigate("/category")}
            className="mt-6 rounded-full bg-slate-900 px-6 py-3 text-white"
          >
            Back to Products
          </button>
        </div>
      </div>
    );
  }

  const isInStock = (product.stockQuantity ?? 0) > 0;

  return (
    <div className="bg-slate-50 px-6 py-10">
      <div className="mx-auto grid max-w-6xl gap-10 rounded-3xl bg-white p-6 shadow-sm md:p-8 lg:grid-cols-[1fr_1.05fr]">
        <div className="rounded-3xl bg-slate-100 p-4">
          <img
            src={product.imageUrl || fallbackImage}
            alt={product.name}
            className="h-full min-h-[320px] w-full rounded-2xl object-cover"
            onError={(event) => {
              event.currentTarget.src = fallbackImage;
            }}
          />
        </div>

        <div className="flex flex-col justify-center">
          <div className="flex flex-wrap gap-3">
            {product.category ? (
              <span className="rounded-full bg-blue-50 px-4 py-2 text-sm font-medium text-blue-700">
                {product.category}
              </span>
            ) : null}
            {product.brand ? (
              <span className="rounded-full bg-slate-100 px-4 py-2 text-sm font-medium text-slate-700">
                {product.brand}
              </span>
            ) : null}
            <span
              className={`rounded-full px-4 py-2 text-sm font-medium ${
                isInStock
                  ? "bg-emerald-50 text-emerald-700"
                  : "bg-red-50 text-red-700"
              }`}
            >
              {isInStock ? "In Stock" : "Out of Stock"}
            </span>
          </div>

          <h1 className="mt-5 text-3xl font-bold text-slate-900 md:text-4xl">
            {product.name}
          </h1>

          <p className="mt-4 text-lg leading-8 text-slate-600">
            {product.description || "No description available for this product."}
          </p>

          <div className="mt-6 rounded-2xl bg-slate-900 p-6 text-white">
            <p className="text-sm uppercase tracking-[0.25em] text-slate-300">
              Price
            </p>
            <p className="mt-3 text-4xl font-bold text-emerald-400">
              Rs. {formatPrice(product.price)}
            </p>
            <p className="mt-3 text-sm text-slate-300">
              Available stock: {product.stockQuantity ?? 0}
            </p>
          </div>

          <div className="mt-8 flex flex-wrap gap-4">
            {!isAdmin ? (
              <button
                onClick={handleAddToCart}
                disabled={!isInStock || isAdding}
                className="rounded-full bg-amber-400 px-7 py-3 font-semibold text-slate-950 transition hover:bg-amber-300 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {isAdding ? "Adding..." : "Add to Cart"}
              </button>
            ) : null}

            <button
              onClick={() => navigate("/category")}
              className="rounded-full border border-slate-300 px-7 py-3 font-semibold text-slate-700"
            >
              Continue Shopping
            </button>
          </div>

          {feedback ? (
            <p
              className={`mt-4 text-sm font-medium ${
                feedback === "Added to cart" ? "text-emerald-600" : "text-red-600"
              }`}
            >
              {feedback}
            </p>
          ) : null}

          <div className="mt-8 grid gap-4 rounded-2xl border border-slate-200 p-5 md:grid-cols-2">
            <div>
              <p className="text-sm font-medium uppercase tracking-[0.2em] text-slate-400">
                Brand
              </p>
              <p className="mt-2 text-lg font-semibold text-slate-900">
                {product.brand || "Not specified"}
              </p>
            </div>

            <div>
              <p className="text-sm font-medium uppercase tracking-[0.2em] text-slate-400">
                Category
              </p>
              <p className="mt-2 text-lg font-semibold text-slate-900">
                {product.category || "General"}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ProductDetails;
