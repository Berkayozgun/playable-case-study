'use client';

import { useState } from 'react';

interface FilterSidebarProps {
    onFilter: (filters: any) => void;
}

export default function FilterSidebar({ onFilter }: FilterSidebarProps) {
    const [category, setCategory] = useState('');
    const [minPrice, setMinPrice] = useState('');
    const [maxPrice, setMaxPrice] = useState('');
    const [rating, setRating] = useState('');

    const handleFilter = () => {
        onFilter({
            category,
            minPrice: minPrice ? Number(minPrice) : undefined,
            maxPrice: maxPrice ? Number(maxPrice) : undefined,
            rating: rating ? Number(rating) : undefined,
        });
    };

    const clearFilters = () => {
        setCategory('');
        setMinPrice('');
        setMaxPrice('');
        setRating('');
        onFilter({});
    };

    return (
        <div className="w-full md:w-64 bg-white dark:bg-zinc-900 p-4 rounded-lg shadow-md h-fit">
            <h2 className="text-xl font-bold mb-4 text-gray-900 dark:text-zinc-50">Filtrele</h2>

            {/* Kategori */}
            <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Kategori</label>
                <select
                    value={category}
                    onChange={(e) => setCategory(e.target.value)}
                    className="w-full p-2 border rounded-md dark:bg-zinc-800 dark:border-zinc-700 dark:text-white"
                >
                    <option value="">Tümü</option>
                    <option value="Electronics">Elektronik</option>
                    <option value="Clothing">Giyim</option>
                    <option value="Books">Kitap</option>
                    <option value="Home">Ev & Yaşam</option>
                </select>
            </div>

            {/* Fiyat Aralığı */}
            <div className="mb-4">
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Fiyat Aralığı</label>
                <div className="flex gap-2">
                    <input
                        type="number"
                        placeholder="Min"
                        value={minPrice}
                        onChange={(e) => setMinPrice(e.target.value)}
                        className="w-1/2 p-2 border rounded-md dark:bg-zinc-800 dark:border-zinc-700 dark:text-white"
                    />
                    <input
                        type="number"
                        placeholder="Max"
                        value={maxPrice}
                        onChange={(e) => setMaxPrice(e.target.value)}
                        className="w-1/2 p-2 border rounded-md dark:bg-zinc-800 dark:border-zinc-700 dark:text-white"
                    />
                </div>
            </div>

            {/* Puan */}
            <div className="mb-6">
                <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1">Minimum Puan</label>
                <select
                    value={rating}
                    onChange={(e) => setRating(e.target.value)}
                    className="w-full p-2 border rounded-md dark:bg-zinc-800 dark:border-zinc-700 dark:text-white"
                >
                    <option value="">Seçiniz</option>
                    <option value="4">4 Yıldız ve Üzeri</option>
                    <option value="3">3 Yıldız ve Üzeri</option>
                    <option value="2">2 Yıldız ve Üzeri</option>
                </select>
            </div>

            <div className="flex flex-col gap-2">
                <button
                    onClick={handleFilter}
                    className="w-full bg-indigo-600 text-white py-2 rounded-md hover:bg-indigo-700 transition-colors"
                >
                    Uygula
                </button>
                <button
                    onClick={clearFilters}
                    className="w-full bg-gray-200 text-gray-800 py-2 rounded-md hover:bg-gray-300 transition-colors dark:bg-zinc-700 dark:text-zinc-300 dark:hover:bg-zinc-600"
                >
                    Temizle
                </button>
            </div>
        </div>
    );
}
