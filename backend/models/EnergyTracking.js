const mongoose = require('mongoose');

const energyTrackingSchema = new mongoose.Schema(
  {
    userId: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      required: true,
    },
    deviceName: {
      type: String,
      required: true,
    },
    energyConsumption: {
      type: Number,
      required: true, // in kWh
    },
    date: {
      type: Date,
      default: Date.now,
    },
    category: {
      type: String,
      enum: ['appliance', 'lighting', 'heating', 'cooling', 'other'],
      default: 'other',
    },
    notes: {
      type: String,
    },
    cost: {
      type: Number, // in currency units
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('EnergyTracking', energyTrackingSchema);
