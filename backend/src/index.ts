import express from 'express';
import dotenv from 'dotenv';
import mongoose from 'mongoose';
import cors from 'cors'; // cors eklendi
import productRoutes from './routes/productRoutes.js';
import orderRoutes from './routes/orderRoutes.js'; // orderRoutes eklendi
import adminRoutes from './routes/adminRoutes.js'; // adminRoutes eklendi
import authRoutes from './routes/authRoutes.js'; // authRoutes eklendi
import dashboardRoutes from './routes/dashboardRoutes.js'; // dashboardRoutes eklendi
import reviewRoutes from './routes/reviewRoutes.js'; // reviewRoutes eklendi
import categoryRoutes from './routes/categoryRoutes.js'; // categoryRoutes eklendi
import './models/User.js'; // User modelini kaydetmek için import edildi
import './models/Product.js'; // Product modelini kaydetmek için import edildi

dotenv.config();

const app = express();
const PORT = process.env.PORT || 5002; // Port çakışmasını önlemek için 5002'ye geçildi

app.use(express.json());
app.use(cors({ origin: (process.env.FRONTEND_URL || 'http://localhost:3000').replace(/\/$/, '') }));

console.log('------------------------------------------');
console.log('🚀 Backend Server Başlatılıyor...');
console.log('------------------------------------------');
// MONGO_URI'yi güvenlik nedeniyle artık doğrudan loglamıyorum, başarılı bağlantıda bilgi verilecektir.

// MongoDB bağlantısı
mongoose.connect(process.env.MONGO_URI as string)
  .then(() => {
    console.log('✅ MongoDB Bağlantısı Başarılı!');
    app.get('/', (req, res) => {
      res.send('Backend API v2 is running!');
    });

    app.use('/api/products', productRoutes);
    app.use('/api/orders', orderRoutes); // Order rotaları eklendi
    app.use('/api/admin', adminRoutes); // Admin routes eklendi
    app.use('/api/auth', authRoutes); // Auth routes eklendi
    app.use('/api/dashboard', dashboardRoutes); // Dashboard routes eklendi
    app.use('/api/reviews', reviewRoutes); // Review routes eklendi
    app.use('/api/categories', categoryRoutes); // Category routes eklendi

    app.listen(PORT, () => {
      console.log(`✅ Sunucu http://localhost:${PORT} adresinde çalışıyor`);
      console.log('------------------------------------------');
    });
  })
  .catch(err => {
    console.error('❌ MongoDB Bağlantı Hatası:');
    console.error(err.message || err);
    console.log('------------------------------------------');
    process.exit(1);
  });
