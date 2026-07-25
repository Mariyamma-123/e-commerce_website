import Link from "next/link";
import { products } from "@/app/data/products";

export default async function CategoryPage({
  params,
}: {
  params: Promise<{ category: string }>;
}) {
  const { category } = await params;

  const filteredProducts = products.filter(
    (product) => product.category === category
  );

  return (
    <main className="p-8">
      <h1 className="text-4xl font-bold text-center mb-10">
        {category} Products
      </h1>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {filteredProducts.map((product) => (
          <div
            key={product.id}
            className="border rounded-xl p-6 shadow hover:shadow-xl transition text-center"
          >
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
    </main>
  );
}