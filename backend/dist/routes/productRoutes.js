import express from 'express';
var router = express.Router();
import { getProducts, getProductById } from '../controllers/productController.js';
router.route('/').get(getProducts);
router.route('/:id').get(getProductById);
export default router;
//# sourceMappingURL=productRoutes.js.map