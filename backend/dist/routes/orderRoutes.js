import express from 'express';
var router = express.Router();
import { createOrder, getAllOrders, getMyOrders } from '../controllers/orderController.js';
import { protect } from '../middleware/authMiddleware.js';
import { admin } from '../middleware/adminMiddleware.js';
router.route('/').post(protect, createOrder).get(protect, admin, getAllOrders);
router.route('/myorders').get(protect, getMyOrders);
export default router;
//# sourceMappingURL=orderRoutes.js.map