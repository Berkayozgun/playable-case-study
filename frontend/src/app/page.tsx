import Link from "next/link";
import { Product } from '../types';
import ProductList from '../components/ProductList';

async function getProducts(): Promise<Product[]> {
  // fetch isteğini 1 saat (3600 saniye) boyunca önbelleğe al
  const res = await fetch('http://localhost:5000/api/products', { next: { revalidate: 3600 } });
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
        <ProductList products={products} />
      </main>
    </div>
  );
}
