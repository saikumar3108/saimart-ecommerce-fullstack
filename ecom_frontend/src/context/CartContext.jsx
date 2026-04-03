import { createContext, useContext, useEffect, useState } from "react";
import API from "../services/api";
import { useAuth } from "./AuthContext";

const CartContext = createContext();

export function CartProvider({ children }) {
  const { isLoggedIn, isAuthLoading } = useAuth();
  const [cartItems, setCartItems] = useState([]);
  const [isCartLoading, setIsCartLoading] = useState(true);
  const [cartError, setCartError] = useState("");

  const fetchCart = async () => {
    if (!isLoggedIn) {
      setCartItems([]);
      setCartError("");
      setIsCartLoading(false);
      return;
    }

    try {
      setCartError("");
      const res = await API.get("/cart");
      setCartItems(res.data);
    } catch (err) {
      console.error("Error fetching cart", err);
      setCartError("Could not load your cart right now.");
    } finally {
      setIsCartLoading(false);
    }
  };

  useEffect(() => {
    if (isAuthLoading) return;

    setIsCartLoading(true);
    fetchCart();
  }, [isLoggedIn, isAuthLoading]);

  const addToCart = async (product) => {
    try {
      setCartError("");
      await API.post("/cart", {
        productId: product.productId,
        quantity: 1,
      });
      await fetchCart();
    } catch (err) {
      const message =
        err.response?.data?.message || "Could not add this product to your cart.";
      setCartError(message);
      throw new Error(message);
    }
  };

  const removeFromCart = async (id) => {
    try {
      setCartError("");
      await API.delete(`/cart/${id}`);
      await fetchCart();
    } catch (err) {
      const message =
        err.response?.data?.message || "Could not remove this item from your cart.";
      setCartError(message);
      throw new Error(message);
    }
  };

  const updateCartQuantity = async (id, quantity) => {
    if (quantity < 1) return;
    try {
      setCartError("");
      await API.put(`/cart/${id}?quantity=${quantity}`);
      await fetchCart();
    } catch (err) {
      const message =
        err.response?.data?.message || "Could not update this cart item.";
      setCartError(message);
      throw new Error(message);
    }
  };

  const clearCart = async () => {
    await Promise.all(cartItems.map((item) => API.delete(`/cart/${item.cartId}`)));
    setCartItems([]);
  };

  return (
    <CartContext.Provider
      value={{
        cartItems,
        isCartLoading,
        cartError,
        fetchCart,
        addToCart,
        removeFromCart,
        updateCartQuantity,
        clearCart,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  return useContext(CartContext);
}
