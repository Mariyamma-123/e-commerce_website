"use client";

import { useState } from "react";
import Link from "next/link";
import Navbar from "@/components/Navbar";
import { products } from "@/app/data/products";
import { IoClose } from "react-icons/io5";
export default function Home() {
  const [search, setSearch] = useState("");

  const featuredProducts = products.slice(0, 4);

  const filteredProducts = products.filter((product) =>
    product.title.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <>
      <Navbar />

      <main className="px-6 md:px-16 py-6">

        {/* Search Bar */}
        <div className="flex justify-center mb-8">
  <div className="flex w-full max-w-xl">

    <input
      type="text"
      placeholder="Search products..."
      value={search}
      onChange={(e) => setSearch(e.target.value)}
      className="flex-1 px-5 py-3 border border-gray-300 rounded-l-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
    />

    {/* Clear Button */}
    {search && (
      <button
        onClick={() => setSearch("")}
        className="bg-gray-200 px-4 hover:bg-gray-300 transition"
        title="Clear Search"
      >
        <IoClose size={20} />
      </button>
    )}

    {/* Search Button */}
    <button className="bg-blue-600 text-white px-6 rounded-r-lg hover:bg-blue-700">
      Search
    </button>

  </div>
</div>
        {search.trim() ? (
          <>
            <h2 className="text-3xl font-bold text-center mb-10">
              Search Results
            </h2>

            {filteredProducts.length > 0 ? (
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                {filteredProducts.map((product) => (
                  <div
                    key={product.id}
                    className="border rounded-xl p-6 text-center shadow hover:shadow-xl transition"
                  >
                    <div className="text-6xl">{product.image}</div>

                    <h3 className="mt-4 text-xl font-semibold">
                      {product.title}
                    </h3>

                    <p className="text-blue-600 font-bold mt-2">
                      ₹{product.price}
                    </p>

                    <Link href={`/products/${product.id}`}>
                      <button className="mt-5 bg-black text-white px-5 py-2 rounded-lg hover:bg-gray-800 transition">
                        View Details
                      </button>
                    </Link>
                  </div>
                ))}
              </div>
            ) : (
              <h2 className="text-center text-red-500 text-2xl">
                No products found.
              </h2>
            )}
          </>
        ) : (
          <>
            {/* Hero Section */}
            <section className="text-center py-8">
              <h1 className="text-5xl md:text-6xl font-bold text-gray-900">
                Welcome to <span className="text-blue-600">ShopEasy</span> 🛒
              </h1>

              <p className="mt-6 text-lg text-gray-600 max-w-2xl mx-auto">
                Discover thousands of quality products at unbeatable prices.
                Shop smarter, faster, and easier.
              </p>

              <Link href="/products">
                <button className="mt-8 bg-blue-600 hover:bg-blue-700 text-white px-8 py-3 rounded-lg transition duration-300 shadow-lg">
                  Start Shopping
                </button>
              </Link>
            </section>

            {/* Categories */}
            <section className="mt-12">
              <h2 className="text-3xl font-bold text-center mb-8">
                Shop by Category
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

                <Link href="/products/category/Electronics">
                  <div className="bg-gray-100 p-8 rounded-xl text-center hover:shadow-xl hover:-translate-y-2 transition cursor-pointer">
                    <div className="text-5xl">📱</div>
                    <h3 className="text-xl font-semibold mt-4">
                      Electronics
                    </h3>
                  </div>
                </Link>

                <Link href="/products/category/Fashion">
                  <div className="bg-gray-100 p-8 rounded-xl text-center hover:shadow-xl hover:-translate-y-2 transition cursor-pointer">
                    <div className="text-5xl">👕</div>
                    <h3 className="text-xl font-semibold mt-4">
                      Fashion
                    </h3>
                  </div>
                </Link>

                <Link href="/products/category/Home">
                  <div className="bg-gray-100 p-8 rounded-xl text-center hover:shadow-xl hover:-translate-y-2 transition cursor-pointer">
                    <div className="text-5xl">🏠</div>
                    <h3 className="text-xl font-semibold mt-4">
                      Home
                    </h3>
                  </div>
                </Link>

              </div>
            </section>

            {/* Featured Products */}
            <section className="mt-20">
              <h2 className="text-3xl font-bold text-center mb-10">
                Featured Products
              </h2>

              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                {featuredProducts.map((product) => (
                  <div
                    key={product.id}
                    className="border rounded-xl p-6 text-center shadow hover:shadow-xl transition"
                  >
                    <div className="text-6xl">{product.image}</div>

                    <h3 className="mt-4 text-xl font-semibold">
                      {product.title}
                    </h3>

                    <p className="text-blue-600 font-bold mt-2">
                      ₹{product.price}
                    </p>

                    <Link href={`/products/${product.id}`}>
                      <button className="mt-5 bg-black text-white px-5 py-2 rounded-lg hover:bg-gray-800 transition">
                        View Details
                      </button>
                    </Link>
                  </div>
                ))}
              </div>
            </section>
          </>
        )}

      </main>
    </>
  );
}