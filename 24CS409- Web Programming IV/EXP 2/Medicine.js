import mongoose from 'mongoose';
const schema = new mongoose.Schema({
  medicineName: { type: String, required: true, trim: true }, brandName: { type: String, trim: true, default: '' }, genericName: { type: String, trim: true }, category: { type: String, trim: true }, manufacturer: { type: String, trim: true, default: '' }, strength: { type: String, trim: true, default: '' },
  dosageForm: { type: String, enum: ['tablet','capsule','syrup','injection','ointment','drops','inhaler','powder','other'], required: true }, barcode: { type: String, trim: true, unique: true, sparse: true }, requiresPrescription: { type: Boolean, default: false }, scheduleType: { type: String, enum: ['none','H','H1','X'], default: 'none' }, hsnCode: { type: String, trim: true }, gstRatePercent: { type: Number, enum: [0,5,12,18], default: 12 }, createdBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true }, isActive: { type: Boolean, default: true },
}, { timestamps: true });
schema.index({ medicineName: 'text', brandName: 'text', genericName: 'text' });
schema.index({ medicineName: 1, brandName: 1, strength: 1, dosageForm: 1, manufacturer: 1 }, { unique: true, collation: { locale: 'en', strength: 2 } });
export default mongoose.model('Medicine', schema);
