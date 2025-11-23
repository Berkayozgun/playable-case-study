# E-Commerce Platform - Playable Factory Case Study

Modern, kullanıcı dostu bir e-ticaret platformu. Müşteriler için ürün tarama, sepet yönetimi ve sipariş oluşturma; yöneticiler için ürün ve sipariş yönetimi özellikleri sunar.

## 🚀 Özellikler

### Müşteri Özellikleri
- ✅ Kullanıcı kayıt ve giriş sistemi
- ✅ Profil yönetimi ve sipariş geçmişi (gelişmiş UI ve dark mode uyumlu)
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
- ✅ Admin dashboard (istatistikler, satış trendi grafikleri, sipariş durumu grafikleri)
- ✅ Toplam satış, sipariş ve müşteri sayısı
- ✅ Son siparişler listesi
- ✅ Popüler ürünler
- ✅ Aylık satış trendi
- ✅ Ürün yönetimi (CRUD işlemleri)
- ✅ Sipariş listeleme
- ✅ Stok yönetimi (ürün eklerken, düzenlerken)

## 🛠️ Teknoloji Stack

### Frontend
- **Next.js 14** - React framework
- **TypeScript** - Type safety
- **Tailwind CSS** - Styling
- **Zustand** - State management
- **React Hooks** - Component logic
- **Chart.js & React-Chartjs-2** - Veri görselleştirme (Admin Dashboard)

### Backend
- **Node.js** - Runtime environment
- **Express.js** - Web framework
- **MongoDB** - Database
- **Mongoose** - ODM
- **JWT** - Authentication
- **bcryptjs** - Password hashing

## 📋 Gereksinimler

- **Node.js**: v18.0.0 veya üzeri
- **MongoDB**: v5.0 veya üzeri (Yerel kurulum veya MongoDB Atlas)
- **npm** veya **yarn**

## 🔧 Kurulum

### 1. Projeyi Klonlayın
```bash
git clone <repository-url>
cd playable-case-study # Kök dizin olarak projeyi klonladığınız isim
```

### 2. Backend Kurulumu

```bash
cd backend
npm install
```

`.env` dosyası oluşturun (örnek `env.example` dosyasını kullanabilirsiniz):
```env
MONGO_URI=mongodb://localhost:27017/ecommerce # veya MongoDB Atlas bağlantı string'iniz
JWT_SECRET=your_jwt_secret_key_here # Üretim ortamında güçlü ve rastgele bir anahtar kullanın
PORT=5000 # Render gibi platformlar bu değeri otomatik sağlar
FRONTEND_URL=http://localhost:3000 # Canlı ortamda Vercel URL'niz (sonda eğik çizgi olmadan)
```

### 3. Frontend Kurulumu

```bash
cd ../frontend
npm install
```

`.env.local` dosyası oluşturun (yalnızca yerel geliştirme için):
```env
NEXT_PUBLIC_BACKEND_URL=http://localhost:5002 # Yerel backend URL'si
```

## 🚀 Uygulamayı Çalıştırma

### Backend'i Başlatın
```bash
cd backend
npm run dev # Nodemon ile otomatik yeniden başlatma için
```
Backend, `PORT` ortam değişkeni ile belirlenen adreste çalışacaktır (yerelde `http://localhost:5000`).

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

### Backend Temel URL
`https://playable-case-backend.onrender.com` (Canlı ortam örneği)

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

### Categories
- `GET /api/categories` - Tüm kategorileri listele
- `POST /api/categories` - Yeni kategori oluştur (admin)
- `PUT /api/categories/:id` - Kategori güncelle (admin)
- `DELETE /api/categories/:id` - Kategori sil (admin)

### Reviews
- `GET /api/reviews/product/:productId` - Bir ürüne ait tüm yorumları listele
- `POST /api/reviews/product/:productId` - Ürüne yorum yap (korumalı)

## 🗄️ Veritabanı Seeding

