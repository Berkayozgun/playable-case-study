import express from 'express';
import dotenv from 'dotenv';
import mongoose from 'mongoose';
import cors from 'cors'; // cors eklendi
import productRoutes from './routes/productRoutes.js';
import orderRoutes from './routes/orderRoutes.js'; // orderRoutes eklendi
import adminRoutes from './routes/adminRoutes.js'; // adminRoutes eklendi
import authRoutes from './routes/authRoutes.js'; // authRoutes eklendi
import './models/User.js'; // User modelini kaydetmek için import edildi
import './models/Product.js'; // Product modelini kaydetmek için import edildi
dotenv.config();
var app = express();
var PORT = process.env.PORT || 5000;
app.use(express.json());
app.use(cors({ origin: 'http://localhost:3000' })); // CORS middleware'i frontend adresine göre yapılandırıldı
console.log('------------------------------------------');
console.log('🚀 Backend Server Başlatılıyor...');
console.log('------------------------------------------');
// MONGO_URI'yi güvenlik nedeniyle artık doğrudan loglamıyorum, başarılı bağlantıda bilgi verilecektir.
// MongoDB bağlantısı
mongoose.connect(process.env.MONGO_URI)
    .then(function () {
    console.log('✅ MongoDB Bağlantısı Başarılı!');
    app.get('/', function (req, res) {
        res.send('Backend API is running!');
    });
    app.use('/api/products', productRoutes);
    app.use('/api/orders', orderRoutes); // Order rotaları eklendi
    app.use('/api/admin', adminRoutes); // Admin routes eklendi
    app.use('/api/auth', authRoutes); // Auth routes eklendi
    app.listen(PORT, function () {
        console.log("\u2705 Sunucu http://localhost:".concat(PORT, " adresinde \u00E7al\u0131\u015F\u0131yor"));
        console.log('------------------------------------------');
    });
})
    .catch(function (err) {
    console.error('❌ MongoDB Bağlantı Hatası:');
    console.error(err.message || err);
    console.log('------------------------------------------');
    process.exit(1);
});
//# sourceMappingURL=index.js.map