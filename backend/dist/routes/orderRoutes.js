import express from 'express';
var router = express.Router();
import { createOrder } from '../controllers/orderController.js';
router.route('/').post(createOrder);
export default router;
//# sourceMappingURL=orderRoutes.js.map