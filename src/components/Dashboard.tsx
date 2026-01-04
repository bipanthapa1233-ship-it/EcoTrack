import React, { useState, useEffect } from 'react';
import { Line, Bar } from 'react-chartjs-2';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js';
import StatCard from './StatCard';
import '../styles/Dashboard.css';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend
);

interface EnergyEntry {
  id: string;
  appliance: string;
  usage: number;
  date: string;
  notes: string;
}

const STORAGE_KEY = 'ecotrack_energy_entries';

const Dashboard: React.FC = () => {
  const [timeRange, setTimeRange] = useState<'week' | 'month' | 'year'>('week');
  const [entries, setEntries] = useState<EnergyEntry[]>([]);
  const [totalUsage, setTotalUsage] = useState(0);
  const [monthlyUsage, setMonthlyUsage] = useState(0);
  const [carbonFootprint, setCarbonFootprint] = useState(0);

  // Load entries from localStorage
  useEffect(() => {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        const parsed = JSON.parse(saved);
        setEntries(Array.isArray(parsed) ? parsed : []);
      }
    } catch (error) {
      console.error('Error loading entries:', error);
    }
  }, []);

  // Calculate statistics from entries based on time range
  useEffect(() => {
    const today = new Date();
    const currentMonth = today.getMonth();
    const currentYear = today.getFullYear();
    const weekAgo = new Date(today.getTime() - 7 * 24 * 60 * 60 * 1000);
    const monthAgo = new Date(today.getTime() - 30 * 24 * 60 * 60 * 1000);
    const yearAgo = new Date(today.getTime() - 365 * 24 * 60 * 60 * 1000);

    let filteredEntries: EnergyEntry[] = [];

    if (timeRange === 'week') {
      filteredEntries = entries.filter(entry => {
        const entryDate = new Date(entry.date);
        return entryDate >= weekAgo && entryDate <= today;
      });
    } else if (timeRange === 'month') {
      filteredEntries = entries.filter(entry => {
        const entryDate = new Date(entry.date);
        return entryDate.getMonth() === currentMonth && entryDate.getFullYear() === currentYear;
      });
    } else if (timeRange === 'year') {
      filteredEntries = entries.filter(entry => {
        const entryDate = new Date(entry.date);
        return entryDate.getFullYear() === currentYear;
      });
    }

    const totalUse = filteredEntries.reduce((sum, entry) => sum + entry.usage, 0);
    const carbon = totalUse * 0.8;

    setTotalUsage(totalUse);
    setMonthlyUsage(totalUse || 0);
    setCarbonFootprint(carbon);
  }, [entries, timeRange]);

  // Generate chart data from real entries
  const generateWeeklyChartData = () => {
    const days = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
    const data = new Array(7).fill(0);
    const today = new Date();

    if (timeRange === 'week') {
      entries.forEach(entry => {
        const entryDate = new Date(entry.date);
        const dayDiff = Math.floor((today.getTime() - entryDate.getTime()) / (1000 * 60 * 60 * 24));
        if (dayDiff >= 0 && dayDiff < 7) {
          const dayIndex = 6 - dayDiff;
          if (dayIndex >= 0 && dayIndex < 7) {
            data[dayIndex] += entry.usage;
          }
        }
      });
    } else if (timeRange === 'month') {
      // Show daily data for the month
      const daysInMonth = 30;
      const monthData = new Array(daysInMonth).fill(0);
      entries.forEach(entry => {
        const entryDate = new Date(entry.date);
        if (entryDate.getMonth() === today.getMonth() && entryDate.getFullYear() === today.getFullYear()) {
          const dayOfMonth = entryDate.getDate();
          if (dayOfMonth <= daysInMonth) {
            monthData[dayOfMonth - 1] += entry.usage;
          }
        }
      });
      const monthDays = Array.from({ length: daysInMonth }, (_, i) => `Day ${i + 1}`);
      return {
        labels: monthDays,
        datasets: [
          {
            label: 'Energy Consumption (kWh)',
            data: monthData,
            borderColor: 'rgb(75, 192, 75)',
            backgroundColor: 'rgba(75, 192, 75, 0.1)',
            tension: 0.4,
          },
        ],
      };
    } else if (timeRange === 'year') {
      // Show monthly data for the year
      const months = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
      const yearData = new Array(12).fill(0);
      entries.forEach(entry => {
        const entryDate = new Date(entry.date);
        if (entryDate.getFullYear() === today.getFullYear()) {
          yearData[entryDate.getMonth()] += entry.usage;
        }
      });
      return {
        labels: months,
        datasets: [
          {
            label: 'Energy Consumption (kWh)',
            data: yearData,
            borderColor: 'rgb(75, 192, 75)',
            backgroundColor: 'rgba(75, 192, 75, 0.1)',
            tension: 0.4,
          },
        ],
      };
    }

    return {
      labels: days,
      datasets: [
        {
          label: 'Energy Consumption (kWh)',
          data: data,
          borderColor: 'rgb(75, 192, 75)',
          backgroundColor: 'rgba(75, 192, 75, 0.1)',
          tension: 0.4,
        },
      ],
    };
  };

  // Generate appliance breakdown
  const generateApplianceData = () => {
    const applianceMap: { [key: string]: number } = {};

    entries.forEach(entry => {
      if (applianceMap[entry.appliance]) {
        applianceMap[entry.appliance] += entry.usage;
      } else {
        applianceMap[entry.appliance] = entry.usage;
      }
    });

    const labels = Object.keys(applianceMap).slice(0, 5);
    const data = labels.map(label => applianceMap[label]);
    const colors = [
      'rgba(75, 192, 75, 0.7)',
      'rgba(153, 102, 255, 0.7)',
      'rgba(255, 206, 86, 0.7)',
      'rgba(54, 162, 235, 0.7)',
      'rgba(255, 99, 132, 0.7)',
    ];

    return {
      labels: labels.length > 0 ? labels : ['No Data'],
      datasets: [
        {
          label: 'Energy Usage (kWh)',
          data: data.length > 0 ? data : [0],
          backgroundColor: colors.slice(0, labels.length),
        },
      ],
    };
  };

  // Get chart data
  const weeklyData = generateWeeklyChartData();
  const monthlyData = generateApplianceData();

  const chartOptions = {
    responsive: true,
    maintainAspectRatio: true,
    plugins: {
      legend: {
        position: 'top' as const,
      },
    },
    scales: {
      y: {
        beginAtZero: true,
      },
    },
  };

  return (
    <div className="dashboard">
      <div className="dashboard-header">
        <h2>Energy Dashboard</h2>
        <div className="time-range-selector">
          <button
            className={timeRange === 'week' ? 'active' : ''}
            onClick={() => setTimeRange('week')}
          >
            Week
          </button>
          <button
            className={timeRange === 'month' ? 'active' : ''}
            onClick={() => setTimeRange('month')}
          >
            Month
          </button>
          <button
            className={timeRange === 'year' ? 'active' : ''}
            onClick={() => setTimeRange('year')}
          >
            Year
          </button>
        </div>
      </div>

      <div className="stats-grid">
        <StatCard
          title={`${timeRange === 'week' ? 'This Week' : timeRange === 'month' ? 'This Month' : 'This Year'}`}
          value={`${totalUsage.toFixed(1)} kWh`}
          percentage={-8}
          trend="down"
        />
        <StatCard
          title="Average Daily"
          value={`${(totalUsage / (timeRange === 'week' ? 7 : timeRange === 'month' ? 30 : 365)).toFixed(1)} kWh`}
          percentage={-12}
          trend="down"
        />
        <StatCard
          title="Cost"
          value={`$${(totalUsage * 0.12).toFixed(2)}`}
          percentage={-5}
          trend="down"
        />
        <StatCard
          title="Carbon Footprint"
          value={`${(carbonFootprint).toFixed(0)} kg CO₂`}
          percentage={-15}
          trend="down"
        />
      </div>

      <div className="charts-container">
        <div className="chart-box">
          <h3>
            {timeRange === 'week' ? 'Weekly' : timeRange === 'month' ? 'Monthly' : 'Yearly'} Consumption Trend
          </h3>
          <Line data={weeklyData} options={chartOptions} />
        </div>
        <div className="chart-box">
          <h3>Consumption by Appliance</h3>
          <Bar data={monthlyData} options={chartOptions} />
        </div>
      </div>

      <div className="recommendations">
        <h3>Energy Saving Recommendations</h3>
        <div className="recommendation-list">
          <div className="recommendation-item">
            <span className="recommendation-number">1</span>
            <div>
              <h4>Optimize HVAC Schedule</h4>
              <p>Adjust your thermostat to save up to 15% on heating/cooling costs</p>
            </div>
          </div>
          <div className="recommendation-item">
            <span className="recommendation-number">2</span>
            <div>
              <h4>Switch to LED Lighting</h4>
              <p>Replace incandescent bulbs with LEDs to reduce lighting costs by 75%</p>
            </div>
          </div>
          <div className="recommendation-item">
            <span className="recommendation-number">3</span>
            <div>
              <h4>Water Heater Insulation</h4>
              <p>Insulate your water heater to reduce heat loss by 45%</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
