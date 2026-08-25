import mongoose from 'mongoose';

const incidentSchema = new mongoose.Schema({
  incidentId: { type: String, required: true, unique: true },
  threatId: { type: String, required: true },
  title: { type: String, required: true },
  severity: { type: String, enum: ['CRITICAL', 'HIGH', 'MEDIUM', 'LOW'], required: true },
  status: { type: String, enum: ['New', 'Investigating', 'Contained', 'Resolved', 'False Positive'], default: 'New' },
  assignedTo: { type: String, default: 'Unassigned' },
  source: { type: String },
  target: { type: String },
  notes: [
    {
      author: String,
      text: String,
      time: { type: Date, default: Date.now }
    }
  ],
  createdAt: { type: Date, default: Date.now },
  resolvedAt: { type: Date }
});

export const Incident = mongoose.models.Incident || mongoose.model('Incident', incidentSchema);
