import mongoose from 'mongoose';

const assetSchema = new mongoose.Schema({
  assetId: { type: String, required: true, unique: true },
  name: { type: String, required: true },
  type: { type: String, required: true },
  ipAddress: { type: String, required: true },
  location: { type: String, required: true },
  status: { type: String, enum: ['Online', 'Offline', 'Warning', 'Compromised'], default: 'Online' },
  riskLevel: { type: String, enum: ['Critical', 'High', 'Medium', 'Low', 'Safe'], default: 'Low' },
  lastActivity: { type: Date, default: Date.now }
});

export const Asset = mongoose.models.Asset || mongoose.model('Asset', assetSchema);
