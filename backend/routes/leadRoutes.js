import express from 'express';
import { createLead, getLeads, updateLeadStatus } from '../controllers/leadController.js';
import { protectAdmin } from '../middleware/authMiddleware.js';

const router = express.Router();

// Public route for lead submissions
router.post('/leads', createLead);

// Protected admin routes
router.get('/leads', protectAdmin, getLeads);
router.patch('/leads/:id/status', protectAdmin, updateLeadStatus);

export default router;
