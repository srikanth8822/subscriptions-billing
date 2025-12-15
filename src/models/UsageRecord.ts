import mongoose, { Schema, Document } from 'mongoose';

export interface IUsageRecord extends Document {
  userId: mongoose.Types.ObjectId;
  action: string;
  usedUnits: number;
  createdAt: Date;
}

const UsageRecordSchema: Schema = new Schema({
  userId: { type: Schema.Types.ObjectId, ref: 'User', required: true },
  action: { type: String, required: true },
  usedUnits: { type: Number, required: true },
  createdAt: { type: Date, default: Date.now }
});

export default mongoose.model<IUsageRecord>('UsageRecord', UsageRecordSchema);