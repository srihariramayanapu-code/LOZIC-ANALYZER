import { mockIncidents } from '../services/mockStorage.js';
import { isDbConnected } from '../config/db.js';
import { Incident } from '../models/Incident.js';

export async function getIncidents(req, res) {
  try {
    if (isDbConnected()) {
      const incidents = await Incident.find().sort({ createdAt: -1 });
      return res.json(incidents);
    } else {
      return res.json(mockIncidents);
    }
  } catch (err) {
    return res.status(500).json({ message: 'Failed to fetch incidents: ' + err.message });
  }
}

export async function createIncident(req, res) {
  try {
    const { threatId, title, severity, assignedTo, source, target, initialNote } = req.body;

    if (!title || !severity) {
      return res.status(400).json({ message: 'Title and severity are required.' });
    }

    const incidentId = `INC-${new Date().getFullYear()}-${Math.floor(100 + Math.random() * 900)}`;
    const newIncidentData = {
      incidentId,
      threatId: threatId || 'N/A',
      title,
      severity: severity.toUpperCase(),
      status: 'New',
      assignedTo: assignedTo || req.user.name || 'Security Analyst',
      source: source || 'Internal Network',
      target: target || 'Industrial Node',
      notes: initialNote ? [{ author: req.user.name || 'Analyst', text: initialNote, time: new Date().toISOString() }] : [],
      createdAt: new Date().toISOString(),
      resolvedAt: null
    };

    if (isDbConnected()) {
      const newInc = new Incident(newIncidentData);
      await newInc.save();
      return res.status(201).json(newInc);
    } else {
      mockIncidents.unshift(newIncidentData);
      return res.status(201).json(newIncidentData);
    }
  } catch (err) {
    return res.status(500).json({ message: 'Failed to create incident: ' + err.message });
  }
}

export async function updateIncident(req, res) {
  try {
    const { id } = req.params;
    const { status, assignedTo, severity, noteText } = req.body;

    if (isDbConnected()) {
      const inc = await Incident.findOne({ incidentId: id });
      if (!inc) return res.status(404).json({ message: 'Incident record not found.' });

      if (status) inc.status = status;
      if (assignedTo) inc.assignedTo = assignedTo;
      if (severity) inc.severity = severity;
      if (status === 'Resolved' && !inc.resolvedAt) inc.resolvedAt = new Date();

      if (noteText) {
        inc.notes.push({ author: req.user.name || 'Analyst', text: noteText, time: new Date() });
      }

      await inc.save();
      return res.json(inc);
    } else {
      const inc = mockIncidents.find(i => i.incidentId === id);
      if (!inc) return res.status(404).json({ message: 'Incident record not found.' });

      if (status) inc.status = status;
      if (assignedTo) inc.assignedTo = assignedTo;
      if (severity) inc.severity = severity;
      if (status === 'Resolved' && !inc.resolvedAt) inc.resolvedAt = new Date().toISOString();

      if (noteText) {
        inc.notes.push({ author: req.user.name || 'Analyst', text: noteText, time: new Date().toISOString() });
      }

      return res.json(inc);
    }
  } catch (err) {
    return res.status(500).json({ message: 'Failed to update incident: ' + err.message });
  }
}
