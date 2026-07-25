import Link from "next/link";

export default function Navbar() {
  return (
    <nav className="bg-black text-white px-8 py-4 flex items-center shadow-md">

  <Link href="/">
    <h1 className="text-2xl font-bold">
      ShopEasy 🛒
    </h1>
  </Link>

  <div className="flex items-center gap-10 ml-auto">
    <Link href="/">Home</Link>
    <Link href="/products">Products</Link>
    <Link href="/cart">Cart</Link>
    <Link href="/wishlist">Wishlist</Link>

    <Link
      href="/login"
      className="bg-blue-600 px-5 py-2 rounded-lg hover:bg-blue-700"
    >
      Login
    </Link>
  </div>

</nav>
  );
}