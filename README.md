# E-Commerce Platform - Playable Factory Case Study

Modern, kullanıcı dostu bir e-ticaret platformu. Müşteriler için ürün tarama, sepet yönetimi ve sipariş oluşturma; yöneticiler için ürün ve sipariş yönetimi özellikleri sunar.

## 🚀 Özellikler

### Müşteri Özellikleri
- ✅ Kullanıcı kayıt ve giriş sistemi
- ✅ Profil yönetimi ve sipariş geçmişi
- ✅ Kategori bazlı ürün listeleme
- ✅ Gelişmiş filtreleme (kategori, fiyat aralığı, puan)
- ✅ Sıralama (fiyat, puan, yenilik)
- ✅ Arama fonksiyonu
- ✅ Sayfalama (pagination)
- ✅ Ürün detay sayfası
- ✅ Sepet yönetimi
- ✅ Vergi ve kargo hesaplaması
- ✅ Checkout ve sipariş oluşturma
- ✅ Öne çıkan ürün bölümleri (En Çok Oylananlar, Yeni Ürünler)
- ✅ Stok kontrolü (stokta olmayan ürünler gizlenir)

### Admin Özellikleri
- ✅ Admin dashboard (istatistikler, grafikler)
- ✅ Toplam satış, sipariş ve müşteri sayısı
- ✅ Son siparişler listesi
- ✅ Popüler ürünler
- ✅ Aylık satış trendi
- ✅ Ürün yönetimi (CRUD işlemleri)
- ✅ Sipariş listeleme
- ✅ Stok yönetimi

## 🛠️ Teknoloji Stack

### Frontend
- **Next.js 14** - React framework
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling
- **Zustand** - State management
- **React Hooks** - Component logic

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** - Database
- **Mongoose** - ODM
- **JWT** - Authentication
- **bcryptjs** - Password hashing

## 📋 Gereksinimler

- **Node.js**: v18.0.0 veya üzeri
- **MongoDB**: v5.0 veya üzeri
- **npm** veya **yarn**

## 🔧 Kurulum

### 1. Projeyi Klonlayın
```bash
git clone <repository-url>
cd playable-case
```

### 2. Backend Kurulumu

```bash
cd backend
npm install
```

`.env` dosyası oluşturun:
```env
MONGO_URI=mongodb://localhost:27017/ecommerce
JWT_SECRET=your_jwt_secret_key_here
PORT=5002
```

### 3. Frontend Kurulumu

```bash
cd ../frontend
npm install
```

## 🚀 Uygulamayı Çalıştırma

### Backend'i Başlatın
```bash
cd backend
npm run dev
```
Backend `http://localhost:5002` adresinde çalışacaktır.

### Frontend'i Başlatın
```bash
cd frontend
npm run dev
```
Frontend `http://localhost:3000` adresinde çalışacaktır.

## 👤 Demo Kullanıcı Bilgileri

### Admin Hesabı
- **Email**: admin@example.com
- **Şifre**: admin123

### Müşteri Hesabı
Kayıt sayfasından yeni bir müşteri hesabı oluşturabilirsiniz.

## 📡 API Endpoints

### Authentication
- `POST /api/auth/register` - Yeni kullanıcı kaydı
- `POST /api/auth/login` - Kullanıcı girişi
- `GET /api/auth/profile` - Kullanıcı profili (korumalı)

### Products
- `GET /api/products` - Tüm ürünleri listele (filtreleme, sıralama, sayfalama destekli)
  - Query params: `category`, `minPrice`, `maxPrice`, `rating`, `sort`, `keyword`, `pageNumber`
- `GET /api/products/:id` - Ürün detayı
- `POST /api/products` - Yeni ürün oluştur (admin)
- `PUT /api/products/:id` - Ürün güncelle (admin)
- `DELETE /api/products/:id` - Ürün sil (admin)

### Orders
- `POST /api/orders` - Yeni sipariş oluştur (korumalı)
- `GET /api/orders` - Tüm siparişleri listele (admin)
- `GET /api/orders/myorders` - Kullanıcının siparişleri (korumalı)

### Dashboard (Admin)
- `GET /api/dashboard/stats` - Dashboard istatistikleri (admin)

## 🗄️ Veritabanı Seeding

Admin kullanıcısı oluşturmak için:

```bash
cd backend
node update-admin.cjs
```

Bu script:
- `admin@example.com` email'li admin kullanıcısı oluşturur
- Şifre: `admin123`

## 📦 Deployment

### Backend Deployment
1. MongoDB Atlas'ta bir cluster oluşturun
2. `MONGO_URI` environment variable'ını güncelleyin
3. `JWT_SECRET` için güçlü bir key oluşturun
4. Backend'i Heroku, Railway veya DigitalOcean'a deploy edin

### Frontend Deployment
1. Vercel veya Netlify kullanın
2. Environment variables'ı ayarlayın:
   - `NEXT_PUBLIC_API_URL`: Backend API URL'i

## 🎨 Özellikler ve Detaylar

### Stok Yönetimi
- Stokta olmayan ürünler müşterilerden otomatik gizlenir
- Admin panelinde tüm ürünler görünür
- Sipariş oluşturulurken stok kontrolü yapılır

### Fiyatlandırma
- Ara toplam: Ürünlerin toplam fiyatı
- KDV: %18
- Kargo: 29.90 TL (sabit)
- Genel Toplam: (Ara Toplam × 1.18) + 29.90

### Dashboard İstatistikleri
- Toplam satış miktarı
- Toplam sipariş sayısı
- Toplam müşteri sayısı
- Son 5 sipariş
- En çok satan 5 ürün
- Son 6 aylık satış trendi

## 🔒 Güvenlik

- JWT tabanlı authentication
- Bcrypt ile şifre hashleme
- Role-based access control (admin/customer)
- Protected routes (frontend ve backend)

## 📝 Proje Yapısı

```
playable-case/
├── backend/
│   ├── src/
│   │   ├── controllers/    # İş mantığı
│   │   ├── models/         # Mongoose modelleri
│   │   ├── routes/         # API routes
│   │   ├── middleware/     # Auth middleware
│   │   └── index.ts        # Entry point
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── app/           # Next.js pages
│   │   ├── components/    # React components
│   │   ├── services/      # API services
│   │   ├── store/         # Zustand stores
│   │   └── types/         # TypeScript types
│   └── package.json
└── README.md
```

## 🧪 Test

```bash
# Backend testleri
cd backend
npm test

# Frontend testleri
cd frontend
npm test
```

## 📈 Gelecek Geliştirmeler

- [ ] Ürün resim galerisi
- [ ] Müşteri yorumları ve puanlama sistemi
- [ ] Müşteri yönetimi (admin)
- [ ] Sipariş durumu güncelleme
- [ ] Email bildirimleri
- [ ] Ödeme entegrasyonu
- [ ] Çoklu dil desteği

## 🤝 Katkıda Bulunma

1. Fork edin
2. Feature branch oluşturun (`git checkout -b feature/amazing-feature`)
3. Commit edin (`git commit -m 'Add some amazing feature'`)
4. Push edin (`git push origin feature/amazing-feature`)
5. Pull Request açın

## 📄 Lisans

Bu proje MIT lisansı altında lisanslanmıştır.

## 👨‍💻 Geliştirici

**Berkay Özgün**

---

**Not**: Bu proje Playable Factory Software Engineer Case Study için geliştirilmiştir.
