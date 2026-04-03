import { useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";

function Cart() {
  const fallbackImage = "https://placehold.co/400x300?text=SaiMart+Product";
  const navigate = useNavigate();
  const { cartItems, isCartLoading, cartError, removeFromCart, updateCartQuantity } = useCart();

  const formatPrice = (value) =>
    new Intl.NumberFormat("en-IN", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(value);

  const totalPrice = cartItems.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  return (
    <div className="min-h-[70vh] bg-stone-50 px-6 py-10">
      <div className="mx-auto max-w-6xl">
        <div className="mb-8">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-amber-600">
            My Cart
          </p>
          <h1 className="mt-2 text-4xl font-bold text-slate-900">
            Review your shopping bag
          </h1>
        </div>

        {isCartLoading ? (
          <div className="rounded-3xl bg-white p-10 text-center text-slate-500 shadow-sm">
            Loading cart...
          </div>
        ) : cartItems.length === 0 ? (
          <div className="rounded-3xl bg-white p-10 text-center shadow-sm">
            <h2 className="text-3xl font-bold text-slate-900">Your cart is empty.</h2>
            <p className="mt-3 text-slate-600">
              Add a few products and they will show up here.
            </p>
            <button
              onClick={() => navigate("/category")}
              className="mt-6 rounded-full bg-slate-900 px-6 py-3 text-white"
            >
              Browse Products
            </button>
          </div>
        ) : (
          <div>
            {cartError ? (
              <div className="mb-4 rounded-2xl border border-red-100 bg-red-50 px-4 py-3 text-sm text-red-600">
                {cartError}
              </div>
            ) : null}

            {cartItems.map((item) => (
              <div
                key={item.cartId}
                className="mb-4 flex flex-col gap-4 rounded-3xl bg-white p-5 shadow-sm md:flex-row md:items-center md:justify-between"
              >
                <div className="flex items-center gap-4">
                  <img
                    src={item.imageUrl || fallbackImage}
                    alt={item.productName}
                    className="h-24 w-24 rounded-2xl object-cover"
                    onError={(event) => {
                      event.currentTarget.src = fallbackImage;
                    }}
                  />

                  <div>
                    <h3 className="text-xl font-bold text-slate-900">{item.productName}</h3>
                    <p className="mt-1 text-slate-600">Rs. {formatPrice(item.price)}</p>

                    <div className="mt-3 flex items-center gap-2">
                      <button
                        onClick={() =>
                          updateCartQuantity(item.cartId, item.quantity - 1)
                        }
                        className="rounded-lg bg-slate-200 px-3 py-1"
                      >
                        -
                      </button>

                      <span className="min-w-8 text-center font-medium">{item.quantity}</span>

                      <button
                        onClick={() =>
                          updateCartQuantity(item.cartId, item.quantity + 1)
                        }
                        className="rounded-lg bg-slate-200 px-3 py-1"
                      >
                        +
                      </button>
                    </div>
                  </div>
                </div>

                <button
                  onClick={() => removeFromCart(item.cartId)}
                  className="rounded-full bg-red-500 px-4 py-2 text-white"
                >
                  Remove
                </button>
              </div>
            ))}

            <div className="rounded-3xl bg-slate-900 p-6 text-white shadow-sm">
              <h3 className="text-2xl font-bold">Total: Rs. {formatPrice(totalPrice)}</h3>

              <button
                onClick={() => navigate("/checkout")}
                className="mt-4 rounded-full bg-emerald-500 px-6 py-3 font-semibold text-white"
              >
                Checkout
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export default Cart;
