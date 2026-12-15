import mongoose from 'mongoose';
import User from './User.js';
import { ROLES } from '../utils/constants.js';

const shopSchema = new mongoose.Schema({
  shopName: { type: String, required: true, trim: true },
  registrationNumber: { type: String, trim: true, unique: true, sparse: true },
  address: { line1: { type: String, trim: true }, line2: { type: String, trim: true }, city: { type: String, trim: true }, state: { type: String, trim: true }, pincode: { type: String, trim: true } },
  phone: { type: String, trim: true },
  ownerId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true, index: true },
  assignedAgents: { type: [{ type: mongoose.Schema.Types.ObjectId, ref: 'User' }], default: [] },
  settings: { verificationIntervalHours: { type: Number, default: 3 }, timezone: { type: String, default: 'Asia/Kolkata' } },
  isActive: { type: Boolean, default: true },
}, { timestamps: true });

shopSchema.pre('validate', async function () {
  if (!this.isModified('ownerId')) return;
  const owner = await User.findOne({ _id: this.ownerId, role: ROLES.OWNER, isActive: true });
  if (!owner) this.invalidate('ownerId', 'ownerId must reference an active owner');
});

export default mongoose.model('Shop', shopSchema);
