import express from 'express';
import { getAssets, getAssetById, updateAssetStatus } from '../controllers/assetController.js';
import { authenticateToken } from '../middleware/authMiddleware.js';
import { authorizeRoles } from '../middleware/roleMiddleware.js';

const router = express.Router();

router.get('/', authenticateToken, getAssets);
router.get('/:id', authenticateToken, getAssetById);
router.put('/:id', authenticateToken, authorizeRoles('Admin', 'Security Analyst'), updateAssetStatus);

export default router;
