import express from 'express';
const router = express.Router();
import { createOrder, getAllOrders } from '../controllers/orderController.js';

router.route('/').post(createOrder).get(getAllOrders);

export default router;
