"use client";

import Link from "next/link";
import { useCart } from "@/app/context/CartContext";

type Product = {
  id: number;
  title: string;
  price: number;
  image: string;
  category: string;
  description: string;
};

export default function ProductView({
  product,
}: {
  product: Product;
}) {
  const { addToCart } = useCart();

  return (
    <main className="p-8 max-w-6xl mx-auto">
      <div className="grid md:grid-cols-2 gap-12 items-center">

        <div className="flex justify-center">
          <div className="text-9xl">
            {product.image}
          </div>
        </div>

        <div>
          <h1 className="text-4xl font-bold">
            {product.title}
          </h1>

          <p className="text-2xl text-blue-600 font-bold mt-4">
            ₹{product.price}
          </p>

          <p className="mt-6 text-gray-600 text-lg">
            {product.description}
          </p>

          <p className="mt-4">
            <span className="font-semibold">Category:</span>{" "}
            {product.category}
          </p>

          <button
            onClick={() => {
              console.log("Button clicked");
              console.log(product);
              addToCart(product);
              alert("Product added to cart 🛒");
            }}
            className="mt-8 bg-black text-white px-8 py-3 rounded-lg hover:bg-gray-800 transition"
          >
            Add to Cart 🛒
          </button>

          <Link href="/products">
            <button className="mt-4 ml-4 border border-black px-8 py-3 rounded-lg hover:bg-gray-100 transition">
              Back
            </button>
          </Link>
        </div>

      </div>
    </main>
  );
}