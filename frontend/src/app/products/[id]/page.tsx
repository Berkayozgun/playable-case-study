import { Product } from '../../types';
import Image from "next/image"; // Image eklendi

interface ProductDetailPageProps {
  params: Promise<{ id: string }> | { id: string }; // params bir Promise olabilir
}

async function getProductById(id: string): Promise<Product> {
  try {
    const res = await fetch(`http://localhost:5000/api/products/${id}`);
    if (!res.ok) {
      const errorText = await res.text();
      console.error(`Ürün çekme hatası: ${res.status} - ${errorText}`);
      throw new Error(`Failed to fetch product: ${res.status} ${res.statusText}`);
    }
    return res.json();
  } catch (error) {
    console.error('Ağ veya diğer bir hata oluştu:', error);
    throw error; // Hatayı tekrar fırlat, Next.js hata sınırları yakalayabilir
  }
}

export default async function ProductDetailPage({ params: rawParams }: ProductDetailPageProps) {
  const params = await rawParams; // params'ı await et
  console.log("Detay sayfası çözülmüş params:", params); // Çözülmüş params nesnesini logla

  if (!params || !params.id) {
    console.error("Hata: Ürün ID'si eksik.");
    return (
      <div className="min-h-screen flex items-center justify-center bg-zinc-50 dark:bg-black p-8">
        <p className="text-xl text-red-600">Ürün ID'si bulunamadı.</p>
      </div>
    );
  }

  let product: Product | null = null;
  try {
    product = await getProductById(params.id);
  } catch (error) {
    console.error("Ürün detayları çekilirken hata oluştu:", error);
    return (
      <div className="min-h-screen flex items-center justify-center bg-zinc-50 dark:bg-black p-8">
        <p className="text-xl text-red-600">Ürün detayları yüklenirken bir hata oluştu.</p>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-zinc-50 dark:bg-black p-8">
        <p className="text-xl text-gray-700 dark:text-gray-300">Ürün bulunamadı.</p>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-zinc-50 dark:bg-black p-8">
      <div className="max-w-4xl mx-auto bg-white dark:bg-zinc-900 shadow-lg rounded-lg overflow-hidden flex flex-col md:flex-row">
        <div className="md:flex-shrink-0">
          {/* Image komponenti kullanıldı */}
          <Image
            src={product.imageUrl || '/placeholder.jpg'}
            alt={product.name}
            width={320} // md:w-80 -> 320px
            height={480} // Örnek bir yükseklik, ihtiyaca göre ayarlayın
            className="h-full w-full object-cover md:w-80"
          />
        </div>
        <div className="p-8 flex flex-col justify-between">
          <div>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-zinc-50 mb-2">{product.name}</h1>
            <p className="text-gray-700 dark:text-gray-300 text-lg mb-4">{product.description}</p>
            <p className="text-2xl font-semibold text-indigo-600 dark:text-indigo-400 mb-4">{product.price} TL</p>
          </div>
          <div className="flex items-center text-gray-600 dark:text-gray-400">
            <span className="mr-4">Kategori: {product.category}</span>
            <span>Stok: {product.stock}</span>
          </div>
        </div>
      </div>
    </div>
  );
}
