import UsageRecord from '../models/UsageRecord';
import Subscription from '../models/Subscription';
import Plan from '../models/Plan';

export class BillingService {
  static async getCurrentMonthUsage(userId: string): Promise<number> {
    const now = new Date();
    const startOfMonth = new Date(now.getFullYear(), now.getMonth(), 1);
    const endOfMonth = new Date(now.getFullYear(), now.getMonth() + 1, 0, 23, 59, 59);

    const records = await UsageRecord.find({
      userId,
      createdAt: { $gte: startOfMonth, $lte: endOfMonth }
    });

    return records.reduce((total, record) => total + record.usedUnits, 0);
  }

  static async getUserSubscription(userId: string) {
    return await Subscription.findOne({ userId, isActive: true }).populate('planId');
  }

  static calculateBilling(totalUsage: number, plan: any) {
    const extraUnits = Math.max(0, totalUsage - plan.monthlyQuota);
    const extraCharges = parseFloat((extraUnits * plan.extraChargePerUnit).toFixed(2));
    
    return {
      totalUsage,
      planQuota: plan.monthlyQuota,
      extraUnits,
      extraCharges,
      remainingUnits: Math.max(0, plan.monthlyQuota - totalUsage)
    };
  }
}