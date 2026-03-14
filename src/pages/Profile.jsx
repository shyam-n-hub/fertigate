import { useState, useEffect } from 'react';
import { useAuth } from '../contexts/AuthContext';
import { useToast } from '../contexts/ToastContext';
import { ref, set, get } from 'firebase/database';
import { database } from '../firebase/firebase';
import { MdSave, MdPerson, MdEdit } from 'react-icons/md';

export default function Profile() {
  const { currentUser } = useAuth();
  const { addToast } = useToast();
  const [editing, setEditing] = useState(false);
  const [loading, setLoading] = useState(true);
  const [profile, setProfile] = useState({
    name: '',
    farmName: '',
    location: '',
    cropType: '',
    phone: '',
    email: '',
    profileImage: ''
  });

  useEffect(() => {
    if (!currentUser) return;
    const profileRef = ref(database, `users/${currentUser.uid}`);
    get(profileRef).then((snap) => {
      if (snap.exists()) {
        setProfile(prev => ({ ...prev, ...snap.val() }));
      } else {
        setProfile(prev => ({
          ...prev,
          name: currentUser.displayName || '',
          email: currentUser.email || ''
        }));
      }
      setLoading(false);
    });
  }, [currentUser]);

  const handleSave = async () => {
    try {
      await set(ref(database, `users/${currentUser.uid}`), profile);
      addToast('Profile updated successfully!', 'success');
      setEditing(false);
    } catch (err) {
      addToast('Failed to update profile.', 'error');
    }
  };

  const handleImageChange = (e) => {
    const file = e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setProfile(prev => ({ ...prev, profileImage: reader.result }));
      };
      reader.readAsDataURL(file);
    }
  };

  if (loading) {
    return <div className="loading-container"><div className="loading-spinner" /></div>;
  }

  return (
    <>
      <div className="page-header">
        <h1>Farmer Profile</h1>
        <p>Manage your farm information</p>
      </div>

      <div className="profile-container">
        <div className="profile-sidebar">
          <div className="profile-avatar">
            {profile.profileImage ? (
              <img src={profile.profileImage} alt="Profile" />
            ) : (
              <MdPerson />
            )}
          </div>
          {editing && (
            <div style={{ marginBottom: '1rem' }}>
              <label className="btn btn-secondary btn-sm" style={{ cursor: 'pointer' }}>
                Upload Photo
                <input type="file" accept="image/*" onChange={handleImageChange} hidden />
              </label>
            </div>
          )}
          <h2>{profile.name || 'Farmer'}</h2>
          <p>{profile.farmName || 'My Farm'}</p>
          <p style={{ fontSize: '0.8rem', marginTop: '0.5rem' }}>{profile.email}</p>
        </div>

        <div className="profile-form-card">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
            <h3>Farm Information</h3>
            {!editing ? (
              <button className="btn btn-secondary btn-sm" onClick={() => setEditing(true)}>
                <MdEdit /> Edit
              </button>
            ) : (
              <button className="btn btn-primary btn-sm" onClick={handleSave}>
                <MdSave /> Save
              </button>
            )}
          </div>
          <div className="profile-form-grid">
            <div className="form-group">
              <label>Farmer Name</label>
              <input
                type="text"
                className="form-input"
                value={profile.name}
                onChange={(e) => setProfile({ ...profile, name: e.target.value })}
                disabled={!editing}
              />
            </div>
            <div className="form-group">
              <label>Farm Name</label>
              <input
                type="text"
                className="form-input"
                value={profile.farmName}
                onChange={(e) => setProfile({ ...profile, farmName: e.target.value })}
                disabled={!editing}
              />
            </div>
            <div className="form-group">
              <label>Location</label>
              <input
                type="text"
                className="form-input"
                value={profile.location}
                onChange={(e) => setProfile({ ...profile, location: e.target.value })}
                disabled={!editing}
              />
            </div>
            <div className="form-group">
              <label>Crop Type</label>
              <input
                type="text"
                className="form-input"
                value={profile.cropType}
                onChange={(e) => setProfile({ ...profile, cropType: e.target.value })}
                disabled={!editing}
              />
            </div>
            <div className="form-group">
              <label>Phone Number</label>
              <input
                type="tel"
                className="form-input"
                value={profile.phone}
                onChange={(e) => setProfile({ ...profile, phone: e.target.value })}
                disabled={!editing}
              />
            </div>
            <div className="form-group">
              <label>Email</label>
              <input
                type="email"
                className="form-input"
                value={profile.email}
                disabled
              />
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
