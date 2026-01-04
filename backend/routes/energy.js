const express = require('express');
const router = express.Router();
const EnergyTracking = require('../models/EnergyTracking');
const auth = require('../middleware/auth');

// Add energy tracking record
router.post('/', auth, async (req, res) => {
  try {
    const { deviceName, energyConsumption, category, notes, cost } = req.body;

    const newRecord = new EnergyTracking({
      userId: req.userId,
      deviceName,
      energyConsumption,
      category,
      notes,
      cost,
    });

    await newRecord.save();
    res.status(201).json({
      message: 'Energy record added successfully',
      record: newRecord,
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Get all energy records for a user
router.get('/', auth, async (req, res) => {
  try {
    const records = await EnergyTracking.find({ userId: req.userId }).sort({
      date: -1,
    });
    res.json({ records });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Get energy stats for a user
router.get('/stats', auth, async (req, res) => {
  try {
    const { startDate, endDate } = req.query;

    const query = { userId: req.userId };
    if (startDate && endDate) {
      query.date = {
        $gte: new Date(startDate),
        $lte: new Date(endDate),
      };
    }

    const records = await EnergyTracking.find(query);

    const totalConsumption = records.reduce(
      (sum, record) => sum + record.energyConsumption,
      0
    );
    const totalCost = records.reduce((sum, record) => sum + (record.cost || 0), 0);
    const averageConsumption =
      records.length > 0 ? totalConsumption / records.length : 0;

    res.json({
      totalConsumption,
      totalCost,
      averageConsumption,
      recordCount: records.length,
    });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

// Delete energy record
router.delete('/:id', auth, async (req, res) => {
  try {
    const record = await EnergyTracking.findOneAndDelete({
      _id: req.params.id,
      userId: req.userId,
    });

    if (!record) {
      return res.status(404).json({ message: 'Record not found' });
    }

    res.json({ message: 'Record deleted successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
});

module.exports = router;
