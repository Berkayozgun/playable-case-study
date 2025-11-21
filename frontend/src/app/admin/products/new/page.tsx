"use client";

import ProductForm from '@/components/ProductForm';

export default function NewProductPage() {
  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-black p-8">
      <div className="max-w-xl mx-auto">
        <ProductForm />
      </div>
    </div>
  );
}
