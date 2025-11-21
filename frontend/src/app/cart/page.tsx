"use client";

import { useCartStore } from '../../store/cartStore';
import Link from "next/link";
import Image from "next/image"; // Image eklendi
import { useEffect, useState } from 'react'; // useState ve useEffect eklendi

function ClientCartContent() {
  const [items, setItems] = useState<any[]>([]);
  const [totalPrice, setTotalPrice] = useState(0);
  const cartState = useCartStore(); // Tüm store state'ini al

  const addToCart = cartState.addToCart;
  const removeFromCart = cartState.removeFromCart;
  const clearCart = cartState.clearCart;

  // Sadece istemci tarafında state'i güncelle
  useEffect(() => {
    setItems(cartState.items);
    setTotalPrice(cartState.totalPrice);
  }, [cartState.items, cartState.totalPrice]); // Bağımlılık dizisi eklendi

  if (items.length === 0) {
    return (
      <div className="min-h-screen bg-zinc-50 dark:bg-black p-8 flex flex-col items-center justify-center">
        <h1 className="text-3xl font-bold mb-4 text-gray-900 dark:text-zinc-50">Sepetiniz Boş</h1>
        <p className="text-lg text-gray-700 dark:text-gray-300 mb-6">Sepetinizde hiç ürün bulunmamaktadır.</p>
        <Link href="/" className="bg-blue-600 text-white py-2 px-6 rounded-md hover:bg-blue-700 transition-colors duration-200">
          Alışverişe Başla
        </Link>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-black p-8">
      <div className="max-w-4xl mx-auto bg-white dark:bg-zinc-900 shadow-lg rounded-lg overflow-hidden">
        <h1 className="text-3xl font-bold p-6 border-b border-gray-200 dark:border-gray-700 text-gray-900 dark:text-zinc-50">Sepetim</h1>
        <div className="p-6">
          {items.map((item) => (
            <div key={item._id} className="flex items-center justify-between border-b border-gray-200 dark:border-gray-700 py-4 last:border-b-0">
              <div className="flex items-center">
                <Image 
                  src={item.imageUrl || '/placeholder.jpg'} 
                  alt={item.name} 
                  width={80} 
                  height={80} 
                  className="w-20 h-20 object-cover rounded-md mr-4"
                />
                <div>
                  <h2 className="text-xl font-semibold text-gray-900 dark:text-zinc-50">{item.name}</h2>
                  <p className="text-gray-600 dark:text-gray-400">{item.price.toFixed(2)} TL</p>
                </div>
              </div>
              <div className="flex items-center space-x-4">
                <button
                  onClick={() => removeFromCart(item._id)}
                  className="bg-red-500 text-white py-1 px-3 rounded-md hover:bg-red-600 transition-colors duration-200"
                >
                  -
                </button>
                <span className="text-lg font-medium text-gray-900 dark:text-zinc-50">{item.quantity}</span>
                <button
                  onClick={() => addToCart(item)}
                  className="bg-green-500 text-white py-1 px-3 rounded-md hover:bg-green-600 transition-colors duration-200"
                >
                  +
                </button>
                <button
                  onClick={() => {
                    // Ürünü tamamen kaldırmak için quantity kadar removeFromCart çağır
                    for (let i = 0; i < item.quantity; i++) {
                      removeFromCart(item._id);
                    }
                  }}
                  className="ml-4 text-red-600 hover:text-red-800 transition-colors duration-200"
                >
                  Kaldır
                </button>
              </div>
            </div>
          ))}
        </div>
        <div className="p-6 border-t border-gray-200 dark:border-gray-700 flex justify-between items-center">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-zinc-50">Toplam: {totalPrice.toFixed(2)} TL</h2>
          <button
            onClick={clearCart}
            className="bg-gray-400 text-white py-2 px-4 rounded-md hover:bg-gray-500 transition-colors duration-200"
          >
            Sepeti Temizle
          </button>
        </div>
      </div>
    </div>
  );
}

export default function CartPage() {
  return (
    <ClientCartContent />
  );
}
