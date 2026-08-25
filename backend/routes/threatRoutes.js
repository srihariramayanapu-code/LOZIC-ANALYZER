import express from 'express';
import { getThreats, getThreatById, updateThreatStatus } from '../controllers/threatController.js';
import { authenticateToken } from '../middleware/authMiddleware.js';
import { authorizeRoles } from '../middleware/roleMiddleware.js';

const router = express.Router();

router.get('/', authenticateToken, getThreats);
router.get('/:id', authenticateToken, getThreatById);
router.put('/:id/status', authenticateToken, authorizeRoles('Admin', 'Security Analyst'), updateThreatStatus);

export default router;
