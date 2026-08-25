import { mockThreats } from '../services/mockStorage.js';
import { isDbConnected } from '../config/db.js';
import { Threat } from '../models/Threat.js';

export async function getThreats(req, res) {
  try {
    if (isDbConnected()) {
      const threats = await Threat.find().sort({ timestamp: -1 });
      return res.json(threats);
    } else {
      return res.json(mockThreats);
    }
  } catch (err) {
    return res.status(500).json({ message: 'Failed to fetch threats: ' + err.message });
  }
}

export async function getThreatById(req, res) {
  try {
    const { id } = req.params;
    if (isDbConnected()) {
      const threat = await Threat.findOne({ threatId: id });
      if (!threat) return res.status(404).json({ message: 'Threat record not found.' });
      return res.json(threat);
    } else {
      const threat = mockThreats.find(t => t.threatId === id || t._id === id);
      if (!threat) return res.status(404).json({ message: 'Threat record not found.' });
      return res.json(threat);
    }
  } catch (err) {
    return res.status(500).json({ message: 'Failed to fetch threat detail: ' + err.message });
  }
}

export async function updateThreatStatus(req, res) {
  try {
    const { id } = req.params;
    const { status } = req.body;

    if (!['Active', 'Investigating', 'Mitigated', 'Dismissed'].includes(status)) {
      return res.status(400).json({ message: 'Invalid status value.' });
    }

    if (isDbConnected()) {
      const threat = await Threat.findOneAndUpdate({ threatId: id }, { status }, { new: true });
      if (!threat) return res.status(404).json({ message: 'Threat record not found.' });
      return res.json(threat);
    } else {
      const threat = mockThreats.find(t => t.threatId === id);
      if (!threat) return res.status(404).json({ message: 'Threat record not found.' });
      threat.status = status;
      return res.json(threat);
    }
  } catch (err) {
    return res.status(500).json({ message: 'Failed to update threat status: ' + err.message });
  }
}
