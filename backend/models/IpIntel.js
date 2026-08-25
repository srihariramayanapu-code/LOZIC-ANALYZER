import mongoose from 'mongoose';

const ipIntelSchema = new mongoose.Schema({
  ip: { type: String, required: true, unique: true },
  eventCount: { type: Number, default: 0 },
  threatTypes: [{ type: String }],
  firstSeen: { type: Date, default: Date.now },
  lastSeen: { type: Date, default: Date.now },
  riskScore: { type: Number, default: 0 },
  status: { type: String, enum: ['Active', 'Blocked', 'Whitelisted'], default: 'Active' }
});

export const IpIntel = mongoose.models.IpIntel || mongoose.model('IpIntel', ipIntelSchema);
