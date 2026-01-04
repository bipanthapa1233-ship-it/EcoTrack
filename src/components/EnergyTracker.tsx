import React, { useState, useEffect, useCallback } from 'react';
import { FaPlus, FaTrash } from 'react-icons/fa';
import '../styles/EnergyTracker.css';

interface EnergyEntry {
  id: string;
  appliance: string;
  usage: number;
  date: string;
  notes: string;
}

const STORAGE_KEY = 'ecotrack_energy_entries';

const mockData: EnergyEntry[] = [
  {
    id: '1',
    appliance: 'Air Conditioner',
    usage: 45.5,
    date: '2024-12-22',
    notes: 'Cooling all day due to high temperature',
  },
  {
    id: '2',
    appliance: 'Refrigerator',
    usage: 24.0,
    date: '2024-12-22',
    notes: 'Normal operation',
  },
  {
    id: '3',
    appliance: 'Washing Machine',
    usage: 2.5,
    date: '2024-12-21',
    notes: 'Two cycles',
  },
];

const EnergyTracker: React.FC = () => {
  const [entries, setEntries] = useState<EnergyEntry[]>(() => {
    // Initialize state from localStorage
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        return Array.isArray(parsed) && parsed.length > 0 ? parsed : mockData;
      }
      return mockData;
    } catch (error) {
      console.error('Error loading from localStorage:', error);
      return mockData;
    }
  });

  // Save to localStorage whenever entries change
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(entries));
      console.log('Saved to localStorage:', entries);
    } catch (error) {
      console.error('Error saving to localStorage:', error);
    }
  }, [entries]);

  const [formData, setFormData] = useState({
    appliance: '',
    usage: '',
    date: new Date().toISOString().split('T')[0],
    notes: '',
  });

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleAddEntry = useCallback((e: React.FormEvent) => {
    e.preventDefault();
    if (formData.appliance && formData.usage) {
      const newEntry: EnergyEntry = {
        id: Date.now().toString(),
        appliance: formData.appliance,
        usage: parseFloat(formData.usage),
        date: formData.date,
        notes: formData.notes,
      };
      setEntries(prev => {
        const updated = [newEntry, ...prev];
        return updated;
      });
      setFormData({
        appliance: '',
        usage: '',
        date: new Date().toISOString().split('T')[0],
        notes: '',
      });
    }
  }, [formData]);

  const handleDeleteEntry = useCallback((id: string) => {
    setEntries(prev => {
      const updated = prev.filter(entry => entry.id !== id);
      return updated;
    });
  }, []);

  const totalUsage = entries.reduce((sum, entry) => sum + entry.usage, 0);

  return (
    <div className="energy-tracker">
      <div className="tracker-header">
        <h2>Energy Tracker</h2>
        <div className="total-usage">
          <span>Total Usage:</span>
          <strong>{totalUsage.toFixed(1)} kWh</strong>
        </div>
      </div>

      <div className="tracker-container">
        <div className="add-entry-section">
          <h3>Log Energy Usage</h3>
          <form className="entry-form" onSubmit={handleAddEntry}>
            <div className="form-group">
              <label htmlFor="appliance">Appliance</label>
              <select
                id="appliance"
                name="appliance"
                value={formData.appliance}
                onChange={handleInputChange}
                required
              >
                <option value="">Select an appliance</option>
                <option value="Air Conditioner">Air Conditioner</option>
                <option value="Refrigerator">Refrigerator</option>
                <option value="Washing Machine">Washing Machine</option>
                <option value="Water Heater">Water Heater</option>
                <option value="Dishwasher">Dishwasher</option>
                <option value="Oven">Oven</option>
                <option value="Lighting">Lighting</option>
                <option value="Other">Other</option>
              </select>
            </div>

            <div className="form-group">
              <label htmlFor="usage">Usage (kWh)</label>
              <input
                type="number"
                id="usage"
                name="usage"
                value={formData.usage}
                onChange={handleInputChange}
                placeholder="0.00"
                step="0.1"
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="date">Date</label>
              <input
                type="date"
                id="date"
                name="date"
                value={formData.date}
                onChange={handleInputChange}
                required
              />
            </div>

            <div className="form-group">
              <label htmlFor="notes">Notes</label>
              <textarea
                id="notes"
                name="notes"
                value={formData.notes}
                onChange={handleInputChange}
                placeholder="Add any notes about this usage..."
                rows={3}
              />
            </div>

            <button type="submit" className="btn-add-entry">
              <FaPlus /> Add Entry
            </button>
          </form>
        </div>

        <div className="entries-section">
          <h3>Recent Entries</h3>
          <div className="entries-list">
            {entries.length === 0 ? (
              <p className="no-entries">No entries yet. Start tracking your energy usage!</p>
            ) : (
              entries.map(entry => (
                <div key={entry.id} className="entry-card">
                  <div className="entry-info">
                    <div className="entry-header">
                      <h4>{entry.appliance}</h4>
                      <span className="entry-date">{entry.date}</span>
                    </div>
                    <div className="entry-details">
                      <span className="entry-usage">{entry.usage} kWh</span>
                      {entry.notes && <p className="entry-notes">{entry.notes}</p>}
                    </div>
                  </div>
                  <button
                    className="btn-delete"
                    onClick={() => handleDeleteEntry(entry.id)}
                    aria-label="Delete entry"
                  >
                    <FaTrash />
                  </button>
                </div>
              ))
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default EnergyTracker;
