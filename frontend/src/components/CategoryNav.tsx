'use client';

import Link from 'next/link';
import { useState } from 'react';

const categories = [
    { name: 'Elektronik', slug: 'Electronics', icon: '💻' },
    { name: 'Giyim', slug: 'Clothing', icon: '👕' },
    { name: 'Kitap', slug: 'Books', icon: '📚' },
    { name: 'Ev & Yaşam', slug: 'Home', icon: '🏠' },
];

export default function CategoryNav() {
    const [isOpen, setIsOpen] = useState(false);

    return (
        <div className="bg-white dark:bg-zinc-900 shadow-sm mb-8">
            <div className="max-w-7xl mx-auto px-4">
                {/* Mobile Toggle */}
                <button
                    onClick={() => setIsOpen(!isOpen)}
                    className="md:hidden w-full py-4 flex items-center justify-between text-gray-900 dark:text-zinc-50"
                >
                    <span className="font-medium">Kategoriler</span>
                    <span>{isOpen ? '▲' : '▼'}</span>
                </button>

                {/* Category List */}
                <div className={`${isOpen ? 'block' : 'hidden'} md:block`}>
                    <div className="flex flex-col md:flex-row md:items-center md:space-x-6 py-4">
                        <Link
                            href="/"
                            className="py-2 px-3 text-gray-700 dark:text-gray-300 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
                        >
                            🏠 Tüm Ürünler
                        </Link>
                        {categories.map((category) => (
                            <Link
                                key={category.slug}
                                href={`/?category=${category.slug}`}
                                className="py-2 px-3 text-gray-700 dark:text-gray-300 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors"
                            >
                                {category.icon} {category.name}
                            </Link>
                        ))}
                    </div>
                </div>
            </div>
        </div>
    );
}
