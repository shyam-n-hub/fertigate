import { useState } from 'react';
import { MdFilterAlt } from 'react-icons/md';
import { GiChemicalDrop } from 'react-icons/gi';
import {
  BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend,
  ResponsiveContainer, LineChart, Line
} from 'recharts';

const nutrientData = [
  { event: 'Event 1', tankA: 120, tankB: 95 },
  { event: 'Event 2', tankA: 150, tankB: 110 },
  { event: 'Event 3', tankA: 130, tankB: 140 },
  { event: 'Event 4', tankA: 170, tankB: 120 },
  { event: 'Event 5', tankA: 140, tankB: 160 },
  { event: 'Event 6', tankA: 190, tankB: 145 },
];

const zoneData = [
  { date: 'Mon', zone1: 45, zone2: 38 },
  { date: 'Tue', zone1: 52, zone2: 42 },
  { date: 'Wed', zone1: 48, zone2: 55 },
  { date: 'Thu', zone1: 61, zone2: 48 },
  { date: 'Fri', zone1: 55, zone2: 52 },
  { date: 'Sat', zone1: 67, zone2: 58 },
  { date: 'Sun', zone1: 43, zone2: 40 },
];

export default function Analytics() {
  const [dateRange, setDateRange] = useState('week');

  return (
    <>
      <div className="page-header">
        <h1>Analytics</h1>
        <p>Track nutrient usage and irrigation data</p>
      </div>

      <div className="analytics-filters">
        <select className="form-input" style={{ width: 'auto' }} value={dateRange} onChange={(e) => setDateRange(e.target.value)}>
          <option value="week">This Week</option>
          <option value="month">This Month</option>
          <option value="quarter">This Quarter</option>
        </select>
        <button className="btn btn-secondary btn-sm">
          <MdFilterAlt /> Apply Filter
        </button>
      </div>

      <div className="analytics-grid">
        <div className="chart-card">
          <h3><GiChemicalDrop color="var(--primary)" /> Nutrient Usage — Tank A vs Tank B</h3>
          <ResponsiveContainer width="100%" height={320}>
            <BarChart data={nutrientData} barGap={6} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#E0E0E0" />
              <XAxis dataKey="event" stroke="#9E9E9E" fontSize={12} />
              <YAxis stroke="#9E9E9E" fontSize={12} />
              <Tooltip
                contentStyle={{ borderRadius: 8, border: '1px solid #E0E0E0' }}
              />
              <Legend />
              <Bar dataKey="tankA" fill="#2E7D32" name="Tank A" radius={[4, 4, 0, 0]} />
              <Bar dataKey="tankB" fill="#66BB6A" name="Tank B" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>

        <div className="chart-card">
          <h3>💧 Zone Irrigation — Water Usage (L)</h3>
          <ResponsiveContainer width="100%" height={320}>
            <LineChart data={zoneData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" stroke="#E0E0E0" />
              <XAxis dataKey="date" stroke="#9E9E9E" fontSize={12} />
              <YAxis stroke="#9E9E9E" fontSize={12} />
              <Tooltip
                contentStyle={{ borderRadius: 8, border: '1px solid #E0E0E0' }}
              />
              <Legend />
              <Line type="monotone" dataKey="zone1" stroke="#1976D2" strokeWidth={2.5} dot={{ r: 4 }} name="Zone 1" />
              <Line type="monotone" dataKey="zone2" stroke="#F57C00" strokeWidth={2.5} dot={{ r: 4 }} name="Zone 2" />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </div>
    </>
  );
}
