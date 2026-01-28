import React, { useState, useEffect } from 'react';
import { X, Star, User as UserIcon } from 'lucide-react';

interface SettingsModalProps {
  onClose: () => void;
  onApply: () => void;
}

export default function SettingsModal({ onClose, onApply }: SettingsModalProps) {
  const [editMode, setEditMode] = useState(false);
  const [profile, setProfile] = useState<any>({});

  useEffect(() => {
    const stored = localStorage.getItem('userProfile');
    if (stored) setProfile(JSON.parse(stored));
  }, []);

  const handleWriteToUs = () => {
    window.location.href = 'mailto:support@unmute.com?subject=Inquiry from Unmute App';
  };

  const handleLogout = () => {
    localStorage.removeItem('isAuthenticated');
    window.location.reload();
  };

  const handleEdit = () => setEditMode(true);
  const handleCancel = () => setEditMode(false);
  const handleSave = () => {
    localStorage.setItem('userProfile', JSON.stringify(profile));
    setEditMode(false);
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center z-50 p-8">
      <div className="bg-gray-900 rounded-2xl max-w-6xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-gray-800">
        <div className="sticky top-0 bg-gray-900 border-b border-gray-800 p-6 flex items-center justify-between z-10">
          <h2 className="text-2xl font-bold text-white">Settings</h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-800 rounded-full transition-all duration-300 hover:scale-110"
          >
            <X className="w-6 h-6 text-gray-400" />
          </button>
        </div>

        <div className="grid grid-cols-2 gap-8 p-8">
          <div className="space-y-6">
            <h3 className="text-xl font-semibold text-blue-400 mb-4">User Details</h3>


            <div className="flex flex-col items-center mb-6">
              <div className="w-32 h-32 rounded-full bg-gradient-to-br from-blue-600 to-blue-400 flex items-center justify-center overflow-hidden">
                {profile.profilePicture ? (
                  <img
                    src={profile.profilePicture}
                    alt="Profile"
                    className="w-full h-full object-cover"
                  />
                ) : (
                  <UserIcon className="w-16 h-16 text-white" />
                )}
              </div>
              {editMode && (
                <input
                  type="file"
                  accept="image/*"
                  className="mt-2 text-sm text-gray-300"
                  onChange={e => {
                    const file = e.target.files && e.target.files[0];
                    if (file) {
                      const reader = new FileReader();
                      reader.onload = ev => {
                        setProfile({ ...profile, profilePicture: ev.target?.result });
                      };
                      reader.readAsDataURL(file);
                    }
                  }}
                />
              )}
            </div>

            <div className="space-y-4">
              <div>
                <label className="text-gray-400 text-sm">Name</label>
                {editMode ? (
                  <input
                    className="w-full bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 text-white"
                    value={profile.name || ''}
                    onChange={e => setProfile({ ...profile, name: e.target.value })}
                  />
                ) : (
                  <p className="text-white text-lg">{profile.name || 'Student User'}</p>
                )}
              </div>
              <div>
                <label className="text-gray-400 text-sm">Calling Name</label>
                {editMode ? (
                  <input
                    className="w-full bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 text-white"
                    value={profile.callingName || ''}
                    onChange={e => setProfile({ ...profile, callingName: e.target.value })}
                  />
                ) : (
                  <p className="text-white text-lg">{profile.callingName || 'Anonymous'}</p>
                )}
              </div>
              <div>
                <label className="text-gray-400 text-sm">Age</label>
                {editMode ? (
                  <input
                    type="number"
                    className="w-full bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 text-white"
                    value={profile.age || ''}
                    onChange={e => setProfile({ ...profile, age: e.target.value })}
                  />
                ) : (
                  <p className="text-white text-lg">{profile.age || ''}</p>
                )}
              </div>
              <div>
                <label className="text-gray-400 text-sm">Phone No.</label>
                {editMode ? (
                  <input
                    className="w-full bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 text-white"
                    value={profile.phone || ''}
                    onChange={e => setProfile({ ...profile, phone: e.target.value })}
                  />
                ) : (
                  <p className="text-white text-lg">{profile.phone || ''}</p>
                )}
              </div>
              <div>
                <label className="text-gray-400 text-sm">Affiliated Institution</label>
                {editMode ? (
                  <input
                    className="w-full bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 text-white"
                    value={profile.affiliation || ''}
                    onChange={e => setProfile({ ...profile, affiliation: e.target.value })}
                  />
                ) : (
                  <p className="text-white text-lg">{profile.affiliation || ''}</p>
                )}
              </div>
              <div>
                <label className="text-gray-400 text-sm">Mail ID</label>
                {editMode ? (
                  <input
                    className="w-full bg-gray-800 border border-gray-700 rounded-lg px-3 py-2 text-white"
                    value={profile.email || ''}
                    onChange={e => setProfile({ ...profile, email: e.target.value })}
                  />
                ) : (
                  <p className="text-white text-lg">{profile.email || ''}</p>
                )}
              </div>
              <div className="flex gap-2 mt-4">
                {editMode ? (
                  <>
                    <button onClick={handleSave} className="flex-1 bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-lg font-medium">Save</button>
                    <button onClick={handleCancel} className="flex-1 bg-gray-700 hover:bg-gray-600 text-white py-2 rounded-lg font-medium">Cancel</button>
                  </>
                ) : (
                  <button onClick={handleEdit} className="w-full bg-gray-800 hover:bg-gray-700 text-white py-3 rounded-lg transition-all duration-300 hover:scale-105 font-medium mt-4">Edit Profile</button>
                )}
              </div>
            </div>
          </div>

          <div className="space-y-4">
            <h3 className="text-xl font-semibold text-blue-400 mb-4">Actions</h3>

            <button
              onClick={() => window.open('/privacy-policy', '_blank')}
              className="w-full bg-gray-800 hover:bg-gray-700 text-white py-4 rounded-lg transition-all duration-300 hover:scale-105 font-medium text-left px-6"
            >
              Privacy Policy
            </button>

            <button
              onClick={handleWriteToUs}
              className="w-full bg-gray-800 hover:bg-gray-700 text-white py-4 rounded-lg transition-all duration-300 hover:scale-105 font-medium text-left px-6"
            >
              Write to Us
            </button>

            <button
              onClick={onApply}
              className="w-full bg-blue-600 hover:bg-blue-700 text-white py-4 rounded-lg transition-all duration-300 hover:scale-105 font-medium text-left px-6"
            >
              Apply
            </button>

            <button
              onClick={handleLogout}
              className="w-full bg-gray-800 hover:bg-gray-700 text-white py-4 rounded-lg transition-all duration-300 hover:scale-105 font-medium text-left px-6"
            >
              Log Out
            </button>

            <button
              onClick={onClose}
              className="w-full bg-red-600 hover:bg-red-700 text-white py-4 rounded-lg transition-all duration-300 hover:scale-105 font-medium text-left px-6"
            >
              Exit
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
