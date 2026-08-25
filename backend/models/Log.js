import mongoose from 'mongoose';

const logSchema = new mongoose.Schema({
  timestamp: { type: Date, default: Date.now },
  sourceIP: { type: String, required: true },
  destinationIP: { type: String, required: true },
  sourcePort: { type: Number, default: 50000 },
  destinationPort: { type: Number, default: 502 },
  device: { type: String, required: true },
  protocol: { type: String, default: 'Modbus' },
  event: { type: String, required: true },
  rawLog: { type: String, required: true },
  status: { type: String, default: 'Processed' }
});

export const Log = mongoose.models.Log || mongoose.model('Log', logSchema);
