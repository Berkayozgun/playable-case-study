"use client";

import Link from "next/link";
import { useCartStore } from '../store/cartStore';
import { useAuthStore } from '../store/authStore';
import { useEffect, useState } from 'react'; // useState ve useEffect eklendi

function ClientHeaderContent() {
  const [totalItems, setTotalItems] = useState(0);
  const [totalPrice, setTotalPrice] = useState(0);
  const cartState = useCartStore(); // Tüm store state'ini al
  const { isAuthenticated, user, logout } = useAuthStore();

  // Sadece istemci tarafında state'i güncelle
  useEffect(() => {
    setTotalItems(cartState.items.reduce((sum, item) => sum + item.quantity, 0));
    setTotalPrice(cartState.totalPrice);
  }, [cartState.items, cartState.totalPrice]); // Bağımlılık dizisi eklendi

  return (
    <header className="bg-gray-800 text-white p-4 shadow-md">
      <nav className="container mx-auto flex justify-between items-center">
        <Link href="/" className="text-2xl font-bold hover:text-gray-300 transition-colors duration-200">
          E-Ticaret App
        </Link>
        <div className="flex items-center space-x-4">
          <Link href="/cart" className="flex items-center space-x-2 text-lg hover:text-gray-300 transition-colors duration-200">
            <span>🛒 Sepet</span>
            {totalItems > 0 && (
              <span className="bg-red-500 rounded-full px-2 py-1 text-xs font-bold">
                {totalItems}
              </span>
            )}
            {totalPrice > 0 && (
              <span className="text-lg ml-2">({totalPrice.toFixed(2)} TL)</span>
            )}
          </Link>

          {isAuthenticated ? (
            <>
              {user?.role === 'admin' && (
                <Link href="/admin" className="text-lg hover:text-gray-300 transition-colors duration-200">
                  Admin
                </Link>
              )}
              <Link href="/profile" className="text-lg hover:text-gray-300 transition-colors duration-200">
                Profil
              </Link>
              <button
                onClick={() => logout()}
                className="text-lg hover:text-gray-300 transition-colors duration-200"
              >
                Çıkış
              </button>
            </>
          ) : (
            <>
              <Link href="/login" className="text-lg hover:text-gray-300 transition-colors duration-200">
                Giriş
              </Link>
              <Link href="/register" className="text-lg hover:text-gray-300 transition-colors duration-200">
                Kayıt Ol
              </Link>
            </>
          )}
        </div>
      </nav>
    </header>
  );
}

// Bu kısım artık doğrudan `layout.tsx` tarafından çağrılacak.
// `HydrationZustand` wrapper'ına gerek kalmadı, çünkü `cartStore` artık kendi içinde client-side persist yapıyor.
export default function Header() {
  return <ClientHeaderContent />;
}
