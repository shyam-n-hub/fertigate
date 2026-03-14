import { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useToast } from '../contexts/ToastContext';
import { ref, push, set, remove, onValue } from 'firebase/database';
import { database } from '../firebase/firebase';
import { MdAdd, MdEdit, MdDelete, MdDevices, MdLocationOn, MdTag } from 'react-icons/md';

export default function Devices() {
  const { currentUser } = useAuth();
  const { addToast } = useToast();
  const [devices, setDevices] = useState({});
  const [showModal, setShowModal] = useState(false);
  const [editId, setEditId] = useState(null);
  const [form, setForm] = useState({
    deviceName: '',
    productId: '',
    location: '',
    status: 'online'
  });

  useEffect(() => {
    if (!currentUser) return;
    const devRef = ref(database, `devices/${currentUser.uid}`);
    const unsub = onValue(devRef, (snap) => {
      setDevices(snap.exists() ? snap.val() : {});
    });
    return unsub;
  }, [currentUser]);

  const resetForm = () => {
    setForm({ deviceName: '', productId: '', location: '', status: 'online' });
    setEditId(null);
  };

  const handleOpen = (id = null) => {
    if (id) {
      setEditId(id);
      setForm(devices[id]);
    } else {
      resetForm();
    }
    setShowModal(true);
  };

  const handleSave = async () => {
    if (!form.deviceName || !form.productId || !form.location) {
      addToast('Please fill in all device fields.', 'warning');
      return;
    }
    try {
      if (editId) {
        await set(ref(database, `devices/${currentUser.uid}/${editId}`), form);
        addToast('Device updated successfully!', 'success');
      } else {
        await push(ref(database, `devices/${currentUser.uid}`), form);
        addToast('Device added successfully!', 'success');
      }
      setShowModal(false);
      resetForm();
    } catch (err) {
      addToast('Failed to save device.', 'error');
    }
  };

  const handleDelete = async (id) => {
    try {
      await remove(ref(database, `devices/${currentUser.uid}/${id}`));
      addToast('Device removed.', 'info');
    } catch (err) {
      addToast('Failed to delete device.', 'error');
    }
  };

  const deviceEntries = Object.entries(devices);

  return (
    <>
      <div className="page-header" style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap' }}>
        <div>
          <h1>Device Management</h1>
          <p>Manage your fertigation devices</p>
        </div>
        <button className="btn btn-primary" onClick={() => handleOpen()}>
          <MdAdd /> Add Device
        </button>
      </div>

      {deviceEntries.length === 0 ? (
        <div className="empty-state">
          <MdDevices />
          <h3>No Devices Yet</h3>
          <p>Add your first fertigation device to get started.</p>
        </div>
      ) : (
        <div className="devices-grid">
          {deviceEntries.map(([id, dev]) => (
            <div key={id} className="device-card">
              <div className="device-card-header">
                <h3>{dev.deviceName}</h3>
                <div className={`device-status ${dev.status}`}>
                  <span className="device-status-dot" />
                  {dev.status === 'online' ? 'Online' : 'Offline'}
                </div>
              </div>
              <div className="device-detail">
                <MdTag /> <span>Product ID: {dev.productId}</span>
              </div>
              <div className="device-detail">
                <MdLocationOn /> <span>{dev.location}</span>
              </div>
              <div className="device-card-actions">
                <button className="btn btn-secondary btn-sm" onClick={() => handleOpen(id)}>
                  <MdEdit /> Edit
                </button>
                <button className="btn btn-danger btn-sm" onClick={() => handleDelete(id)}>
                  <MdDelete /> Delete
                </button>
              </div>
            </div>
          ))}
        </div>
      )}

      {showModal && (
        <div className="modal-overlay" onClick={() => setShowModal(false)}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <h3>{editId ? 'Edit Device' : 'Add New Device'}</h3>
            <div className="form-group">
              <label>Device Name</label>
              <input
                type="text"
                className="form-input"
                placeholder="e.g. ITC Fertigation"
                value={form.deviceName}
                onChange={(e) => setForm({ ...form, deviceName: e.target.value })}
              />
            </div>
            <div className="form-group">
              <label>Product ID</label>
              <input
                type="text"
                className="form-input"
                placeholder="e.g. FG-2024-001"
                value={form.productId}
                onChange={(e) => setForm({ ...form, productId: e.target.value })}
              />
            </div>
            <div className="form-group">
              <label>Farm Location</label>
              <input
                type="text"
                className="form-input"
                placeholder="e.g. Green Valley Farm"
                value={form.location}
                onChange={(e) => setForm({ ...form, location: e.target.value })}
              />
            </div>
            <div className="form-group">
              <label>Connection Status</label>
              <select
                className="form-input"
                value={form.status}
                onChange={(e) => setForm({ ...form, status: e.target.value })}
              >
                <option value="online">Online</option>
                <option value="offline">Offline</option>
              </select>
            </div>
            <div className="modal-actions">
              <button className="btn btn-secondary" onClick={() => setShowModal(false)}>Cancel</button>
              <button className="btn btn-primary" onClick={handleSave}>
                {editId ? 'Update' : 'Add'} Device
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
}