Admin kullanıcısı oluşturmak için:

```bash
cd backend
npm run build
node dist/create-admin.js
```

Bu script:
- `admin@example.com` email'li admin kullanıcısı oluşturur
- Şifre: `admin123`

## 📦 Deployment

Frontend ve Backend ayrı ayrı deploy edilmiştir.

### Frontend Deployment (Vercel)
1. Projeyi GitHub reposuna push yapın.
2. [Vercel](https://vercel.com/) hesabınıza giriş yapın.
3. Yeni bir proje oluşturun ve GitHub deponuzu bağlayın.
4. **Root Directory** ayarını `frontend` olarak belirtin (eğer frontend kodunuz `frontend/` klasöründeyse).
5. Ortam Değişkenlerini (Environment Variables) ayarlayın:
   - **Key**: `NEXT_PUBLIC_BACKEND_URL`
   - **Value**: Canlı backend API'nizin URL'si (örneğin `https://playable-case-backend.onrender.com`). **URL'nin sonunda eğik çizgi (/) OLMADIĞINDAN emin olun.**
6. Projeyi deploy edin. Her push işleminde otomatik deploy tetiklenecektir.

### Backend Deployment (Render)
1. Projeyi GitHub reposuna push yapın.
2. [Render](https://render.com/) hesabınıza giriş yapın.
3. Yeni bir **Web Service** oluşturun ve GitHub deponuzu bağlayın.
4. **Root Directory** ayarını `backend` olarak belirtin (eğer backend kodunuz `backend/` klasöründeyse).
5. **Build Command**: `npm install`
6. **Start Command**: `npm start` (veya `node dist/index.js`)
7. Ortam Değişkenlerini (Environment Variables) ayarlayın:
   - **Key**: `MONGO_URI`
   - **Value**: MongoDB Atlas'tan aldığınız bağlantı dizesi (kullanıcı adı ve şifrenizle güncellediğinizden emin olun).
   - **Key**: `JWT_SECRET`
   - **Value**: Güçlü ve rastgele bir JWT gizli anahtarı.
   - **Key**: `FRONTEND_URL`
   - **Value**: Canlı frontend uygulamanızın URL'si (örneğin `https://playable-case-study.vercel.app`). **URL'nin sonunda eğik çizgi (/) OLMADIĞINDAN emin olun.**
8. MongoDB Atlas'ta **Network Access** kısmından Render IP adresine veya `0.0.0.0/0`'a erişim izni verdiğinizden emin olun.
9. Servisi deploy edin.

## 🎨 Özellikler ve Detaylar

### Stok Yönetimi
- Stokta olmayan ürünler müşterilerden otomatik gizlenir.
- Admin panelinde tüm ürünler görünür ve stok miktarı yönetilebilir.
- Sipariş oluşturulurken stok kontrolü yapılır ve yetersiz stok durumunda sipariş engellenir.

### Fiyatlandırma
- **Ara Toplam**: Ürünlerin toplam fiyatı.
- **KDV**: %18 (Ara Toplam üzerinden hesaplanır).
- **Kargo**: 29.90 TL (sabit).
- **Genel Toplam**: `(Ara Toplam × 1.18) + 29.90`

### Dashboard İstatistikleri (Admin)
- Toplam satış miktarı
- Toplam sipariş sayısı
- Toplam müşteri sayısı
- Son 5 sipariş
- En çok satan 5 ürün
- Son 6 aylık satış trendi grafiği
- Sipariş durumu dağılımı grafiği

### Profil Sayfası Geliştirmeleri
- Genel uygulama paternine uygun modern ve karanlık mod uyumlu tasarım.
- Kullanıcı bilgileri ve sipariş geçmişi bölümlerinde gelişmiş okunabilirlik ve estetik düzen.

## 🔒 Güvenlik

- JWT tabanlı authentication (kullanıcı ve admin rolleri için)
- Bcrypt ile şifre hashleme
- Role-based access control (admin/customer) ile yetkilendirme
- Protected routes (frontend ve backend) ile yetkisiz erişimin engellenmesi

## 📝 Proje Yapısı

```
playable-case/
├── backend/
│   ├── src/
│   │   ├── config/          # Veritabanı ve genel konfigürasyon
│   │   ├── controllers/     # İş mantığı ve request/response yönetimi
│   │   ├── models/          # Mongoose şemaları ve modelleri
│   │   ├── routes/          # API endpoint tanımları
│   │   ├── middleware/      # Kimlik doğrulama ve yetkilendirme middleware'leri
│   │   ├── services/        # İş mantığı servisleri
│   │   ├── types/           # TypeScript tip tanımları
│   │   ├── utils/           # Yardımcı fonksiyonlar
│   │   └── index.ts         # Ana uygulama giriş noktası
│   ├── dist/              # TypeScript derlenmiş çıktıları
│   ├── package.json       # Backend bağımlılıkları ve scriptleri
│   ├── tsconfig.json      # TypeScript konfigürasyonu
│   └── .env.example       # Ortam değişkenleri örnek dosyası
├── frontend/
│   ├── public/            # Statik dosyalar (resimler, ikonlar)
│   ├── src/
│   │   ├── app/           # Next.js sayfa ve layout dosyaları
│   │   ├── components/    # Yeniden kullanılabilir React bileşenleri
│   │   ├── services/      # Backend API ile iletişim servisleri
│   │   ├── store/         # Zustand global state yönetimi
│   │   ├── types/         # TypeScript özel tip tanımları
│   │   └── styles/        # Global stiller veya özel Tailwind konfigürasyonu
│   ├── package.json       # Frontend bağımlılıkları ve scriptleri
│   ├── next.config.ts     # Next.js konfigürasyonu
│   ├── tailwind.config.ts # Tailwind CSS konfigürasyonu
│   └── postcss.config.js  # PostCSS konfigürasyonu
└── README.md
```

## 🧪 Test

```bash
# Backend testleri (mocha, chai vb. ile yazılmışsa)
cd backend
npm test

# Frontend testleri (jest, react-testing-library vb. ile yazılmışsa)
cd frontend
npm test
```

## 📈 Gelecek Geliştirmeler (Bonus Özellikler)

- ✅ Dockerization (Projenin konteynerleştirilmesi)
- ✅ Canlı deployment (Vercel ve Render kullanılarak)
- [ ] Caching (Performans artışı için gerekli yerlerde önbellekleme)
- [ ] Order delivery simulation (Sipariş teslimat simülasyonu)
- [ ] Allowing customers to order without login (Müşterilerin girişi olmadan sipariş verebilmesi)
- [ ] Müşteri yönetimi (Admin panelinde daha detaylı müşteri listeleme ve detay görünümleri)
- [ ] Sipariş durumu güncelleme ve takibi
- [ ] Email/SMS bildirimleri
- [ ] Gelişmiş ödeme entegrasyonları (Stripe, PayPal vb.)
- [ ] Çoklu dil desteği

## 🤝 Katkıda Bulunma

1. Depoyu fork edin.
2. Yeni bir özellik dalı oluşturun (`git checkout -b feature/amazing-feature`).
3. Değişikliklerinizi commit edin (`git commit -m 'feat: Add amazing feature'`).
4. Dalınızı push edin (`git push origin feature/amazing-feature`).
5. Bir Pull Request açın.

## 📄 Lisans

Bu proje MIT lisansı altında lisanslanmıştır.

## 👨‍💻 Geliştirici

**Berkay Özgün**
- [GitHub Profiliniz](https://github.com/Berkayozgun)
- [LinkedIn Profiliniz](https://www.linkedin.com/in/berkayozgun/) # LinkedIn profilinizi buraya ekleyebilirsiniz

---

**Not**: Bu proje Playable Factory Software Engineer Case Study için geliştirilmiştir.
