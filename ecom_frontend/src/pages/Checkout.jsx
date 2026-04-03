import { useMemo, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { useCart } from "../context/CartContext";
import API from "../services/api";

const initialForm = {
  fullName: "",
  phone: "",
  address: "",
  city: "",
  pincode: "",
  paymentMethod: "Cash on Delivery",
};

const validateCheckoutForm = (formData) => {
  const fullName = formData.fullName.trim();
  const phone = formData.phone.trim();
  const address = formData.address.trim();
  const city = formData.city.trim();
  const pincode = formData.pincode.trim();

  if (fullName.length < 3) {
    return "Please enter a valid full name";
  }

  if (!/^\d{10}$/.test(phone)) {
    return "Phone number must be exactly 10 digits";
  }

  if (address.length < 10) {
    return "Please enter a complete delivery address";
  }

  if (city.length < 2) {
    return "Please enter a valid city";
  }

  if (!/^\d{6}$/.test(pincode)) {
    return "Pincode must be exactly 6 digits";
  }

  return "";
};

function Checkout() {
  const navigate = useNavigate();
  const { cartItems, isCartLoading, fetchCart } = useCart();
  const [formData, setFormData] = useState(initialForm);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [error, setError] = useState("");

  const subtotal = useMemo(
    () => cartItems.reduce((total, item) => total + item.price * item.quantity, 0),
    [cartItems]
  );
  const shippingFee = subtotal > 0 ? 99 : 0;
  const discount = subtotal >= 2000 ? 150 : 0;
  const finalTotal = subtotal + shippingFee - discount;

  const formatPrice = (value) =>
    new Intl.NumberFormat("en-IN", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(value);

  const handleChange = (event) => {
    const { name, value } = event.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handlePlaceOrder = async (event) => {
    event.preventDefault();

    if (cartItems.length === 0) return;

    const validationMessage = validateCheckoutForm(formData);
    if (validationMessage) {
      setError(validationMessage);
      return;
    }

    setError("");
    setIsSubmitting(true);
    try {
      await API.post("/orders", {
        fullName: formData.fullName.trim(),
        phone: formData.phone.trim(),
        address: formData.address.trim(),
        city: formData.city.trim(),
        pincode: formData.pincode.trim(),
        paymentMethod: formData.paymentMethod,
      });
      await fetchCart();
      setOrderPlaced(true);
      setFormData(initialForm);
    } catch (err) {
      console.error("Error placing order", err);
      const message =
        err.response?.data?.message || "Could not place your order. Please try again.";
      setError(message);
    } finally {
      setIsSubmitting(false);
    }
  };

  if (isCartLoading) {
    return (
      <div className="min-h-[70vh] bg-stone-50 px-6 py-12">
        <div className="mx-auto max-w-4xl rounded-3xl bg-white p-10 text-center shadow-sm">
          <p className="text-slate-600">Loading checkout...</p>
        </div>
      </div>
    );
  }

  if (orderPlaced) {
    return (
      <div className="min-h-[70vh] bg-stone-50 px-6 py-12">
        <div className="mx-auto max-w-3xl rounded-3xl bg-white p-10 shadow-sm">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-emerald-600">
            Order Confirmed
          </p>
          <h2 className="mt-4 text-4xl font-bold text-slate-900">
            Your order has been placed successfully.
          </h2>
          <p className="mt-4 text-slate-600">
            Your order has been saved and your cart has been cleared.
          </p>
          <div className="mt-8 flex flex-wrap gap-4">
            <button
              onClick={() => navigate("/")}
              className="rounded-full bg-slate-900 px-6 py-3 text-white"
            >
              Continue Shopping
            </button>
            <button
              onClick={() => {
                setOrderPlaced(false);
                navigate("/orders");
              }}
              className="rounded-full border border-slate-300 px-6 py-3 text-slate-700"
            >
              Go to My Orders
            </button>
          </div>
        </div>
      </div>
    );
  }

  if (cartItems.length === 0) {
    return (
      <div className="min-h-[70vh] bg-stone-50 px-6 py-12">
        <div className="mx-auto max-w-3xl rounded-3xl bg-white p-10 text-center shadow-sm">
          <h2 className="text-3xl font-bold text-slate-900">Your cart is empty.</h2>
          <p className="mt-3 text-slate-600">
            Add a few products before heading to checkout.
          </p>
          <Link
            to="/"
            className="mt-6 inline-flex rounded-full bg-slate-900 px-6 py-3 text-white"
          >
            Back to Home
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-stone-50 px-6 py-10">
      <div className="mx-auto max-w-6xl">
        <div className="mb-8">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-amber-600">
            Checkout
          </p>
          <h1 className="mt-2 text-4xl font-bold text-slate-900">
            Review your order and delivery details
          </h1>
          <p className="mt-3 max-w-2xl text-slate-600">
            This checkout is connected to your live cart. When you place the order,
            the cart will be cleared and you will see a confirmation screen.
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-[1.4fr_0.9fr]">
          <form
            onSubmit={handlePlaceOrder}
            className="rounded-3xl bg-white p-8 shadow-sm"
          >
            <h2 className="text-2xl font-bold text-slate-900">Delivery Details</h2>

            <div className="mt-6 grid gap-5 md:grid-cols-2">
              <label className="block">
                <span className="mb-2 block text-sm font-medium text-slate-700">
                  Full Name
                </span>
                <input
                  required
                  name="fullName"
                  value={formData.fullName}
                  onChange={handleChange}
                  minLength={3}
                  className="w-full rounded-2xl border border-slate-200 px-4 py-3 outline-none focus:border-slate-400"
                  placeholder="Sai Kumar"
                />
              </label>

              <label className="block">
                <span className="mb-2 block text-sm font-medium text-slate-700">
                  Phone Number
                </span>
                <input
                  required
                  name="phone"
                  value={formData.phone}
                  onChange={handleChange}
                  inputMode="numeric"
                  pattern="\d{10}"
                  maxLength={10}
                  className="w-full rounded-2xl border border-slate-200 px-4 py-3 outline-none focus:border-slate-400"
                  placeholder="9876543210"
                />
              </label>

              <label className="block md:col-span-2">
                <span className="mb-2 block text-sm font-medium text-slate-700">
                  Address
                </span>
                <textarea
                  required
                  name="address"
                  value={formData.address}
                  onChange={handleChange}
                  minLength={10}
                  rows="4"
                  className="w-full rounded-2xl border border-slate-200 px-4 py-3 outline-none focus:border-slate-400"
                  placeholder="House number, street, landmark"
                />
              </label>

              <label className="block">
                <span className="mb-2 block text-sm font-medium text-slate-700">
                  City
                </span>
                <input
                  required
                  name="city"
                  value={formData.city}
                  onChange={handleChange}
                  minLength={2}
                  className="w-full rounded-2xl border border-slate-200 px-4 py-3 outline-none focus:border-slate-400"
                  placeholder="Hyderabad"
                />
              </label>

              <label className="block">
                <span className="mb-2 block text-sm font-medium text-slate-700">
                  Pincode
                </span>
                <input
                  required
                  name="pincode"
                  value={formData.pincode}
                  onChange={handleChange}
                  inputMode="numeric"
                  pattern="\d{6}"
                  maxLength={6}
                  className="w-full rounded-2xl border border-slate-200 px-4 py-3 outline-none focus:border-slate-400"
                  placeholder="500001"
                />
              </label>
            </div>

            <div className="mt-8">
              <h3 className="text-lg font-semibold text-slate-900">Payment Method</h3>
              <div className="mt-4 grid gap-3 sm:grid-cols-3">
                {["Cash on Delivery", "UPI", "Card"].map((method) => (
                  <label
                    key={method}
                    className={`cursor-pointer rounded-2xl border px-4 py-4 text-sm font-medium transition ${
                      formData.paymentMethod === method
                        ? "border-slate-900 bg-slate-900 text-white"
                        : "border-slate-200 bg-white text-slate-700"
                    }`}
                  >
                    <input
                      type="radio"
                      name="paymentMethod"
                      value={method}
                      checked={formData.paymentMethod === method}
                      onChange={handleChange}
                      className="hidden"
                    />
                    {method}
                  </label>
                ))}
              </div>
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="mt-8 rounded-full bg-amber-500 px-7 py-3 font-semibold text-slate-950 transition hover:bg-amber-400 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {isSubmitting ? "Placing order..." : "Place Order"}
            </button>

            {error ? (
              <p className="mt-4 rounded-2xl bg-red-50 px-4 py-3 text-sm text-red-600">
                {error}
              </p>
            ) : null}
          </form>

          <aside className="rounded-3xl bg-slate-900 p-8 text-white shadow-sm">
            <h2 className="text-2xl font-bold">Order Summary</h2>

            <div className="mt-6 space-y-4">
              {cartItems.map((item) => (
                <div
                  key={item.cartId}
                  className="rounded-2xl border border-white/10 bg-white/5 p-4"
                >
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <h3 className="font-semibold">{item.productName}</h3>
                      <p className="mt-1 text-sm text-slate-300">
                        Quantity: {item.quantity}
                      </p>
                    </div>
                    <p className="font-semibold">
                      Rs. {formatPrice(item.price * item.quantity)}
                    </p>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-8 space-y-3 border-t border-white/10 pt-6 text-sm">
              <div className="flex justify-between text-slate-300">
                <span>Subtotal</span>
                <span>Rs. {formatPrice(subtotal)}</span>
              </div>
              <div className="flex justify-between text-slate-300">
                <span>Shipping</span>
                <span>Rs. {formatPrice(shippingFee)}</span>
              </div>
              <div className="flex justify-between text-slate-300">
                <span>Discount</span>
                <span>- Rs. {formatPrice(discount)}</span>
              </div>
              <div className="flex justify-between border-t border-white/10 pt-4 text-lg font-bold text-white">
                <span>Total</span>
                <span>Rs. {formatPrice(finalTotal)}</span>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </div>
  );
}

export default Checkout;
