"use client";

import Link from "next/link";
import Image from "next/image";
import { Product } from '../types';
import { useCartStore } from '../store/cartStore';
import { ShoppingCart, Star, Package } from 'lucide-react';

interface ProductListProps {
  products: Product[];
}

export default function ProductList({ products }: ProductListProps) {
  const addToCart = useCartStore((state) => state.addToCart);

  return (
    <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
      {products.map((product, index) => (
        <div
          key={product._id}
          className="group relative bg-white dark:bg-zinc-900 rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 card-hover fade-in"
          style={{ animationDelay: `${index * 0.1}s` }}
        >
          {/* Gradient overlay on hover */}
          <div className="absolute inset-0 bg-gradient-to-br from-purple-600/0 to-pink-600/0 group-hover:from-purple-600/10 group-hover:to-pink-600/10 transition-all duration-500 z-10 pointer-events-none"></div>

          {/* Stock badge */}
          {product.stock < 10 && product.stock > 0 && (
            <div className="absolute top-4 right-4 z-20 bg-gradient-to-r from-yellow-500 to-orange-500 text-white px-3 py-1 rounded-full text-xs font-bold shadow-lg">
              Son {product.stock} adet!
            </div>
          )}
          {product.stock === 0 && (
            <div className="absolute top-4 right-4 z-20 bg-gradient-to-r from-red-500 to-pink-500 text-white px-3 py-1 rounded-full text-xs font-bold shadow-lg">
              Tükendi
            </div>
          )}

          <Link href={`/products/${product._id}`}>
            <div className="relative">
              {/* Image container with gradient border effect */}
              <div className="relative overflow-hidden bg-gradient-to-br from-purple-100 to-pink-100 dark:from-purple-900/20 dark:to-pink-900/20">
                <Image
                  src={product.imageUrl || '/placeholder.jpg'}
                  alt={product.name}
                  width={400}
                  height={300}
                  className="w-full h-64 object-cover transform group-hover:scale-110 transition-transform duration-700"
                />
                {/* Shimmer effect on hover */}
                <div className="absolute inset-0 shimmer opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
              </div>

              {/* Content */}
              <div className="p-5 space-y-3">
                {/* Category badge */}
                <div className="flex items-center justify-between">
                  <span className="inline-block px-3 py-1 text-xs font-semibold bg-gradient-to-r from-purple-500/10 to-pink-500/10 text-purple-700 dark:text-purple-300 rounded-full">
                    {product.category}
                  </span>
                  {/* Rating */}
                  {product.rating && product.rating > 0 && (
                    <div className="flex items-center space-x-1">
                      <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                      <span className="text-sm font-medium text-gray-700 dark:text-gray-300">
                        {product.rating.toFixed(1)}
                      </span>
                    </div>
                  )}
                </div>

                {/* Product name */}
                <h2 className="text-lg font-bold text-gray-900 dark:text-white line-clamp-2 group-hover:text-transparent group-hover:bg-clip-text group-hover:bg-gradient-to-r group-hover:from-purple-600 group-hover:to-pink-600 transition-all duration-300">
                  {product.name}
                </h2>

                {/* Description */}
                <p className="text-sm text-gray-600 dark:text-gray-400 line-clamp-2">
                  {product.description}
                </p>

                {/* Price and stock */}
                <div className="flex items-center justify-between pt-2">
                  <div>
                    <p className="text-2xl font-bold bg-gradient-to-r from-purple-600 to-pink-600 bg-clip-text text-transparent">
                      {product.price} TL
                    </p>
                    <div className="flex items-center space-x-1 text-xs text-gray-500 dark:text-gray-400 mt-1">
                      <Package className="w-3 h-3" />
                      <span>Stok: {product.stock}</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </Link>

          {/* Add to cart button */}
          <div className="px-5 pb-5">
            <button
              onClick={() => addToCart(product)}
              disabled={product.stock === 0}
              className={`w-full flex items-center justify-center space-x-2 py-3 px-4 rounded-xl font-semibold text-white transition-all duration-300 transform hover:scale-105 ${product.stock === 0
                  ? 'bg-gray-400 cursor-not-allowed'
                  : 'bg-gradient-to-r from-purple-600 to-pink-600 hover:shadow-lg hover:shadow-purple-500/50'
                }`}
            >
              <ShoppingCart className="w-5 h-5" />
              <span>{product.stock === 0 ? 'Stokta Yok' : 'Sepete Ekle'}</span>
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}
