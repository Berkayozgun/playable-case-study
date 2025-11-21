"use client";

import Link from "next/link";
import Image from "next/image"; // Image eklendi
import { Product } from '../types';
import { useCartStore } from '../store/cartStore';

interface ProductListProps {
  products: Product[];
}

export default function ProductList({ products }: ProductListProps) {
  const addToCart = useCartStore((state) => state.addToCart);

  return (
    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {products.map((product) => (
        <div key={product._id} className="border p-4 rounded-lg shadow-lg cursor-pointer hover:shadow-xl transition-shadow duration-200 flex flex-col justify-between">
          <Link href={`/products/${product._id}`}>
            <div>
              {/* Image komponenti kullanıldı */}
              <Image
                src={product.imageUrl || '/placeholder.jpg'}
                alt={product.name}
                width={300} // Genişlik değerini belirleyin
                height={200} // Yükseklik değerini belirleyin
                className="w-full h-48 object-cover mb-4 rounded"
              />
              <h2 className="text-xl font-semibold">{product.name}</h2>
              <p className="text-gray-600 dark:text-gray-400">{product.description}</p>
              <p className="text-lg font-bold mt-2">{product.price} TL</p>
              <p className="text-sm text-gray-500">Stok: {product.stock}</p>
            </div>
          </Link>
          <button
            onClick={() => addToCart(product)}
            className="mt-4 w-full bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 transition-colors duration-200"
          >
            Sepete Ekle
          </button>
        </div>
      ))}
    </div>
  );
}
