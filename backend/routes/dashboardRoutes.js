import express from 'express';
import { getDashboardStatistics } from '../controllers/dashboardController.js';
import { authenticateToken } from '../middleware/authMiddleware.js';

const router = express.Router();

router.get('/statistics', authenticateToken, getDashboardStatistics);

export default router;
