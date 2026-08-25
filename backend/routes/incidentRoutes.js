import express from 'express';
import { getIncidents, createIncident, updateIncident } from '../controllers/incidentController.js';
import { authenticateToken } from '../middleware/authMiddleware.js';
import { authorizeRoles } from '../middleware/roleMiddleware.js';

const router = express.Router();

router.get('/', authenticateToken, getIncidents);
router.post('/', authenticateToken, authorizeRoles('Admin', 'Security Analyst'), createIncident);
router.put('/:id', authenticateToken, authorizeRoles('Admin', 'Security Analyst'), updateIncident);

export default router;
