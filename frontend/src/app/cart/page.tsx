"use client";

import { useCartStore } from '../../store/cartStore';
import Link from "next/link";
import Image from "next/image"; // Image eklendi
import { useEffect, useState } from 'react'; // useState ve useEffect eklendi
import { useRouter } from 'next/navigation'; // useRouter eklendi

const BASE_URL = (process.env.NEXT_PUBLIC_BACKEND_URL || 'http://localhost:5002').replace(/\/$/, '');

function ClientCartContent() {
  const [items, setItems] = useState<any[]>([]);
  const [totalPrice, setTotalPrice] = useState(0);
  const cartStoreState = useCartStore(); // Tüm store state'ini al

  const [shippingAddress, setShippingAddress] = useState({
    street: '',
    city: '',
    postalCode: '',
    country: '',
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');

  const router = useRouter();

  // Sadece istemci tarafında state'i güncelle
  useEffect(() => {
    setItems(cartStoreState.items);
    setTotalPrice(cartStoreState.totalPrice);
  }, [cartStoreState.items, cartStoreState.totalPrice]); // Bağımlılık dizisi eklendi

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;
    setShippingAddress((prevAddress) => ({
      ...prevAddress,
      [name]: value,
    }));
  };

  const placeOrderHandler = async () => {
    setError('');
    if (!shippingAddress.street || !shippingAddress.city || !shippingAddress.postalCode || !shippingAddress.country) {
      setError('Lütfen tüm adres bilgilerini doldurun.');
      return;
    }

    setLoading(true);
    try {
      const orderItems = items.map((item) => ({
        productId: item._id,
        quantity: item.quantity,
      }));

      const res = await fetch(`${BASE_URL}/api/orders`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('token')}`
        },
        body: JSON.stringify({
          orderItems,
          shippingAddress,
          totalPrice: totalPrice * 1.18 + 29.90, // Include tax and shipping
        }),
      });

      if (!res.ok) {
        const errorData = await res.json();
        throw new Error(errorData.message || 'Sipariş oluşturulamadı.');
      }

      const data = await res.json();
      console.log('Sipariş başarıyla oluşturuldu:', data);
      cartStoreState.clearCart(); // Sepeti temizle
      router.push('/'); // Sipariş sonrası ana sayfaya yönlendir
    } catch (err: any) {
      setError(err.message || 'Sipariş oluşturulurken bir hata oluştu.');
    } finally {
      setLoading(false);
    }
  };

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
                  onClick={() => cartStoreState.removeFromCart(item._id)}
                  className="bg-red-500 text-white py-1 px-3 rounded-md hover:bg-red-600 transition-colors duration-200"
                >
                  -
                </button>
                <span className="text-lg font-medium text-gray-900 dark:text-zinc-50">{item.quantity}</span>
                <button
                  onClick={() => cartStoreState.addToCart(item)}
                  className="bg-green-500 text-white py-1 px-3 rounded-md hover:bg-green-600 transition-colors duration-200"
                >
                  +
                </button>
                <button
                  onClick={() => {
                    for (let i = 0; i < item.quantity; i++) {
                      cartStoreState.removeFromCart(item._id);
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
        <div className="p-6 border-t border-gray-200 dark:border-gray-700">
          {/* Price Breakdown */}
          <div className="space-y-2 mb-4">
            <div className="flex justify-between text-gray-700 dark:text-gray-300">
              <span>Ara Toplam:</span>
              <span>{totalPrice.toFixed(2)} TL</span>
            </div>
            <div className="flex justify-between text-gray-700 dark:text-gray-300">
              <span>KDV (%18):</span>
              <span>{(totalPrice * 0.18).toFixed(2)} TL</span>
            </div>
            <div className="flex justify-between text-gray-700 dark:text-gray-300">
              <span>Kargo:</span>
              <span>29.90 TL</span>
            </div>
            <div className="border-t border-gray-300 dark:border-gray-600 pt-2 mt-2">
              <div className="flex justify-between text-xl font-bold text-gray-900 dark:text-zinc-50">
                <span>Genel Toplam:</span>
                <span>{(totalPrice * 1.18 + 29.90).toFixed(2)} TL</span>
              </div>
            </div>
          </div>

          {/* Adres Formu */}
          <div className="mb-6">
            <h3 className="text-xl font-semibold mb-3 text-gray-900 dark:text-zinc-50">Kargo Adresi</h3>
            {error && <p className="text-red-500 mb-3">{error}</p>}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label htmlFor="street" className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                  Cadde/Sokak
                </label>
                <input
                  type="text"
                  id="street"
                  name="street"
                  value={shippingAddress.street}
                  onChange={handleInputChange}
                  className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 dark:bg-zinc-700 dark:border-zinc-600 dark:text-zinc-50"
                  required
                />
              </div>
              <div>
                <label htmlFor="city" className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                  Şehir
                </label>
                <input
                  type="text"
                  id="city"
                  name="city"
                  value={shippingAddress.city}
                  onChange={handleInputChange}
                  className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 dark:bg-zinc-700 dark:border-zinc-600 dark:text-zinc-50"
                  required
                />
              </div>
              <div>
                <label htmlFor="postalCode" className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                  Posta Kodu
                </label>
                <input
                  type="text"
                  id="postalCode"
                  name="postalCode"
                  value={shippingAddress.postalCode}
                  onChange={handleInputChange}
                  className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 dark:bg-zinc-700 dark:border-zinc-600 dark:text-zinc-50"
                  required
                />
              </div>
              <div>
                <label htmlFor="country" className="block text-sm font-medium text-gray-700 dark:text-gray-300">
                  Ülke
                </label>
                <input
                  type="text"
                  id="country"
                  name="country"
                  value={shippingAddress.country}
                  onChange={handleInputChange}
                  className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 dark:bg-zinc-700 dark:border-zinc-600 dark:text-zinc-50"
                  required
                />
              </div>
            </div>
          </div>

          <div className="flex justify-between items-center mt-6">
            <button
              onClick={cartStoreState.clearCart}
              className="bg-gray-400 text-white py-2 px-4 rounded-md hover:bg-gray-500 transition-colors duration-200"
            >
              Sepeti Temizle
            </button>
            <button
              onClick={placeOrderHandler}
              disabled={loading}
              className={`bg-indigo-600 text-white py-2 px-6 rounded-md hover:bg-indigo-700 transition-colors duration-200 ${loading ? 'opacity-50 cursor-not-allowed' : ''}`}
            >
              {loading ? 'Sipariş Oluşturuluyor...' : 'Siparişi Onayla'}
            </button>
          </div>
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
