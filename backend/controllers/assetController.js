import { mockAssets } from '../services/mockStorage.js';
import { isDbConnected } from '../config/db.js';
import { Asset } from '../models/Asset.js';

export async function getAssets(req, res) {
  try {
    if (isDbConnected()) {
      const assets = await Asset.find();
      return res.json(assets);
    } else {
      return res.json(mockAssets);
    }
  } catch (err) {
    return res.status(500).json({ message: 'Failed to fetch industrial assets: ' + err.message });
  }
}

export async function getAssetById(req, res) {
  try {
    const { id } = req.params;
    if (isDbConnected()) {
      const asset = await Asset.findOne({ assetId: id });
      if (!asset) return res.status(404).json({ message: 'Asset record not found.' });
      return res.json(asset);
    } else {
      const asset = mockAssets.find(a => a.assetId === id);
      if (!asset) return res.status(404).json({ message: 'Asset record not found.' });
      return res.json(asset);
    }
  } catch (err) {
    return res.status(500).json({ message: 'Failed to fetch asset detail: ' + err.message });
  }
}

export async function updateAssetStatus(req, res) {
  try {
    const { id } = req.params;
    const { status, riskLevel } = req.body;

    if (isDbConnected()) {
      const updateData = {};
      if (status) updateData.status = status;
      if (riskLevel) updateData.riskLevel = riskLevel;
      updateData.lastActivity = new Date();

      const asset = await Asset.findOneAndUpdate({ assetId: id }, updateData, { new: true });
      if (!asset) return res.status(404).json({ message: 'Asset record not found.' });
      return res.json(asset);
    } else {
      const asset = mockAssets.find(a => a.assetId === id);
      if (!asset) return res.status(404).json({ message: 'Asset record not found.' });
      if (status) asset.status = status;
      if (riskLevel) asset.riskLevel = riskLevel;
      asset.lastActivity = new Date().toISOString();
      return res.json(asset);
    }
  } catch (err) {
    return res.status(500).json({ message: 'Failed to update asset: ' + err.message });
  }
}
