import { Router } from 'express';
import { registerUser, loginUser } from '../controllers/authController.js';
var router = Router();
router.post('/register', registerUser);
router.post('/login', loginUser);
export default router;
//# sourceMappingURL=authRoutes.js.map