import mongoose from 'mongoose';

const threatSchema = new mongoose.Schema({
  threatId: { type: String, required: true, unique: true },
  type: { type: String, required: true },
  severity: { type: String, enum: ['CRITICAL', 'HIGH', 'MEDIUM', 'LOW', 'SAFE'], required: true },
  riskScore: { type: Number, required: true },
  sourceIP: { type: String, required: true },
  destinationIP: { type: String, required: true },
  sourcePort: { type: Number },
  destinationPort: { type: Number },
  device: { type: String, required: true },
  protocol: { type: String, default: 'Modbus' },
  timestamp: { type: Date, default: Date.now },
  detectionRule: { type: String, required: true },
  occurrences: { type: Number, default: 1 },
  rawLog: { type: String, required: true },
  recommendation: { type: String, required: true },
  status: { type: String, enum: ['Active', 'Investigating', 'Mitigated', 'Dismissed'], default: 'Active' }
});

export const Threat = mongoose.models.Threat || mongoose.model('Threat', threatSchema);
