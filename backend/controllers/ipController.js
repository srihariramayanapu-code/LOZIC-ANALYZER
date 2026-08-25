import { mockIpIntelligence } from '../services/mockStorage.js';
import { isDbConnected } from '../config/db.js';
import { IpIntel } from '../models/IpIntel.js';

export async function getIpIntelligence(req, res) {
  try {
    if (isDbConnected()) {
      const items = await IpIntel.find().sort({ riskScore: -1 });
      return res.json(items);
    } else {
      return res.json(mockIpIntelligence);
    }
  } catch (err) {
    return res.status(500).json({ message: 'Failed to fetch IP intelligence data: ' + err.message });
  }
}

export async function updateIpStatus(req, res) {
  try {
    const { ip } = req.params;
    const { status } = req.body;

    if (!['Active', 'Blocked', 'Whitelisted'].includes(status)) {
      return res.status(400).json({ message: 'Invalid status value. Must be Active, Blocked, or Whitelisted.' });
    }

    if (isDbConnected()) {
      const item = await IpIntel.findOneAndUpdate({ ip }, { status }, { new: true, upsert: true });
      return res.json(item);
    } else {
      let item = mockIpIntelligence.find(i => i.ip === ip);
      if (item) {
        item.status = status;
      } else {
        item = {
          ip,
          eventCount: 1,
          threatTypes: ['Manual Entry'],
          firstSeen: new Date().toISOString(),
          lastSeen: new Date().toISOString(),
          riskScore: status === 'Blocked' ? 85 : 0,
          status
        };
        mockIpIntelligence.push(item);
      }
      return res.json(item);
    }
  } catch (err) {
    return res.status(500).json({ message: 'Failed to update IP status: ' + err.message });
  }
}
