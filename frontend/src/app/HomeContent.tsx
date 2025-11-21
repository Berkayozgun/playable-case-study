'use client';

import { useEffect, useState } from 'react';
import { getProducts, ProductParams } from '../services/productService';
import ProductList from '../components/ProductList';
import FilterSidebar from '../components/FilterSidebar';
import FeaturedSections from '../components/FeaturedSections';
import { Product } from '../types';

export default function HomeContent() {
    const [products, setProducts] = useState<Product[]>([]);
    const [loading, setLoading] = useState(true);
    const [filters, setFilters] = useState<ProductParams>({});
    const [sort, setSort] = useState('newest');
    const [keyword, setKeyword] = useState('');
    const [page, setPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);
    const [showFilters, setShowFilters] = useState(false);

    const fetchProducts = async () => {
        setLoading(true);
        try {
            const data = await getProducts({ ...filters, sort, keyword, pageNumber: page });
            setProducts(data.products);
            setTotalPages(data.pages);
        } catch (error) {
            console.error('Ürünler yüklenirken hata:', error);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        fetchProducts();
    }, [filters, sort, page]);

    const handleFilterChange = (newFilters: any) => {
        setFilters(newFilters);
        setPage(1);
        setShowFilters(true);
    };

    const handleSearch = (e: React.FormEvent) => {
        e.preventDefault();
        setPage(1);
        setShowFilters(true);
        fetchProducts();
    };

    return (
        <div className="w-full max-w-7xl mx-auto px-4 py-8 space-y-12">
            {/* Featured Sections - Only show when no filters/search active */}
            {!showFilters && !keyword && Object.keys(filters).length === 0 && (
                <FeaturedSections />
            )}

            {/* Divider */}
            {!showFilters && !keyword && Object.keys(filters).length === 0 && (
                <div className="border-t border-gray-200 dark:border-zinc-700 my-8"></div>
            )}

            <div className="flex flex-col md:flex-row gap-8">
                {/* Sidebar */}
                <aside className="md:w-1/4">
                    <FilterSidebar onFilter={handleFilterChange} />
                </aside>

                {/* Main Content */}
                <main className="md:w-3/4">
                    {/* Search & Sort Bar */}
                    <div className="flex flex-col sm:flex-row justify-between items-center mb-6 gap-4 bg-white dark:bg-zinc-900 p-4 rounded-lg shadow-sm">
                        <form onSubmit={handleSearch} className="w-full sm:w-auto flex gap-2">
                            <input
                                type="text"
                                placeholder="Ürün ara..."
                                value={keyword}
                                onChange={(e) => setKeyword(e.target.value)}
                                className="border p-2 rounded-md w-full dark:bg-zinc-800 dark:border-zinc-700 dark:text-white"
                            />
                            <button type="submit" className="bg-indigo-600 text-white px-4 py-2 rounded-md hover:bg-indigo-700">
                                Ara
                            </button>
                        </form>

                        <div className="flex items-center gap-2 w-full sm:w-auto">
                            <label className="text-sm font-medium text-gray-700 dark:text-gray-300 whitespace-nowrap">Sırala:</label>
                            <select
                                value={sort}
                                onChange={(e) => setSort(e.target.value)}
                                className="border p-2 rounded-md w-full dark:bg-zinc-800 dark:border-zinc-700 dark:text-white"
                            >
                                <option value="newest">En Yeni</option>
                                <option value="price-asc">Fiyat (Artan)</option>
                                <option value="price-desc">Fiyat (Azalan)</option>
                                <option value="rating">Puan (Yüksek)</option>
                            </select>
                        </div>
                    </div>

                    {/* Product List */}
                    {loading ? (
                        <div className="flex justify-center items-center h-64">
                            <div className="animate-spin rounded-full h-12 w-12 border-t-2 border-b-2 border-indigo-600"></div>
                        </div>
                    ) : products.length > 0 ? (
                        <>
                            <ProductList products={products} />

                            {/* Pagination */}
                            {totalPages > 1 && (
                                <div className="flex justify-center mt-8 gap-2">
                                    <button
                                        disabled={page === 1}
                                        onClick={() => setPage(p => p - 1)}
                                        className="px-4 py-2 border rounded-md disabled:opacity-50 hover:bg-gray-100 dark:hover:bg-zinc-800 dark:border-zinc-700"
                                    >
                                        Önceki
                                    </button>
                                    <span className="px-4 py-2 flex items-center">
                                        Sayfa {page} / {totalPages}
                                    </span>
                                    <button
                                        disabled={page === totalPages}
                                        onClick={() => setPage(p => p + 1)}
                                        className="px-4 py-2 border rounded-md disabled:opacity-50 hover:bg-gray-100 dark:hover:bg-zinc-800 dark:border-zinc-700"
                                    >
                                        Sonraki
                                    </button>
                                </div>
                            )}
                        </>
                    ) : (
                        <div className="text-center py-12 bg-white dark:bg-zinc-900 rounded-lg">
                            <p className="text-gray-500 dark:text-gray-400 text-lg">Aradığınız kriterlere uygun ürün bulunamadı.</p>
                        </div>
                    )}
                </main>
            </div>
        </div>
    );
}
