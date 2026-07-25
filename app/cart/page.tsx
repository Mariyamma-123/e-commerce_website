"use client";

import { useCart } from "../context/CartContext";

export default function Cart() {
  const { cart, removeFromCart } = useCart();

  const total = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  return (
    <main className="p-8 max-w-5xl mx-auto">
      <h1 className="text-4xl font-bold mb-8">
        Your Cart 🛒
      </h1>

      {cart.length === 0 ? (
        <div className="border p-6 rounded-lg">
          <h2 className="text-2xl font-bold">
            Cart is Empty
          </h2>

          <p className="mt-3 text-gray-600">
            Add products to your cart and they will appear here.
          </p>
        </div>
      ) : (
        <>
          {cart.map((item) => (
            <div
              key={item.id}
              className="border rounded-lg p-6 mb-6 flex justify-between items-center"
            >
              <div>
                <div className="text-5xl">
                  {item.image}
                </div>

                <h2 className="text-2xl font-bold">
                  {item.title}
                </h2>

                <p>₹{item.price}</p>

                <p>Quantity: {item.quantity}</p>
              </div>

              <button
                onClick={() => removeFromCart(item.id)}
                className="bg-red-600 text-white px-4 py-2 rounded"
              >
                Remove
              </button>
            </div>
          ))}

          <h2 className="text-3xl font-bold text-right">
            Total: ₹{total}
          </h2>
        </>
      )}
    </main>
  );
}