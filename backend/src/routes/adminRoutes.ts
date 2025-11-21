import { Router } from 'express';
import { getDashboardStats } from '../controllers/adminController.js';
import { bulkUpdateProducts, bulkDeleteProducts } from '../controllers/productController.js';
import { getAllCustomers, getCustomerOrders } from '../controllers/customerController.js';
import { protect } from '../middleware/authMiddleware.js';
import { admin } from '../middleware/adminMiddleware.js';

const router = Router();

router.get('/dashboard', protect, admin, getDashboardStats);
router.post('/products/bulk-update', protect, admin, bulkUpdateProducts);
router.post('/products/bulk-delete', protect, admin, bulkDeleteProducts);
router.get('/customers', protect, admin, getAllCustomers);
router.get('/customers/:customerId/orders', protect, admin, getCustomerOrders);

export default router;
