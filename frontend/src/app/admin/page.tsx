"use client";

import { useState, useEffect } from 'react';
import Link from "next/link";
import Image from "next/image";
import AdminDashboard from '../../components/AdminDashboard'; // AdminDashboard import edildi

interface OrderItem {
  product: { _id: string; name: string; imageUrl: string };
  quantity: number;
  price: number;
}

interface ShippingAddress {
  street: string;
  city: string;
  postalCode: string;
  country: string;
}

interface Order {
  _id: string;
  user: { _id: string; name: string; email: string };
  items: OrderItem[];
  totalAmount: number;
  status: string;
  shippingAddress: ShippingAddress;
  createdAt: string;
}

export default function AdminOrdersPage() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchOrders = async () => {
      try {
        setLoading(true);
        const res = await fetch('http://localhost:5000/api/orders');
        if (!res.ok) {
          const errorText = await res.text();
          throw new Error(`Siparişler çekilemedi: ${res.status} - ${errorText}`);
        }
        const data = await res.json();
        setOrders(data);
      } catch (err: any) {
        setError(err.message || 'Siparişler yüklenirken bir hata oluştu.');
      } finally {
        setLoading(false);
      }
    };
    fetchOrders();
  }, []);

  if (loading) {
    return (
      <div className="min-h-screen bg-zinc-50 dark:bg-black p-8 flex items-center justify-center">
        <p className="text-xl text-gray-700 dark:text-gray-300">Siparişler yükleniyor...</p>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-zinc-50 dark:bg-black p-8 flex items-center justify-center">
        <p className="text-xl text-red-600">Hata: {error}</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-black p-8">
      <div className="max-w-7xl mx-auto bg-white dark:bg-zinc-900 shadow-lg rounded-lg overflow-hidden">
        <h1 className="text-3xl font-bold p-6 border-b border-gray-200 dark:border-gray-700 text-gray-900 dark:text-zinc-50">Admin Paneli - Tüm Siparişler</h1>

        <div className="p-6 border-b border-gray-200 dark:border-gray-700 flex justify-start gap-4">
          <Link href="/admin/products" className="bg-green-600 hover:bg-green-700 text-white font-bold py-2 px-4 rounded-md transition duration-300">
            Ürün Yönetimi
          </Link>
          {/* Diğer admin navigasyon linkleri buraya eklenebilir */}
        </div>

        <AdminDashboard /> {/* Dashboard komponenti buraya eklendi */}

        {orders.length === 0 ? (
          <div className="p-6 text-center text-gray-700 dark:text-gray-300">
            Henüz sipariş bulunmamaktadır.
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200 dark:divide-gray-700">
              <thead className="bg-gray-50 dark:bg-zinc-800">
                <tr>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Sipariş ID</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Kullanıcı</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Ürünler</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Toplam Tutar</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Durum</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Adres</th>
                  <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 dark:text-gray-400 uppercase tracking-wider">Tarih</th>
                </tr>
              </thead>
              <tbody className="bg-white dark:bg-zinc-900 divide-y divide-gray-200 dark:divide-gray-700">
                {orders.map((order) => (
                  <tr key={order._id}>
                    <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900 dark:text-zinc-50">{order._id}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700 dark:text-gray-300">
                      {order.user ? `${order.user.name} (${order.user.email})` : 'N/A'}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700 dark:text-gray-300">
                      {
                        order.items.map((item) => (
                          <div key={item.product._id} className="flex items-center mb-2 last:mb-0">
                            <div className="w-[50px] h-[50px] relative rounded-md mr-2 overflow-hidden"> {/* Resim için sabit boyutlu kapsayıcı */}
                              <Image
                                src={item.product.imageUrl || '/placeholder.jpg'}
                                alt={item.product.name}
                                fill={true} // Kapsayıcıyı doldurması için fill={true} kullanıldı
                                className="object-cover" // Resmin kapsayıcıya sığması için object-cover
                                loading="eager"
                                sizes="50px"
                              />
                            </div>
                            <span>{item.product.name} (x{item.quantity}) - {item.price.toFixed(2)} TL</span>
                          </div>
                        ))
                      }
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700 dark:text-gray-300">{order.totalAmount.toFixed(2)} TL</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700 dark:text-gray-300">{order.status}</td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700 dark:text-gray-300">
                      {`${order.shippingAddress.street}, ${order.shippingAddress.city}, ${order.shippingAddress.postalCode}, ${order.shippingAddress.country}`}
                    </td>
                    <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-700 dark:text-gray-300">
                      {new Date(order.createdAt).toLocaleDateString()}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </div>
  );
}
