import express from 'express';
const router = express.Router();
import { createOrder } from '../controllers/orderController.js';

router.route('/').post(createOrder);

export default router;
