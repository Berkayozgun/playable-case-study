import Link from "next/link";
import { Product } from '../types';

async function getProducts(): Promise<Product[]> {
  const res = await fetch('http://localhost:5000/api/products'); // Backend API adresinizi buraya yazın
  if (!res.ok) {
    throw new Error('Failed to fetch products');
  }
  return res.json();
}

export default async function Home() {
  const products = await getProducts();

  return (
    <div className="flex min-h-screen items-center justify-center bg-zinc-50 font-sans dark:bg-black">
      <main className="flex min-h-screen w-full max-w-3xl flex-col items-center justify-between py-32 px-16 bg-white dark:bg-black sm:items-start">
        <h1 className="text-3xl font-semibold leading-10 tracking-tight text-black dark:text-zinc-50 mb-8">
          Ürünler
        </h1>
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((product) => (
            <Link key={product._id} href={`/products/${product._id}`}>
              <div className="border p-4 rounded-lg shadow-lg cursor-pointer hover:shadow-xl transition-shadow duration-200">
                <img src={product.imageUrl} alt={product.name} className="w-full h-48 object-cover mb-4 rounded" />
                <h2 className="text-xl font-semibold">{product.name}</h2>
                <p className="text-gray-600 dark:text-gray-400">{product.description}</p>
                <p className="text-lg font-bold mt-2">{product.price} TL</p>
                <p className="text-sm text-gray-500">Stok: {product.stock}</p>
              </div>
            </Link>
          ))}
        </div>
      </main>
    </div>
  );
}
