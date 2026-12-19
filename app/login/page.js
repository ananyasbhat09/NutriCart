
"use client";
import { doc, setDoc, serverTimestamp } from "firebase/firestore";
import { db } from "../../lib/firebase";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

import {
  signInWithEmailAndPassword,
  createUserWithEmailAndPassword,
  updateProfile,
} from "firebase/auth";

import { auth } from "../../lib/firebase";

export default function Login() {
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isRegistering, setIsRegistering] = useState(false);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      let userCredential;

      if (isRegistering) {
        // Create a new Firebase account
        userCredential = await createUserWithEmailAndPassword(
          auth,
          email,
          password
        );

        const name = email.split("@")[0];

        // Set the user's display name
        await updateProfile(userCredential.user, {
          displayName: name,
        });
        await setDoc(doc(db, "users", userCredential.user.uid), {
  name: name,
  email: email,
  createdAt: serverTimestamp(),
});
      } else {
        // Sign in an existing user
        userCredential = await signInWithEmailAndPassword(
          auth,
          email,
          password
        );
      }

      const user = userCredential.user;
      const name = user.displayName || user.email.split("@")[0];

      // Keep the existing Navbar login display working
      localStorage.setItem("nutricartUser", name);

      // Go to the homepage
      router.push("/");
    } catch (err) {
      console.error("Authentication error:", err);

      const messages = {
        "auth/email-already-in-use":
          "This email is already registered. Please login.",
        "auth/invalid-email":
          "Please enter a valid email address.",
        "auth/weak-password":
          "Password should contain at least 6 characters.",
        "auth/invalid-credential":
          "Incorrect email or password.",
        "auth/user-not-found":
          "No account found. Please sign up first.",
        "auth/wrong-password":
          "Incorrect password. Please try again.",
        "auth/too-many-requests":
          "Too many attempts. Please try again later.",
      };

      setError(
        messages[err.code] ||
          "Something went wrong. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-green-50 p-5">
      <div className="bg-white p-8 rounded-2xl shadow-lg w-full max-w-md">

        <h1 className="text-3xl font-bold text-green-700 text-center mb-2">
          Nutri-Cart
        </h1>

        <p className="text-gray-500 text-center mb-8">
          {isRegistering
            ? "Create your Nutri-Cart account."
            : "Welcome back! Please login."}
        </p>

        <form onSubmit={handleSubmit} className="space-y-6">

          <div>
            <label className="block mb-2 font-semibold text-gray-700">
              Email Address
            </label>

            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter your email"
              required
              className="w-full border border-gray-300 rounded-lg p-3 text-gray-800 bg-white outline-none focus:ring-2 focus:ring-green-500"
            />
          </div>

          <div>
            <label className="block mb-2 font-semibold text-gray-700">
              Password
            </label>

            <div className="flex border border-gray-300 rounded-lg overflow-hidden focus-within:ring-2 focus-within:ring-green-500">
              <input
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                required
                minLength={6}
                className="w-full p-3 text-gray-800 bg-white outline-none"
              />

              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="px-3 text-green-700 font-medium"
              >
                {showPassword ? "Hide" : "Show"}
              </button>
            </div>
          </div>

          {error && (
            <p className="text-red-600 text-sm text-center">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-green-600 text-white py-3 rounded-lg hover:bg-green-700 font-semibold disabled:opacity-60"
          >
            {loading
              ? "Please wait..."
              : isRegistering
              ? "Create Account"
              : "Login"}
          </button>

        </form>

        <p className="text-center text-gray-500 mt-6">
          {isRegistering
            ? "Already have an account? "
            : "Don't have an account? "}

          <button
            type="button"
            onClick={() => {
              setIsRegistering(!isRegistering);
              setError("");
            }}
            className="text-green-700 font-semibold hover:underline"
          >
            {isRegistering ? "Login" : "Sign up"}
          </button>
        </p>

        <div className="text-center mt-6">
          <Link href="/" className="text-green-700 hover:underline">
            ← Back to Home
          </Link>
        </div>

      </div>
    </div>
  );
}
