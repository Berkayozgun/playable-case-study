'use client';

import { useEffect, useState } from 'react';
import { getProducts } from '../services/productService';
import ProductList from './ProductList';
import { Product } from '../types';

export default function FeaturedSections() {
    const [topRated, setTopRated] = useState<Product[]>([]);
    const [newest, setNewest] = useState<Product[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const fetchFeatured = async () => {
            try {
                // Fetch top rated products
                const ratedData = await getProducts({ sort: 'rating', pageNumber: 1 });
                setTopRated(ratedData.products.slice(0, 4));

                // Fetch newest products
                const newestData = await getProducts({ sort: 'newest', pageNumber: 1 });
                setNewest(newestData.products.slice(0, 4));
            } catch (error) {
                console.error('Error fetching featured products:', error);
            } finally {
                setLoading(false);
            }
        };

        fetchFeatured();
    }, []);

    if (loading) {
        return (
            <div className="flex justify-center items-center h-64">
                <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-indigo-600"></div>
            </div>
        );
    }

    return (
        <div className="space-y-12">
            {/* Top Rated Section */}
            <section>
                <div className="flex items-center justify-between mb-6">
                    <h2 className="text-2xl font-bold text-gray-900 dark:text-zinc-50">
                        ⭐ En Çok Oylananlar
                    </h2>
                </div>
                <ProductList products={topRated} />
            </section>

            {/* Newest Section */}
            <section>
                <div className="flex items-center justify-between mb-6">
                    <h2 className="text-2xl font-bold text-gray-900 dark:text-zinc-50">
                        🆕 Yeni Ürünler
                    </h2>
                </div>
                <ProductList products={newest} />
            </section>
        </div>
    );
}
