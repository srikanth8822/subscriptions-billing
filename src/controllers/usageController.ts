import { Request, Response } from 'express';
import UsageRecord from '../models/UsageRecord';
import { BillingService } from '../services/billingService';

export class UsageController {
  static async recordUsage(req: Request, res: Response) {
    try {
      const { userId, action, usedUnits } = req.body;
      
      const usageRecord = new UsageRecord({
        userId,
        action,
        usedUnits
      });
      
      await usageRecord.save();
      res.status(201).json({ message: 'Usage recorded successfully', data: usageRecord });
    } catch (error) {
      res.status(500).json({ error: 'Failed to record usage' });
    }
  }

  static async getCurrentUsage(req: Request, res: Response) {
    try {
      const { id } = req.params;
      
      const totalUsage = await BillingService.getCurrentMonthUsage(id);
      const subscription = await BillingService.getUserSubscription(id);
      
      if (!subscription) {
        return res.status(404).json({ error: 'No active subscription found' });
      }
      
      const billing = BillingService.calculateBilling(totalUsage, subscription.planId);
      
      res.json({
        totalUnitsUsed: billing.totalUsage,
        remainingUnits: billing.remainingUnits,
        activePlan: {
          id: subscription.planId._id,
          name: subscription.planId.name,
          monthlyQuota: subscription.planId.monthlyQuota
        }
      });
    } catch (error) {
      res.status(500).json({ error: 'Failed to get current usage' });
    }
  }

  static async getBillingSummary(req: Request, res: Response) {
    try {
      const { id } = req.params;
      
      const totalUsage = await BillingService.getCurrentMonthUsage(id);
      const subscription = await BillingService.getUserSubscription(id);
      
      if (!subscription) {
        return res.status(404).json({ error: 'No active subscription found' });
      }
      
      const billing = BillingService.calculateBilling(totalUsage, subscription.planId);
      
      res.json({
        totalUsage: billing.totalUsage,
        planQuota: billing.planQuota,
        extraUnits: billing.extraUnits,
        extraCharges: billing.extraCharges,
        activePlan: {
          id: subscription.planId._id,
          name: subscription.planId.name,
          monthlyQuota: subscription.planId.monthlyQuota,
          extraChargePerUnit: subscription.planId.extraChargePerUnit
        }
      });
    } catch (error) {
      res.status(500).json({ error: 'Failed to get billing summary' });
    }
  }
}