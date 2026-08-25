import express from 'express';
import { getIpIntelligence, updateIpStatus } from '../controllers/ipController.js';
import { authenticateToken } from '../middleware/authMiddleware.js';
import { authorizeRoles } from '../middleware/roleMiddleware.js';

const router = express.Router();

router.get('/', authenticateToken, getIpIntelligence);
router.put('/:ip/status', authenticateToken, authorizeRoles('Admin', 'Security Analyst'), updateIpStatus);

export default router;
