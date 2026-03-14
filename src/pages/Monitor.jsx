import { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useToast } from '../contexts/ToastContext';
import { ref, set, onValue } from 'firebase/database';
import { database } from '../firebase/firebase';
import { MdPlayArrow, MdStop, MdWaterDrop, MdScience, MdOpacity, MdCheckCircle } from 'react-icons/md';
import { GiChemicalDrop } from 'react-icons/gi';

const stages = ['Job Wait', 'Fill Tank', 'Mixing', 'Zone Irrigation'];

export default function Monitor() {
  const { currentUser } = useAuth();
  const { addToast } = useToast();
  const [data, setData] = useState({
    ph: 6.5,
    ec: 1.8,
    waterLevel: 72,
    systemStatus: 'idle',
    currentStage: 0
  });

  useEffect(() => {
    if (!currentUser) return;
    const monRef = ref(database, `monitorData/${currentUser.uid}`);
    const unsub = onValue(monRef, (snap) => {
      if (snap.exists()) setData(prev => ({ ...prev, ...snap.val() }));
    });
    return unsub;
  }, [currentUser]);

  const saveData = async (newData) => {
    setData(newData);
    try {
      await set(ref(database, `monitorData/${currentUser.uid}`), newData);
    } catch (err) {
      console.error(err);
    }
  };

  const handleSlider = (key, value) => {
    const updated = { ...data, [key]: parseFloat(value) };
    saveData(updated);
  };

  const handleStart = () => {
    const updated = { ...data, systemStatus: 'running', currentStage: 0 };
    saveData(updated);
    addToast('System started!', 'success');
    // Simulate stage progression
    let stage = 0;
    const interval = setInterval(() => {
      stage++;
      if (stage >= stages.length) {
        clearInterval(interval);
        saveData({ ...data, systemStatus: 'completed', currentStage: stages.length - 1 });
        addToast('Fertigation cycle completed!', 'success');
        return;
      }
      setData(prev => {
        const newData = { ...prev, currentStage: stage };
        set(ref(database, `monitorData/${currentUser.uid}`), newData);
        return newData;
      });
    }, 3000);
  };

  const handleStop = () => {
    const updated = { ...data, systemStatus: 'idle', currentStage: 0 };
    saveData(updated);
    addToast('System stopped.', 'warning');
  };

  return (
    <>
      <div className="page-header">
        <h1>Monitor Dashboard</h1>
        <p>Control and monitor your fertigation system in real-time</p>
      </div>

      <div className="monitor-grid">
        <div className="monitor-card">
          <h3><MdScience /> pH Value</h3>
          <div className="monitor-value">{data.ph}</div>
          <input
            type="range"
            className="monitor-slider"
            min="0"
            max="14"
            step="0.1"
            value={data.ph}
            onChange={(e) => handleSlider('ph', e.target.value)}
          />
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', color: 'var(--text-muted)' }}>
            <span>Acidic (0)</span>
            <span>Neutral (7)</span>
            <span>Alkaline (14)</span>
          </div>
        </div>

        <div className="monitor-card">
          <h3><GiChemicalDrop /> EC Value (mS/cm)</h3>
          <div className="monitor-value">{data.ec}</div>
          <input
            type="range"
            className="monitor-slider"
            min="0"
            max="5"
            step="0.1"
            value={data.ec}
            onChange={(e) => handleSlider('ec', e.target.value)}
          />
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', color: 'var(--text-muted)' }}>
            <span>Low (0)</span>
            <span>Optimal (2.5)</span>
            <span>High (5)</span>
          </div>
        </div>

        <div className="monitor-card">
          <h3><MdOpacity /> Water Level</h3>
          <div className="monitor-value">{data.waterLevel}%</div>
          <input
            type="range"
            className="monitor-slider"
            min="0"
            max="100"
            step="1"
            value={data.waterLevel}
            onChange={(e) => handleSlider('waterLevel', e.target.value)}
          />
          <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: '0.75rem', color: 'var(--text-muted)' }}>
            <span>Empty (0%)</span>
            <span>Half (50%)</span>
            <span>Full (100%)</span>
          </div>
        </div>
      </div>

      {/* Process Stages */}
      <div className="process-stages">
        <h3>Fertigation Process</h3>
        <div className="stages-container">
          {stages.map((stage, idx) => {
            let state = '';
            if (data.systemStatus === 'running' || data.systemStatus === 'completed') {
              if (idx < data.currentStage) state = 'completed';
              else if (idx === data.currentStage) state = data.systemStatus === 'completed' ? 'completed' : 'active';
            }
            return (
              <div key={stage} className={`stage ${state}`}>
                <div className="stage-dot">
                  {state === 'completed' ? <MdCheckCircle /> : idx + 1}
                </div>
                <div className="stage-label">{stage}</div>
                {idx < stages.length - 1 && <div className="stage-connector" />}
              </div>
            );
          })}
        </div>
      </div>

      {/* Controls */}
      <div className="monitor-controls">
        <button
          className="btn btn-primary btn-lg"
          onClick={handleStart}
          disabled={data.systemStatus === 'running'}
        >
          <MdPlayArrow /> Start System
        </button>
        <button
          className="btn btn-danger btn-lg"
          onClick={handleStop}
          disabled={data.systemStatus === 'idle'}
        >
          <MdStop /> Stop System
        </button>
      </div>
    </>
  );
}
