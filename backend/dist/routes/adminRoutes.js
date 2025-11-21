import { Router } from 'express';
import { getDashboardStats } from '../controllers/adminController.js';
import { protect } from '../middleware/authMiddleware.js';
import { admin } from '../middleware/adminMiddleware.js';
var router = Router();
router.get('/dashboard', protect, admin, getDashboardStats);
export default router;
//# sourceMappingURL=adminRoutes.js.map