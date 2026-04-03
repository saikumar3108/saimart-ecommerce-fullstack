import { useEffect, useState } from "react";
import API from "../services/api";

const orderStatuses = ["Placed", "Packed", "Shipped", "Delivered"];

function MyOrders() {
  const [orders, setOrders] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    fetchOrders();

    const refreshTimer = window.setInterval(() => {
      fetchOrders({ silent: true });
    }, 15000);

    return () => window.clearInterval(refreshTimer);
  }, []);

  const fetchOrders = async ({ silent = false } = {}) => {
    try {
      if (!silent) {
        setIsLoading(true);
      }
      setError("");
      const res = await API.get("/orders");
      setOrders(res.data);
    } catch (err) {
      console.error("Error fetching orders", err);
      setError("Could not load your orders right now.");
    } finally {
      if (!silent) {
        setIsLoading(false);
      }
    }
  };

  const formatDate = (value) => {
    if (!value) return "Recently placed";

    return new Date(value).toLocaleString("en-IN", {
      dateStyle: "medium",
      timeStyle: "short",
    });
  };

  const formatPrice = (value) =>
    new Intl.NumberFormat("en-IN", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(value);

  const getStatusStep = (status) => {
    const currentIndex = orderStatuses.indexOf(status);
    return currentIndex >= 0 ? currentIndex : 0;
  };

  const getStatusClasses = (stepIndex, currentIndex) => {
    if (stepIndex <= currentIndex) {
      return "bg-slate-900 text-white border-slate-900";
    }

    return "bg-white text-slate-400 border-slate-200";
  };

  if (isLoading) {
    return (
      <div className="min-h-[70vh] bg-stone-50 px-6 py-12">
        <div className="mx-auto max-w-4xl rounded-3xl bg-white p-10 text-center shadow-sm">
          <p className="text-slate-600">Loading orders...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-[70vh] bg-stone-50 px-6 py-12">
        <div className="mx-auto max-w-4xl rounded-3xl border border-red-100 bg-red-50 p-10 text-center">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-red-600">
            My Orders
          </p>
          <h2 className="mt-4 text-3xl font-bold text-slate-900">
            Orders could not be loaded.
          </h2>
          <p className="mt-3 text-red-600">{error}</p>
        </div>
      </div>
    );
  }

  if (orders.length === 0) {
    return (
      <div className="min-h-[70vh] bg-stone-50 px-6 py-12">
        <div className="mx-auto max-w-4xl rounded-3xl bg-white p-10 text-center shadow-sm">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-amber-600">
            My Orders
          </p>
          <h2 className="mt-4 text-3xl font-bold text-slate-900">
            No orders yet.
          </h2>
          <p className="mt-3 text-slate-600">
            Once you place an order from checkout, it will appear here.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-[70vh] bg-stone-50 px-6 py-12">
      <div className="mx-auto max-w-6xl">
        <div className="mb-8">
          <p className="text-sm font-semibold uppercase tracking-[0.3em] text-amber-600">
            My Orders
          </p>
          <h1 className="mt-2 text-4xl font-bold text-slate-900">
            Your recent purchases
          </h1>
          <p className="mt-3 text-slate-600">
            Orders are loaded from the backend and shown newest first.
          </p>
        </div>

        <div className="space-y-6">
          {orders.map((order) => (
            <section
              key={order.orderId}
              className="rounded-3xl bg-white p-8 shadow-sm"
            >
              <div className="flex flex-col gap-4 border-b border-slate-200 pb-6 md:flex-row md:items-start md:justify-between">
                <div>
                  <p className="text-sm font-semibold uppercase tracking-[0.2em] text-slate-500">
                    Order #{order.orderId}
                  </p>
                  <h2 className="mt-2 text-2xl font-bold text-slate-900">
                    {order.fullName}
                  </h2>
                  <p className="mt-2 text-slate-600">
                    {order.address}, {order.city} - {order.pincode}
                  </p>
                  <p className="mt-1 text-slate-500">{order.phone}</p>
                </div>

                <div className="rounded-2xl bg-slate-900 px-5 py-4 text-white">
                  <p className="text-sm text-slate-300">{formatDate(order.orderDate)}</p>
                  <p className="mt-2 text-lg font-bold">Rs. {formatPrice(order.totalAmount)}</p>
                  <p className="mt-1 text-sm text-emerald-300">{order.status || "Placed"}</p>
                  <p className="mt-2 text-sm text-slate-300">
                    {order.paymentMethod}
                  </p>
                </div>
              </div>

              <div className="mt-6 rounded-2xl bg-slate-50 p-4">
                <div className="flex flex-wrap items-center gap-3">
                  {orderStatuses.map((status, index) => {
                    const currentIndex = getStatusStep(order.status);

                    return (
                      <div key={status} className="flex items-center gap-3">
                        <div
                          className={`rounded-full border px-4 py-2 text-sm font-semibold ${getStatusClasses(
                            index,
                            currentIndex
                          )}`}
                        >
                          {status}
                        </div>
                        {index < orderStatuses.length - 1 ? (
                          <div className="h-px w-6 bg-slate-300" />
                        ) : null}
                      </div>
                    );
                  })}
                </div>
                <p className="mt-3 text-sm text-slate-500">
                  Order status updates automatically every 15 seconds.
                </p>
              </div>

              <div className="mt-6 grid gap-4">
                {order.items?.map((item) => (
                  <div
                    key={item.orderItemId}
                    className="flex flex-col gap-2 rounded-2xl border border-slate-200 p-4 md:flex-row md:items-center md:justify-between"
                  >
                    <div>
                      <h3 className="font-semibold text-slate-900">
                        {item.productName}
                      </h3>
                      <p className="text-sm text-slate-500">
                        Quantity: {item.quantity}
                      </p>
                    </div>
                    <p className="font-semibold text-slate-900">
                      Rs. {formatPrice(item.price * item.quantity)}
                    </p>
                  </div>
                ))}
              </div>
            </section>
          ))}
        </div>
      </div>
    </div>
  );
}

export default MyOrders;
