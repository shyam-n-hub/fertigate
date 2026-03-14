import { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { ref, onValue } from 'firebase/database';
import { database } from '../firebase/firebase';
import { MdDevices, MdWaterDrop, MdEvent, MdMonitorHeart, MdTrendingUp } from 'react-icons/md';
import { GiPlantSeed } from 'react-icons/gi';
import { AreaChart, Area, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const sampleChartData = [
  { time: '6AM', ph: 6.2, ec: 1.4, water: 78 },
  { time: '8AM', ph: 6.5, ec: 1.6, water: 72 },
  { time: '10AM', ph: 6.8, ec: 1.8, water: 65 },
  { time: '12PM', ph: 7.0, ec: 2.0, water: 58 },
  { time: '2PM', ph: 6.7, ec: 1.7, water: 62 },
  { time: '4PM', ph: 6.4, ec: 1.5, water: 68 },
  { time: '6PM', ph: 6.3, ec: 1.4, water: 75 },
];

export default function Dashboard() {
  const { currentUser } = useAuth();
  const [monitorData, setMonitorData] = useState({ ph: 6.5, ec: 1.8, waterLevel: 72, systemStatus: 'idle' });
  const [deviceCount, setDeviceCount] = useState(0);
  const [eventCount, setEventCount] = useState(0);

  useEffect(() => {
    if (!currentUser) return;
    const monitorRef = ref(database, `monitorData/${currentUser.uid}`);
    const unsub = onValue(monitorRef, (snap) => {
      if (snap.exists()) setMonitorData(snap.val());
    });

    const devRef = ref(database, `devices/${currentUser.uid}`);
    const unsub2 = onValue(devRef, (snap) => {
      if (snap.exists()) setDeviceCount(Object.keys(snap.val()).length);
    });

    const evtRef = ref(database, `events/${currentUser.uid}`);
    const unsub3 = onValue(evtRef, (snap) => {
      if (snap.exists()) setEventCount(Object.keys(snap.val()).length);
    });

    return () => { unsub(); unsub2(); unsub3(); };
  }, [currentUser]);

  return (
    <>
      <div className="page-header">
        <h1>Welcome, {currentUser?.displayName || 'Farmer'} 👋</h1>
        <p>Here's your farm overview for today</p>
      </div>

      <div className="dashboard-stats">
        <div className="stat-card">
          <div className="card-icon green"><GiPlantSeed /></div>
          <div className="stat-info">
            <h3>{monitorData.ph}</h3>
            <p>pH Level</p>
          </div>
        </div>
        <div className="stat-card">
          <div className="card-icon blue"><MdWaterDrop /></div>
          <div className="stat-info">
            <h3>{monitorData.ec} mS/cm</h3>
            <p>EC Value</p>
          </div>
        </div>
        <div className="stat-card">
          <div className="card-icon orange"><MdTrendingUp /></div>
          <div className="stat-info">
            <h3>{monitorData.waterLevel}%</h3>
            <p>Water Level</p>
          </div>
        </div>
        <div className="stat-card">
          <div className="card-icon green"><MdDevices /></div>
          <div className="stat-info">
            <h3>{deviceCount}</h3>
            <p>Active Devices</p>
          </div>
        </div>
      </div>

      <div className="dashboard-grid">
        <div className="dashboard-chart-card">
          <h3>System Performance (Today)</h3>
          <ResponsiveContainer width="100%" height={300}>
            <AreaChart data={sampleChartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <defs>
                <linearGradient id="phGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#2E7D32" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#2E7D32" stopOpacity={0} />
                </linearGradient>
                <linearGradient id="ecGrad" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="#1976D2" stopOpacity={0.3} />
                  <stop offset="95%" stopColor="#1976D2" stopOpacity={0} />
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="#E0E0E0" />
              <XAxis dataKey="time" stroke="#9E9E9E" fontSize={12} />
              <YAxis stroke="#9E9E9E" fontSize={12} />
              <Tooltip />
              <Area type="monotone" dataKey="ph" stroke="#2E7D32" fill="url(#phGrad)" strokeWidth={2} name="pH" />
              <Area type="monotone" dataKey="ec" stroke="#1976D2" fill="url(#ecGrad)" strokeWidth={2} name="EC" />
            </AreaChart>
          </ResponsiveContainer>
        </div>

        <div className="dashboard-chart-card">
          <h3>Quick Stats</h3>
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1rem', marginTop: '0.5rem' }}>
            <div className="stat-card" style={{ boxShadow: 'none', border: '1px solid var(--border-light)' }}>
              <div className="card-icon green"><MdMonitorHeart /></div>
              <div className="stat-info">
                <h3 style={{ fontSize: '1rem', textTransform: 'capitalize' }}>{monitorData.systemStatus}</h3>
                <p>System Status</p>
              </div>
            </div>
            <div className="stat-card" style={{ boxShadow: 'none', border: '1px solid var(--border-light)' }}>
              <div className="card-icon blue"><MdEvent /></div>
              <div className="stat-info">
                <h3 style={{ fontSize: '1rem' }}>{eventCount}</h3>
                <p>Scheduled Events</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
