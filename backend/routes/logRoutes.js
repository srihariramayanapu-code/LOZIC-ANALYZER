import express from 'express';
import multer from 'multer';
import { uploadAndAnalyzeLogs, getLogs } from '../controllers/logController.js';
import { authenticateToken } from '../middleware/authMiddleware.js';

const upload = multer({
  limits: { fileSize: 10 * 1024 * 1024 } // 10 MB limit
});

const router = express.Router();

router.post('/upload', authenticateToken, upload.single('logFile'), uploadAndAnalyzeLogs);
router.post('/analyze', authenticateToken, uploadAndAnalyzeLogs);
router.get('/', authenticateToken, getLogs);

export default router;
