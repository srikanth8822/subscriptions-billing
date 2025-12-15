import { Router } from 'express';
import { UsageController } from '../controllers/usageController';

const router = Router();

router.post('/usage', UsageController.recordUsage);
router.get('/users/:id/current-usage', UsageController.getCurrentUsage);
router.get('/users/:id/billing-summary', UsageController.getBillingSummary);

export default router;