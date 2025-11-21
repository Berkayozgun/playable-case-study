import { Router } from 'express';
import { getDashboardStats } from '../controllers/adminController.js';
var router = Router();
router.get('/dashboard', getDashboardStats);
export default router;
//# sourceMappingURL=adminRoutes.js.map