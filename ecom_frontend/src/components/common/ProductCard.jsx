import { useState } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useCart } from "../../context/CartContext";
import { useAuth } from "../../context/AuthContext";

function ProductCard({ product }) {
  const fallbackImage = "https://placehold.co/600x400?text=SaiMart+Product";
  const location = useLocation();
  const navigate = useNavigate();
  const { addToCart } = useCart();
  const { isLoggedIn, isAdmin } = useAuth();
  const [isAdding, setIsAdding] = useState(false);
  const [feedback, setFeedback] = useState("");
  const isInStock = (product.stockQuantity ?? 0) > 0;

  const formatPrice = (value) =>
    new Intl.NumberFormat("en-IN", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(value ?? 0);

  const handleAddToCart = async () => {
    if (isAdmin) {
      setFeedback("Admin accounts cannot add products to cart");
      return;
    }

    if (!isLoggedIn) {
      navigate("/login", { state: { from: location } });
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

  return (
    <div className="overflow-hidden rounded-3xl border border-slate-200 bg-white shadow-sm transition hover:-translate-y-1 hover:shadow-lg">
      <div className="relative">
        <img
          src={product.imageUrl || fallbackImage}
          alt={product.name}
          className="h-52 w-full object-cover"
          onError={(event) => {
            event.currentTarget.src = fallbackImage;
          }}
        />

        <span
          className={`absolute left-4 top-4 rounded-full px-3 py-1 text-xs font-semibold ${
            isInStock
              ? "bg-emerald-50 text-emerald-700"
              : "bg-red-50 text-red-700"
          }`}
        >
          {isInStock ? "In Stock" : "Out of Stock"}
        </span>
      </div>

      <div className="p-5">
        <div className="flex flex-wrap gap-2">
          {product.brand ? (
            <span className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-600">
              {product.brand}
            </span>
          ) : null}

          {product.category ? (
            <span className="rounded-full bg-blue-50 px-3 py-1 text-xs font-medium text-blue-700">
              {product.category}
            </span>
          ) : null}
        </div>

        <h3 className="mt-4 line-clamp-2 text-xl font-bold text-slate-900">
          {product.name}
        </h3>

        <p className="mt-3 line-clamp-2 text-sm leading-6 text-slate-600">
          {product.description || "No description available for this product."}
        </p>

        <div className="mt-5 flex items-end justify-between gap-4">
          <div>
            <p className="text-sm text-slate-400">Price</p>
            <p className="text-2xl font-bold text-emerald-600">
              Rs. {formatPrice(product.price)}
            </p>
          </div>

          <p className="text-sm text-slate-500">
            Stock: {product.stockQuantity ?? 0}
          </p>
        </div>

        <div className="mt-5 flex gap-3">
          <button
            onClick={() => navigate(`/product/${product.productId}`)}
            className="flex-1 rounded-full bg-slate-900 px-4 py-2.5 font-semibold text-white transition hover:bg-slate-800"
          >
            View
          </button>

          {!isAdmin ? (
            <button
              onClick={handleAddToCart}
              disabled={!isInStock || isAdding}
              className="flex-1 rounded-full bg-amber-400 px-4 py-2.5 font-semibold text-slate-950 transition hover:bg-amber-300 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {isAdding ? "Adding..." : "Add to Cart"}
            </button>
          ) : null}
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
      </div>
    </div>
  );
}

export default ProductCard;
