'use client';

import { useState } from 'react';
import { Product } from '../../../types';
import ImageGallery from '../../../components/ImageGallery';
import ProductReviews from '../../../components/ProductReviews';
import { useCartStore } from '../../../store/cartStore';
import { useRouter } from 'next/navigation';

interface ProductDetailClientProps {
    product: Product;
}

export default function ProductDetailClient({ product }: ProductDetailClientProps) {
    const [quantity, setQuantity] = useState(1);
    const addToCart = useCartStore((state) => state.addToCart);
    const router = useRouter();

    const handleAddToCart = () => {
        for (let i = 0; i < quantity; i++) {
            addToCart(product);
        }
        router.push('/cart');
    };

    // Prepare images array (use images if available, fallback to imageUrl)
    const productImages = product.images && product.images.length > 0
        ? product.images
        : product.imageUrl
            ? [product.imageUrl]
            : [];

    return (
        <div className="min-h-screen bg-zinc-50 dark:bg-black p-4 md:p-8">
            <div className="max-w-7xl mx-auto">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                    {/* Image Gallery */}
                    <div className="bg-white dark:bg-zinc-900 p-6 rounded-lg shadow-lg">
                        <ImageGallery images={productImages} productName={product.name} />
                    </div>

                    {/* Product Info */}
                    <div className="bg-white dark:bg-zinc-900 p-6 rounded-lg shadow-lg">
                        <h1 className="text-3xl md:text-4xl font-bold text-gray-900 dark:text-zinc-50 mb-4">
                            {product.name}
                        </h1>

                        {/* Rating */}
                        {product.rating !== undefined && product.rating > 0 && (
                            <div className="flex items-center mb-4">
                                <div className="flex items-center">
                                    {[...Array(5)].map((_, i) => (
                                        <span
                                            key={i}
                                            className={`text-xl ${i < Math.round(product.rating!)
                                                    ? 'text-yellow-400'
                                                    : 'text-gray-300 dark:text-gray-600'
                                                }`}
                                        >
                                            ★
                                        </span>
                                    ))}
                                </div>
                                <span className="ml-2 text-gray-600 dark:text-gray-400">
                                    {product.rating.toFixed(1)} ({product.numReviews || 0} değerlendirme)
                                </span>
                            </div>
                        )}

                        {/* Price */}
                        <p className="text-3xl font-bold text-indigo-600 dark:text-indigo-400 mb-6">
                            {product.price.toFixed(2)} TL
                        </p>

                        {/* Description */}
                        <div className="mb-6">
                            <h2 className="text-xl font-semibold text-gray-900 dark:text-zinc-50 mb-2">
                                Ürün Açıklaması
                            </h2>
                            <p className="text-gray-700 dark:text-gray-300 leading-relaxed">
                                {product.description}
                            </p>
                        </div>

                        {/* Specifications */}
                        <div className="mb-6 border-t border-gray-200 dark:border-zinc-700 pt-4">
                            <h2 className="text-xl font-semibold text-gray-900 dark:text-zinc-50 mb-3">
                                Ürün Özellikleri
                            </h2>
                            <div className="space-y-2">
                                <div className="flex justify-between">
                                    <span className="text-gray-600 dark:text-gray-400">Kategori:</span>
                                    <span className="font-medium text-gray-900 dark:text-zinc-50">
                                        {product.category}
                                    </span>
                                </div>
                                <div className="flex justify-between">
                                    <span className="text-gray-600 dark:text-gray-400">Stok Durumu:</span>
                                    <span
                                        className={`font-medium ${product.stock > 0
                                                ? 'text-green-600 dark:text-green-400'
                                                : 'text-red-600 dark:text-red-400'
                                            }`}
                                    >
                                        {product.stock > 0 ? `${product.stock} adet mevcut` : 'Stokta yok'}
                                    </span>
                                </div>
                            </div>
                        </div>

                        {/* Add to Cart */}
                        {product.stock > 0 && (
                            <div className="border-t border-gray-200 dark:border-zinc-700 pt-6">
                                <div className="flex items-center gap-4 mb-4">
                                    <label className="text-gray-700 dark:text-gray-300 font-medium">
                                        Adet:
                                    </label>
                                    <div className="flex items-center border border-gray-300 dark:border-zinc-700 rounded-md">
                                        <button
                                            onClick={() => setQuantity(Math.max(1, quantity - 1))}
                                            className="px-4 py-2 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-zinc-800"
                                        >
                                            -
                                        </button>
                                        <span className="px-6 py-2 text-gray-900 dark:text-zinc-50 font-medium">
                                            {quantity}
                                        </span>
                                        <button
                                            onClick={() => setQuantity(Math.min(product.stock, quantity + 1))}
                                            className="px-4 py-2 text-gray-700 dark:text-gray-300 hover:bg-gray-100 dark:hover:bg-zinc-800"
                                        >
                                            +
                                        </button>
                                    </div>
                                </div>

                                <button
                                    onClick={handleAddToCart}
                                    className="w-full bg-indigo-600 text-white py-3 px-6 rounded-lg font-semibold hover:bg-indigo-700 transition-colors duration-200"
                                >
                                    Sepete Ekle
                                </button>
                            </div>
                        )}
                    </div>
                </div>

                {/* Product Reviews Section */}
                <ProductReviews productId={product._id} />
            </div>
        </div>
    );
}
