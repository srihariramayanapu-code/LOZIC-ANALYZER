import express from 'express';
import { generateReport } from '../controllers/reportController.js';
import { authenticateToken } from '../middleware/authMiddleware.js';

const router = express.Router();

router.get('/', authenticateToken, generateReport);
router.post('/generate', authenticateToken, generateReport);

export default router;
