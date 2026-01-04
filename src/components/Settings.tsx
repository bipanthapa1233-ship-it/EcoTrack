import React, { useState } from 'react';
import { FaSave, FaUndo } from 'react-icons/fa';
import '../styles/Settings.css';

interface UserSettings {
  fullName: string;
  email: string;
  homeType: string;
  occupants: number;
  energyProvider: string;
  electricityRate: number;
  temperatureUnit: 'celsius' | 'fahrenheit';
  currency: string;
  notifications: boolean;
  goalReduction: number;
}

const Settings: React.FC = () => {
  const [settings, setSettings] = useState<UserSettings>({
    fullName: 'John Doe',
    email: 'john.doe@example.com',
    homeType: 'apartment',
    occupants: 3,
    energyProvider: 'Local Power Company',
    electricityRate: 0.12,
    temperatureUnit: 'fahrenheit',
    currency: 'USD',
    notifications: true,
    goalReduction: 15,
  });

  const [saved, setSaved] = useState(false);

  const handleInputChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>
  ) => {
    const { name, value, type } = e.target;
    setSettings(prev => ({
      ...prev,
      [name]:
        type === 'checkbox'
          ? (e.target as HTMLInputElement).checked
          : type === 'number'
          ? parseFloat(value)
          : value,
    }));
    setSaved(false);
  };

  const handleSave = () => {
    // In a real application, this would save to a backend
    localStorage.setItem('energyTrackerSettings', JSON.stringify(settings));
    setSaved(true);
    setTimeout(() => setSaved(false), 3000);
  };

  const handleReset = () => {
    setSettings({
      fullName: 'John Doe',
      email: 'john.doe@example.com',
      homeType: 'apartment',
      occupants: 3,
      energyProvider: 'Local Power Company',
      electricityRate: 0.12,
      temperatureUnit: 'fahrenheit',
      currency: 'USD',
      notifications: true,
      goalReduction: 15,
    });
  };

  return (
    <div className="settings">
      <div className="settings-header">
        <h2>Settings</h2>
        {saved && <div className="save-notification">Settings saved successfully!</div>}
      </div>

      <div className="settings-container">
        <div className="settings-section">
          <h3>Personal Information</h3>
          <div className="form-group">
            <label htmlFor="fullName">Full Name</label>
            <input
              type="text"
              id="fullName"
              name="fullName"
              value={settings.fullName}
              onChange={handleInputChange}
            />
          </div>

          <div className="form-group">
            <label htmlFor="email">Email Address</label>
            <input
              type="email"
              id="email"
              name="email"
              value={settings.email}
              onChange={handleInputChange}
            />
          </div>
        </div>

        <div className="settings-section">
          <h3>Home Information</h3>
          <div className="form-group">
            <label htmlFor="homeType">Home Type</label>
            <select
              id="homeType"
              name="homeType"
              value={settings.homeType}
              onChange={handleInputChange}
            >
              <option value="apartment">Apartment</option>
              <option value="house">House</option>
              <option value="condo">Condo</option>
              <option value="townhouse">Townhouse</option>
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="occupants">Number of Occupants</label>
            <input
              type="number"
              id="occupants"
              name="occupants"
              value={settings.occupants}
              onChange={handleInputChange}
              min="1"
              max="20"
            />
          </div>
        </div>

        <div className="settings-section">
          <h3>Energy Provider Details</h3>
          <div className="form-group">
            <label htmlFor="energyProvider">Energy Provider</label>
            <input
              type="text"
              id="energyProvider"
              name="energyProvider"
              value={settings.energyProvider}
              onChange={handleInputChange}
            />
          </div>

          <div className="form-group">
            <label htmlFor="electricityRate">Electricity Rate ($/kWh)</label>
            <input
              type="number"
              id="electricityRate"
              name="electricityRate"
              value={settings.electricityRate}
              onChange={handleInputChange}
              step="0.01"
              min="0"
            />
          </div>
        </div>

        <div className="settings-section">
          <h3>Preferences</h3>
          <div className="form-group">
            <label htmlFor="temperatureUnit">Temperature Unit</label>
            <select
              id="temperatureUnit"
              name="temperatureUnit"
              value={settings.temperatureUnit}
              onChange={handleInputChange}
            >
              <option value="celsius">Celsius (°C)</option>
              <option value="fahrenheit">Fahrenheit (°F)</option>
            </select>
          </div>

          <div className="form-group">
            <label htmlFor="currency">Currency</label>
            <select
              id="currency"
              name="currency"
              value={settings.currency}
              onChange={handleInputChange}
            >
              <option value="USD">USD ($)</option>
              <option value="EUR">EUR (€)</option>
              <option value="GBP">GBP (£)</option>
              <option value="CAD">CAD (C$)</option>
            </select>
          </div>

          <div className="form-group checkbox">
            <input
              type="checkbox"
              id="notifications"
              name="notifications"
              checked={settings.notifications}
              onChange={handleInputChange}
            />
            <label htmlFor="notifications">Enable Email Notifications</label>
          </div>
        </div>

        <div className="settings-section">
          <h3>Energy Goals</h3>
          <div className="form-group">
            <label htmlFor="goalReduction">
              Monthly Reduction Goal (%) : {settings.goalReduction}%
            </label>
            <input
              type="range"
              id="goalReduction"
              name="goalReduction"
              value={settings.goalReduction}
              onChange={handleInputChange}
              min="0"
              max="50"
              step="1"
            />
          </div>
        </div>

        <div className="settings-actions">
          <button className="btn-save" onClick={handleSave}>
            <FaSave /> Save Settings
          </button>
          <button className="btn-reset" onClick={handleReset}>
            <FaUndo /> Reset to Default
          </button>
        </div>
      </div>
    </div>
  );
};

export default Settings;
