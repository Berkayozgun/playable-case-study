import express from 'express';
var router = express.Router();
import { createOrder, getAllOrders } from '../controllers/orderController.js';
router.route('/').post(createOrder).get(getAllOrders);
export default router;
//# sourceMappingURL=orderRoutes.js.map