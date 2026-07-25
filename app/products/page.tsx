"use client";

import { useState } from "react";
import Link from "next/link";
import { products } from "../data/products";
import { useWishlist } from "../context/WishlistContext";

export default function Products() {
  const [category, setCategory] = useState("All");
  const [price, setPrice] = useState("All");

 const { addToWishlist, removeFromWishlist, isInWishlist } = useWishlist();

  const filteredProducts = products.filter((product) => {
    const categoryMatch =
      category === "All" || product.category === category;

    const priceMatch =
      price === "All" ||
      (price === "Under500" && product.price < 500) ||
      (price === "500to1000" &&
        product.price >= 500 &&
        product.price <= 1000) ||
      (price === "Above1000" && product.price > 1000);

    return categoryMatch && priceMatch;
  });

  return (
    <main className="p-8">
      <h1 className="text-4xl font-bold text-center mb-10">
        {category === "All"
          ? "All Products 🛒"
          : `${category} Products 🛒`}
      </h1>

      {/* Filters */}
      <div className="flex flex-wrap justify-center gap-6 mb-10">
        <select
          value={category}
          onChange={(e) => setCategory(e.target.value)}
          className="border rounded-lg px-4 py-2"
        >
          <option value="All">All Categories</option>
          <option value="Electronics">Electronics</option>
          <option value="Fashion">Fashion</option>
          <option value="Home">Home</option>
        </select>

        <select
          value={price}
          onChange={(e) => setPrice(e.target.value)}
          className="border rounded-lg px-4 py-2"
        >
          <option value="All">All Prices</option>
          <option value="Under500">Under ₹500</option>
          <option value="500to1000">₹500 - ₹1000</option>
          <option value="Above1000">Above ₹1000</option>
        </select>
      </div>

      {/* Products */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {filteredProducts.length > 0 ? (
          filteredProducts.map((product) => (
            <div
              key={product.id}
              className="border rounded-xl p-6 shadow hover:shadow-xl transition text-center relative"
            >
              {/* Wishlist Button */}
              <button
  onClick={() => {
    if (isInWishlist(product.id)) {
      removeFromWishlist(product.id);
    } else {
      addToWishlist(product);
    }
  }}
  className="absolute top-4 right-4 text-2xl hover:scale-125 transition"
>
  {isInWishlist(product.id) ? "❤️" : "🤍"}
</button>

              {/* Product Image */}
              <div className="text-6xl">{product.image}</div>

              {/* Product Title */}
              <h2 className="text-xl font-bold mt-4">
                {product.title}
              </h2>

              {/* Product Price */}
              <p className="text-blue-600 font-bold mt-2">
                ₹{product.price}
              </p>

              {/* View Details */}
              <Link href={`/products/${product.id}`}>
                <button className="mt-5 bg-black text-white px-5 py-2 rounded hover:bg-gray-800">
                  View Details
                </button>
              </Link>
            </div>
          ))
        ) : (
          <p className="col-span-4 text-center text-red-500 text-xl">
            No products found.
          </p>
        )}
      </div>
    </main>
  );
}