import { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useToast } from '../contexts/ToastContext';
import { ref, push, set, remove, onValue } from 'firebase/database';
import { database } from '../firebase/firebase';
import { MdAdd, MdEdit, MdDelete, MdEvent, MdSchedule } from 'react-icons/md';

export default function Events() {
  const { currentUser } = useAuth();
  const { addToast } = useToast();
  const [events, setEvents] = useState({});
  const [showForm, setShowForm] = useState(false);
  const [editId, setEditId] = useState(null);
  const [form, setForm] = useState({
    eventName: '',
    startTime: '',
    recipe: '',
    phSetPoint: '',
    ecSetPoint: '',
    waterLevelSetPoint: ''
  });

  useEffect(() => {
    if (!currentUser) return;
    const evtRef = ref(database, `events/${currentUser.uid}`);
    const unsub = onValue(evtRef, (snap) => {
      setEvents(snap.exists() ? snap.val() : {});
    });
    return unsub;
  }, [currentUser]);

  const resetForm = () => {
    setForm({ eventName: '', startTime: '', recipe: '', phSetPoint: '', ecSetPoint: '', waterLevelSetPoint: '' });
    setEditId(null);
  };

  const handleEdit = (id) => {
    setEditId(id);
    setForm(events[id]);
    setShowForm(true);
  };

  const handleSave = async () => {
    if (!form.eventName || !form.startTime) {
      addToast('Event name and start time are required.', 'warning');
      return;
    }
    try {
      if (editId) {
        await set(ref(database, `events/${currentUser.uid}/${editId}`), form);
        addToast('Event updated!', 'success');
      } else {
        await push(ref(database, `events/${currentUser.uid}`), form);
        addToast('Event created!', 'success');
      }
      setShowForm(false);
      resetForm();
    } catch (err) {
      addToast('Failed to save event.', 'error');
    }
  };

  const handleDelete = async (id) => {
    try {
      await remove(ref(database, `events/${currentUser.uid}/${id}`));
      addToast('Event deleted.', 'info');
    } catch (err) {
      addToast('Failed to delete event.', 'error');
    }
  };

  const eventEntries = Object.entries(events);

  // Sort events by start time
  const sortedEvents = eventEntries.sort((a, b) => new Date(a[1].startTime) - new Date(b[1].startTime));
  const now = new Date();
  const currentEvent = sortedEvents.find(([, e]) => new Date(e.startTime) <= now);
  const nextEvent = sortedEvents.find(([, e]) => new Date(e.startTime) > now);

  return (
    <>
      <div className="page-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap' }}>
        <div>
          <h1>Event Scheduling</h1>
          <p>Schedule and manage irrigation events</p>
        </div>
        <button className="btn btn-primary" onClick={() => { resetForm(); setShowForm(!showForm); }}>
          <MdAdd /> New Event
        </button>
      </div>

      <div className="events-container">
        <div>
          {showForm && (
            <div className="event-form-card">
              <h3>{editId ? 'Edit Event' : 'Create New Event'}</h3>
              <div className="form-group">
                <label>Event Name</label>
                <input type="text" className="form-input" placeholder="e.g. Morning Irrigation" value={form.eventName} onChange={(e) => setForm({ ...form, eventName: e.target.value })} />
              </div>
              <div className="form-group">
                <label>Start Time</label>
                <input type="datetime-local" className="form-input" value={form.startTime} onChange={(e) => setForm({ ...form, startTime: e.target.value })} />
              </div>
              <div className="form-group">
                <label>Recipe Name</label>
                <input type="text" className="form-input" placeholder="e.g. NPK Mix" value={form.recipe} onChange={(e) => setForm({ ...form, recipe: e.target.value })} />
              </div>
              <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr 1fr', gap: '1rem' }}>
                <div className="form-group">
                  <label>pH Set Point</label>
                  <input type="number" className="form-input" step="0.1" placeholder="6.5" value={form.phSetPoint} onChange={(e) => setForm({ ...form, phSetPoint: e.target.value })} />
                </div>
                <div className="form-group">
                  <label>EC Set Point</label>
                  <input type="number" className="form-input" step="0.1" placeholder="2.0" value={form.ecSetPoint} onChange={(e) => setForm({ ...form, ecSetPoint: e.target.value })} />
                </div>
                <div className="form-group">
                  <label>Water Level %</label>
                  <input type="number" className="form-input" placeholder="80" value={form.waterLevelSetPoint} onChange={(e) => setForm({ ...form, waterLevelSetPoint: e.target.value })} />
                </div>
              </div>
              <div style={{ display: 'flex', gap: '0.75rem' }}>
                <button className="btn btn-primary" onClick={handleSave}>{editId ? 'Update' : 'Create'} Event</button>
                <button className="btn btn-secondary" onClick={() => { setShowForm(false); resetForm(); }}>Cancel</button>
              </div>
            </div>
          )}

          {/* Current & Next Event highlights */}
          {currentEvent && (
            <div className="event-item" style={{ borderLeft: '4px solid var(--primary)', marginTop: '1rem' }}>
              <div className="event-item-header">
                <h4>{currentEvent[1].eventName}</h4>
                <span className="event-badge current">Current</span>
              </div>
              <div className="event-details">
                <div className="event-detail"><strong>Time:</strong> {new Date(currentEvent[1].startTime).toLocaleString()}</div>
                <div className="event-detail"><strong>Recipe:</strong> {currentEvent[1].recipe || '—'}</div>
                <div className="event-detail"><strong>pH:</strong> {currentEvent[1].phSetPoint || '—'}</div>
                <div className="event-detail"><strong>EC:</strong> {currentEvent[1].ecSetPoint || '—'}</div>
              </div>
            </div>
          )}
          {nextEvent && (
            <div className="event-item" style={{ borderLeft: '4px solid var(--info)', marginTop: '0.75rem' }}>
              <div className="event-item-header">
                <h4>{nextEvent[1].eventName}</h4>
                <span className="event-badge upcoming">Next Up</span>
              </div>
              <div className="event-details">
                <div className="event-detail"><strong>Time:</strong> {new Date(nextEvent[1].startTime).toLocaleString()}</div>
                <div className="event-detail"><strong>Recipe:</strong> {nextEvent[1].recipe || '—'}</div>
              </div>
            </div>
          )}
        </div>

        <div className="events-list">
          <h3 style={{ marginBottom: '1rem' }}>All Events ({eventEntries.length})</h3>
          {eventEntries.length === 0 ? (
            <div className="empty-state">
              <MdEvent />
              <h3>No Events Scheduled</h3>
              <p>Create your first irrigation event.</p>
            </div>
          ) : (
            sortedEvents.map(([id, evt]) => (
              <div key={id} className="event-item">
                <div className="event-item-header">
                  <h4>{evt.eventName}</h4>
                  <MdSchedule color="var(--text-muted)" />
                </div>
                <div className="event-details">
                  <div className="event-detail"><strong>Time:</strong> {new Date(evt.startTime).toLocaleString()}</div>
                  <div className="event-detail"><strong>Recipe:</strong> {evt.recipe || '—'}</div>
                  <div className="event-detail"><strong>pH:</strong> {evt.phSetPoint || '—'}</div>
                  <div className="event-detail"><strong>EC:</strong> {evt.ecSetPoint || '—'}</div>
                </div>
                <div className="event-actions">
                  <button className="btn btn-secondary btn-sm" onClick={() => handleEdit(id)}><MdEdit /> Edit</button>
                  <button className="btn btn-danger btn-sm" onClick={() => handleDelete(id)}><MdDelete /> Delete</button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </>
  );
}
