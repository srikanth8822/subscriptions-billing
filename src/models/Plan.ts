import mongoose, { Schema, Document } from 'mongoose';

export interface IPlan extends Document {
  name: string;
  monthlyQuota: number;
  extraChargePerUnit: number;
}

const PlanSchema: Schema = new Schema({
  name: { type: String, required: true },
  monthlyQuota: { type: Number, required: true },
  extraChargePerUnit: { type: Number, required: true }
});

export default mongoose.model<IPlan>('Plan', PlanSchema);