'use client';

import { useState } from 'react';
import Image from 'next/image';

interface ImageGalleryProps {
    images: string[];
    productName: string;
}

export default function ImageGallery({ images, productName }: ImageGalleryProps) {
    const [selectedImage, setSelectedImage] = useState(0);

    if (!images || images.length === 0) {
        return (
            <div className="w-full h-96 bg-gray-200 dark:bg-zinc-800 flex items-center justify-center">
                <span className="text-gray-500">Resim bulunamadı</span>
            </div>
        );
    }

    return (
        <div className="space-y-4">
            {/* Main Image */}
            <div className="relative w-full h-96 md:h-[500px] bg-gray-100 dark:bg-zinc-800 rounded-lg overflow-hidden">
                <Image
                    src={images[selectedImage]}
                    alt={`${productName} - ${selectedImage + 1}`}
                    fill
                    className="object-contain"
                    priority
                />
            </div>

            {/* Thumbnail Gallery */}
            {images.length > 1 && (
                <div className="grid grid-cols-4 md:grid-cols-5 gap-2">
                    {images.map((image, index) => (
                        <button
                            key={index}
                            onClick={() => setSelectedImage(index)}
                            className={`relative h-20 md:h-24 rounded-lg overflow-hidden border-2 transition-all ${selectedImage === index
                                    ? 'border-indigo-600 ring-2 ring-indigo-600'
                                    : 'border-gray-300 dark:border-zinc-700 hover:border-indigo-400'
                                }`}
                        >
                            <Image
                                src={image}
                                alt={`${productName} thumbnail ${index + 1}`}
                                fill
                                className="object-cover"
                            />
                        </button>
                    ))}
                </div>
            )}
        </div>
    );
}
