"use client";

import Link from "next/link";
import { useWishlist } from "../context/WishlistContext";

export default function WishlistPage() {
  const { wishlist, removeFromWishlist } = useWishlist();

  return (
    <main className="p-8">
      <h1 className="text-4xl font-bold text-center mb-10">
        ❤️ My Wishlist
      </h1>

      {wishlist.length === 0 ? (
        <p className="text-center text-xl text-gray-500">
          Your wishlist is empty.
        </p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {wishlist.map((product: any) => (
            <div
              key={product.id}
              className="border rounded-xl p-6 shadow hover:shadow-xl transition text-center relative"
            >
              {/* Remove Button */}
              <button
                onClick={() => removeFromWishlist(product.id)}
                className="absolute top-4 right-4 text-2xl"
              >
                ❤️
              </button>

              <div className="text-6xl">{product.image}</div>

              <h2 className="text-xl font-bold mt-4">
                {product.title}
              </h2>

              <p className="text-blue-600 font-bold mt-2">
                ₹{product.price}
              </p>

              <Link href={`/products/${product.id}`}>
                <button className="mt-5 bg-black text-white px-5 py-2 rounded hover:bg-gray-800">
                  View Details
                </button>
              </Link>
            </div>
          ))}
        </div>
      )}
    </main>
  );
}