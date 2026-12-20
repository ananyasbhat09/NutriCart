
import { GoogleGenAI } from "@google/genai";
import { products } from "../../../data/products";

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY,
  httpOptions: {
    retryOptions: {
      attempts: 3,
      initialDelay: 2,
      maxDelay: 10,
      expBase: 2,
      jitter: 1,
      httpStatusCodes: [408, 429, 500, 502, 503, 504],
    },
  },
});

export async function POST(request) {
  try {
    const {
      message,
      history = [],
      cartIds = [],
    } = await request.json();

    // Validate user message
    if (
      typeof message !== "string" ||
      !message.trim() ||
      message.length > 2000
    ) {
      return Response.json(
        { error: "Please enter a valid message." },
        { status: 400 }
      );
    }

    if (!process.env.GEMINI_API_KEY) {
      return Response.json(
        { error: "Gemini API key is missing." },
        { status: 500 }
      );
    }

    // Prepare trusted product information
    const productContext = products.map((product) => ({
      id: product.id,
      name: product.name,
      category: product.category,
      price: product.price,
      unit: product.unit,
      calories: product.calories,
      protein: product.protein,
      carbs: product.carbs,
      fat: product.fat,
      fibre: product.fibre,
      sugar: product.sugar,
      health: product.health,
      description: product.description,
      recipes: product.recipes,
    }));

    // Match cart IDs with actual products
    const safeCartIds = Array.isArray(cartIds)
      ? cartIds
          .filter((id) => Number.isInteger(id))
          .slice(0, 100)
      : [];

    const cartProducts = safeCartIds
      .map((id) => products.find((product) => product.id === id))
      .filter(Boolean);

    const cartTotal = cartProducts.reduce(
      (total, product) => total + Number(product.price),
      0
    );

    const cartContext = {
      items: cartProducts.map((product) => ({
        name: product.name,
        price: product.price,
        unit: product.unit,
        nutrition: {
          calories: product.calories,
          protein: product.protein,
          carbs: product.carbs,
          fat: product.fat,
          fibre: product.fibre,
        },
        recipes: product.recipes,
      })),
      total: cartTotal,
      itemCount: cartProducts.length,
    };

    // Validate and limit conversation history
    const safeHistory = Array.isArray(history)
      ? history
          .filter(
            (item) =>
              ["user", "assistant"].includes(item.role) &&
              typeof item.text === "string"
          )
          .slice(-10)
      : [];

    const contents = [
      ...safeHistory.map((item) => ({
        role: item.role === "assistant" ? "model" : "user",
        parts: [{ text: item.text.slice(0, 2000) }],
      })),

      {
        role: "user",
        parts: [
          {
            text: `
USER QUESTION:
${message.trim()}

AVAILABLE NUTRICART PRODUCTS:
${JSON.stringify(productContext)}

CURRENT SHOPPING CART:
${JSON.stringify(cartContext)}

INSTRUCTIONS:

1. Answer product questions using the supplied product data.
2. Compare nutrition values accurately.
3. Nutrition values are per 100 g as represented in the catalogue.
4. Use the supplied recipes when suggesting recipes.
5. When suggesting recipes from the cart, identify which
   ingredients are available and which are missing.
6. For budget questions, recommend only catalogue products.
7. Use the supplied cart total and product prices.
8. Never invent product names, prices or nutrition values.
9. If information is unavailable, clearly say so.
10. Keep answers friendly, simple and easy to understand.

You are NutriAI, the grocery and nutrition assistant
inside NutriCart.
`,
          },
        ],
      },
    ];

    // Generate AI response
    const response = await ai.models.generateContent({
      model: "gemini-3.5-flash-lite",
      contents,
      config: {
        systemInstruction: `
          You are NutriAI, the personal grocery and nutrition
          assistant of NutriCart.

          Help users with:
          - Grocery products
          - Nutrition information
          - Product comparisons
          - Healthy recipe suggestions
          - Shopping cart recommendations
          - Budget-friendly grocery planning

          Be friendly and concise.
          Do not provide medical diagnoses.
          Do not invent nutritional facts or prices.
        `,
      },
    });

    return Response.json({
      reply:
        response.text ||
        "Sorry, I couldn't generate a response.",
    });

  } catch (error) {
    console.error("NutriAI API error:", error);

    if (error.status === 503) {
      return Response.json(
        {
          error:
            "NutriAI is temporarily busy. Please try again shortly.",
        },
        { status: 503 }
      );
    }

    return Response.json(
      {
        error:
          "Unable to contact NutriAI. Please try again.",
      },
      { status: error.status || 500 }
    );
  }
}
