'use client';

import { useEffect, useState } from 'react';
import { getProducts, ProductParams } from '../services/productService';
import ProductList from '../components/ProductList';
import FilterSidebar from '../components/FilterSidebar';
import FeaturedSections from '../components/FeaturedSections';
import { Product } from '../types';
import { Search, SlidersHorizontal, Sparkles } from 'lucide-react';

export default function HomeContent() {
    const [products, setProducts] = useState<Product[]>([]);
    const [loading, setLoading] = useState(true);
    const [filters, setFilters] = useState<ProductParams>({});
    const [sort, setSort] = useState('newest');
    const [keyword, setKeyword] = useState('');
    const [page, setPage] = useState(1);
    const [totalPages, setTotalPages] = useState(1);
    const [showFilters, setShowFilters] = useState(false);
    const [mobileFiltersOpen, setMobileFiltersOpen] = useState(false);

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
        <div className="w-full">
            {/* Hero Section - Only show when no filters/search active */}
            {!showFilters && !keyword && Object.keys(filters).length === 0 && (
                <div className="relative overflow-hidden bg-gradient-to-br from-purple-900 via-pink-900 to-indigo-900 text-white">
                    {/* Animated background */}
                    <div className="absolute inset-0 opacity-20">
                        <div className="absolute top-0 -left-4 w-72 h-72 bg-purple-500 rounded-full mix-blend-multiply filter blur-xl animate-blob"></div>
                        <div className="absolute top-0 -right-4 w-72 h-72 bg-pink-500 rounded-full mix-blend-multiply filter blur-xl animate-blob animation-delay-2000"></div>
                        <div className="absolute -bottom-8 left-20 w-72 h-72 bg-indigo-500 rounded-full mix-blend-multiply filter blur-xl animate-blob animation-delay-4000"></div>
                    </div>

                    <div className="relative max-w-7xl mx-auto px-4 py-20 sm:py-32">
                        <div className="text-center space-y-6 fade-in">
                            <div className="flex items-center justify-center space-x-2 mb-4">
                                <Sparkles className="w-8 h-8 text-yellow-300 animate-pulse" />
                                <span className="text-yellow-300 font-semibold text-lg">Premium Alışveriş Deneyimi</span>
                            </div>
                            <h1 className="text-5xl sm:text-7xl font-bold">
                                <span className="block">Hayalinizdeki Ürünler</span>
                                <span className="block mt-2 bg-gradient-to-r from-yellow-300 via-pink-300 to-purple-300 bg-clip-text text-transparent">
                                    Bir Tık Uzağınızda
                                </span>
                            </h1>
                            <p className="text-xl sm:text-2xl text-purple-100 max-w-3xl mx-auto">
                                En kaliteli ürünleri en uygun fiyatlarla keşfedin. Güvenli alışveriş, hızlı teslimat.
                            </p>
                            <div className="flex flex-col sm:flex-row gap-4 justify-center items-center mt-8">
                                <button
                                    onClick={() => setShowFilters(true)}
                                    className="px-8 py-4 bg-white text-purple-900 rounded-full font-bold text-lg hover:shadow-2xl hover:shadow-white/50 transition-all duration-300 hover-lift"
                                >
                                    Alışverişe Başla
                                </button>
                                <button className="px-8 py-4 bg-white/10 backdrop-blur-sm text-white rounded-full font-bold text-lg border-2 border-white/30 hover:bg-white/20 transition-all duration-300">
                                    Kampanyaları Gör
                                </button>
                            </div>
                        </div>
                    </div>
                </div>
            )}

            <div className="max-w-7xl mx-auto px-4 py-8 space-y-12">
                {/* Featured Sections */}
                {!showFilters && !keyword && Object.keys(filters).length === 0 && (
                    <FeaturedSections />
                )}

                {/* Divider */}
                {!showFilters && !keyword && Object.keys(filters).length === 0 && (
                    <div className="relative">
                        <div className="absolute inset-0 flex items-center">
                            <div className="w-full border-t border-gray-300 dark:border-zinc-700"></div>
                        </div>
                        <div className="relative flex justify-center">
                            <span className="bg-zinc-50 dark:bg-black px-6 py-2 text-sm text-gray-500 dark:text-gray-400 rounded-full border border-gray-300 dark:border-zinc-700">
                                Tüm Ürünler
                            </span>
                        </div>
                    </div>
                )}

                <div className="flex flex-col lg:flex-row gap-8">
                    {/* Sidebar - Desktop */}
                    <aside className="hidden lg:block lg:w-1/4">
                        <div className="sticky top-24">
                            <FilterSidebar onFilter={handleFilterChange} />
                        </div>
                    </aside>

                    {/* Mobile Filter Button */}
                    <div className="lg:hidden">
                        <button
                            onClick={() => setMobileFiltersOpen(!mobileFiltersOpen)}
                            className="w-full flex items-center justify-center space-x-2 px-4 py-3 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all"
                        >
                            <SlidersHorizontal className="w-5 h-5" />
                            <span>Filtreler</span>
                        </button>
                        {mobileFiltersOpen && (
                            <div className="mt-4 fade-in">
                                <FilterSidebar onFilter={handleFilterChange} />
                            </div>
                        )}
                    </div>

                    {/* Main Content */}
                    <main className="lg:w-3/4">
                        {/* Search & Sort Bar */}
                        <div className="glass-dark rounded-2xl p-6 mb-8 shadow-xl">
                            <div className="flex flex-col sm:flex-row gap-4">
                                {/* Search */}
                                <form onSubmit={handleSearch} className="flex-1 relative">
                                    <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
                                    <input
                                        type="text"
                                        placeholder="Ürün ara..."
                                        value={keyword}
                                        onChange={(e) => setKeyword(e.target.value)}
                                        className="w-full pl-12 pr-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-purple-500 transition-all"
                                    />
                                    <button
                                        type="submit"
                                        className="absolute right-2 top-1/2 transform -translate-y-1/2 px-4 py-2 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-lg font-semibold hover:shadow-lg transition-all"
                                    >
                                        Ara
                                    </button>
                                </form>

                                {/* Sort */}
                                <select
                                    value={sort}
                                    onChange={(e) => setSort(e.target.value)}
                                    className="px-4 py-3 bg-white/10 border border-white/20 rounded-xl text-white focus:outline-none focus:ring-2 focus:ring-purple-500 transition-all cursor-pointer"
                                >
                                    <option value="newest" className="bg-gray-800">En Yeni</option>
                                    <option value="price-asc" className="bg-gray-800">Fiyat: Düşük - Yüksek</option>
                                    <option value="price-desc" className="bg-gray-800">Fiyat: Yüksek - Düşük</option>
                                    <option value="rating" className="bg-gray-800">En Yüksek Puan</option>
                                </select>
                            </div>
                        </div>

                        {/* Products */}
                        {loading ? (
                            <div className="flex justify-center items-center h-64">
                                <div className="relative">
                                    <div className="w-16 h-16 border-4 border-purple-200 border-t-purple-600 rounded-full animate-spin"></div>
                                    <div className="absolute inset-0 w-16 h-16 border-4 border-transparent border-t-pink-600 rounded-full animate-spin animation-delay-150"></div>
                                </div>
                            </div>
                        ) : (
                            <>
                                <ProductList products={products} />

                                {/* Pagination */}
                                {totalPages > 1 && (
                                    <div className="flex justify-center items-center space-x-2 mt-12">
                                        <button
                                            onClick={() => setPage(Math.max(1, page - 1))}
                                            disabled={page === 1}
                                            className={`px-6 py-3 rounded-xl font-semibold transition-all ${page === 1
                                                    ? 'bg-gray-300 dark:bg-zinc-800 text-gray-500 cursor-not-allowed'
                                                    : 'bg-gradient-to-r from-purple-600 to-pink-600 text-white hover:shadow-lg hover-lift'
                                                }`}
                                        >
                                            Önceki
                                        </button>
                                        <span className="px-6 py-3 bg-white dark:bg-zinc-900 rounded-xl font-semibold text-gray-700 dark:text-gray-300 shadow-md">
                                            {page} / {totalPages}
                                        </span>
                                        <button
                                            onClick={() => setPage(Math.min(totalPages, page + 1))}
                                            disabled={page === totalPages}
                                            className={`px-6 py-3 rounded-xl font-semibold transition-all ${page === totalPages
                                                    ? 'bg-gray-300 dark:bg-zinc-800 text-gray-500 cursor-not-allowed'
                                                    : 'bg-gradient-to-r from-purple-600 to-pink-600 text-white hover:shadow-lg hover-lift'
                                                }`}
                                        >
                                            Sonraki
                                        </button>
                                    </div>
                                )}
                            </>
                        )}
                    </main>
                </div>
            </div>
        </div>
    );
}

