import { Router } from 'express';
import { AuthController } from './controllers/auth.js';
import { CalculationController } from './controllers/calculation.js';
import { authenticateToken } from './middleware/auth.js';

const router = Router();
const authController = new AuthController();
const calculationController = new CalculationController();

// Auth
router.post('/auth/register', authController.register);
router.post('/auth/login', authController.login);

// Calculations
router.get('/calculations', calculationController.getTrees);
router.post('/calculations', authenticateToken, calculationController.createRoot);
router.post('/calculations/:nodeId/operation', authenticateToken, calculationController.addOperation);

export default router;
