
"use client";

import {
  createContext,
  useContext,
  useState,
  useEffect,
} from "react";

import { onAuthStateChanged } from "firebase/auth";
import { doc, getDoc, setDoc } from "firebase/firestore";
import { auth, db } from "../../lib/firebase";

const CartContext = createContext();

export function CartProvider({ children }) {
  const [cart, setCart] = useState([]);
  const [theme, setTheme] = useState("light");
  const [loaded, setLoaded] = useState(false);
  const [userId, setUserId] = useState(null);

  // Load cart when authentication changes
  useEffect(() => {
    let active = true;
    let requestId = 0;

    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      const currentRequest = ++requestId;

      setLoaded(false);
      setUserId(user ? user.uid : null);

      try {
        if (user) {
          // Reference to the user's Firestore cart
          const cartRef = doc(
            db,
            "users",
            user.uid,
            "cart",
            "current"
          );

          // Get existing Firestore cart
          const cartSnapshot = await getDoc(cartRef);

          if (!active || currentRequest !== requestId) return;

          // Get guest cart from localStorage
          const savedGuestCart =
            localStorage.getItem("nutricartCart");

          const guestCart = savedGuestCart
            ? JSON.parse(savedGuestCart)
            : [];

          // Get existing user cart
          const userCart = cartSnapshot.exists()
            ? cartSnapshot.data().items || []
            : [];

          // Merge guest and user carts
          const mergedCart = [...userCart, ...guestCart];

          // Save merged cart to Firestore
          if (guestCart.length > 0) {
            await setDoc(cartRef, {
              items: mergedCart,
              updatedAt: new Date(),
            });

            localStorage.removeItem("nutricartCart");
          }

          if (!active || currentRequest !== requestId) return;

          setCart(mergedCart);
        } else {
          // Load guest cart
          const savedCart =
            localStorage.getItem("nutricartCart");

          setCart(savedCart ? JSON.parse(savedCart) : []);
        }

        // Load saved theme
        const savedTheme =
          localStorage.getItem("nutricartTheme");

        if (savedTheme) {
          setTheme(savedTheme);
        }
      } catch (error) {
        console.error("Error loading cart:", error);
        setCart([]);
      } finally {
        if (active && currentRequest === requestId) {
          setLoaded(true);
        }
      }
    });

    return () => {
      active = false;
      unsubscribe();
    };
  }, []);

  // Save cart whenever it changes
  useEffect(() => {
    if (!loaded) return;

    if (userId) {
      const cartRef = doc(
        db,
        "users",
        userId,
        "cart",
        "current"
      );

      setDoc(cartRef, {
        items: cart,
        updatedAt: new Date(),
      }).catch((error) => {
        console.error("Error saving cart:", error);
      });
    } else {
      localStorage.setItem(
        "nutricartCart",
        JSON.stringify(cart)
      );
    }

    localStorage.setItem("nutricartTheme", theme);
  }, [cart, theme, loaded, userId]);

  // Add product to cart
  const addToCart = (product) => {
    setCart((previousCart) => [
      ...previousCart,
      product,
    ]);
  };

  // Remove product from cart
  const removeFromCart = (index) => {
    setCart((previousCart) =>
      previousCart.filter((_, i) => i !== index)
    );
  };

  return (
    <CartContext.Provider
      value={{
        cart,
        addToCart,
        removeFromCart,
        theme,
        setTheme,
      }}
    >
      {children}
    </CartContext.Provider>
  );
}

export function useCart() {
  return useContext(CartContext);
}
