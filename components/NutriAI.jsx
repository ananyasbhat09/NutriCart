
"use client";

import { useState } from "react";
import { useCart } from "../app/context/CreateContext";

export default function NutriAI() {
  const { cart } = useCart();

  const [isOpen, setIsOpen] = useState(false);

  const [messages, setMessages] = useState([
    {
      role: "assistant",
      text: "Hi! I'm NutriAI 🌿 Ask me about groceries, nutrition or recipes!"
    }
  ]);

  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  async function sendMessage(e) {
    e.preventDefault();

    const question = input.trim();

    if (!question || loading) return;

    // Keep previous conversation messages
    const previousMessages = messages.slice(1);

    setMessages((previous) => [
      ...previous,
      {
        role: "user",
        text: question
      }
    ]);

    setInput("");
    setLoading(true);

    try {
      const response = await fetch("/api/chat", {
        method: "POST",

        headers: {
          "Content-Type": "application/json"
        },

        body: JSON.stringify({
          message: question,

          history: previousMessages,

          // Send the IDs of products in the cart
          cartIds: cart.map((item) => Number(item.id))
        })
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.error || "Chat request failed"
        );
      }

      setMessages((previous) => [
        ...previous,
        {
          role: "assistant",
          text: data.reply
        }
      ]);

    } catch (error) {
      console.error("NutriAI error:", error);

      setMessages((previous) => [
        ...previous,
        {
          role: "assistant",
          text: error.message ||
            "Sorry! Something went wrong. Please try again."
        }
      ]);

    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="fixed bottom-5 right-5 z-50">

      {/* Chat Window */}
      {isOpen && (
        <div className="mb-3 flex h-[450px] w-[340px]
          flex-col overflow-hidden rounded-xl
          border border-green-700 bg-[#101a14]
          text-white shadow-xl">

          {/* Header */}
          <div className="flex items-center justify-between
            bg-[#A3E635] p-4 text-[#090e0c]">

            <div>
              <h2 className="font-bold">
                🌿 NutriAI
              </h2>

              <p className="text-xs">
                Your personal nutrition assistant
              </p>
            </div>

            <button
              onClick={() => setIsOpen(false)}
              aria-label="Close chatbot"
            >
              ✕
            </button>

          </div>

          {/* Messages */}
          <div className="flex-1 space-y-3 overflow-y-auto p-3">

            {messages.map((msg, index) => (
              <div
                key={index}
                className={`max-w-[90%] whitespace-pre-wrap
                  rounded-lg p-3 text-sm ${
                    msg.role === "user"
                      ? "ml-auto bg-green-800"
                      : "bg-[#26372b]"
                  }`}
              >
                {msg.text}
              </div>
            ))}

            {loading && (
              <p className="text-xs text-gray-400">
                NutriAI is thinking...
              </p>
            )}

          </div>

          {/* Input */}
          <form
            onSubmit={sendMessage}
            className="flex gap-2 border-t border-gray-700 p-3"
          >

            <input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask NutriAI..."
              disabled={loading}
              className="min-w-0 flex-1 rounded-lg
                bg-[#26372b] p-2 text-sm outline-none"
            />

            <button
              type="submit"
              disabled={loading || !input.trim()}
              className="rounded-lg bg-[#A3E635] px-3
                font-semibold text-[#090e0c]
                disabled:opacity-50"
            >
              Send
            </button>

          </form>

        </div>
      )}

      {/* Floating Button */}
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="ml-auto flex h-14 w-14 items-center
          justify-center rounded-full bg-[#A3E635]
          text-2xl text-[#090e0c] shadow-lg"
        aria-label="Open NutriAI assistant"
      >
        {isOpen ? "✕" : "💬"}
      </button>

    </div>
  );
}
