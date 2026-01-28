import { X, Star } from 'lucide-react';
import { Profile } from '../types';

interface ProfileDetailModalProps {
  profile: Profile;
  onClose: () => void;
  onBookSession: () => void;
}

export default function ProfileDetailModal({ profile, onClose, onBookSession }: ProfileDetailModalProps) {
  return (
    <div className="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center z-50 p-8">
      <div className="bg-gray-900 rounded-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto shadow-2xl border border-gray-800">
        <div className="sticky top-0 bg-gray-900 border-b border-gray-800 p-6 flex items-center justify-between z-10">
          <h2 className="text-2xl font-bold text-white">Profile Details</h2>
          <button
            onClick={onClose}
            className="p-2 hover:bg-gray-800 rounded-full transition-all duration-300 hover:scale-110"
          >
            <X className="w-6 h-6 text-gray-400" />
          </button>
        </div>

        <div className="p-8">
          <div className="flex flex-col items-center mb-8">
            <img
              src={profile.profilePicture}
              alt={profile.name}
              className="w-32 h-32 rounded-full object-cover mb-4 border-4 border-blue-500"
            />
            <h3 className="text-2xl font-bold text-white mb-2">{profile.name}</h3>
            <div className="flex items-center gap-2 mb-2">
              <Star className="w-5 h-5 fill-yellow-400 text-yellow-400" />
              <span className="text-yellow-400 font-semibold text-lg">{profile.rating}</span>
            </div>
          </div>

          <div className="space-y-4">
            <div className="bg-gray-800 rounded-lg p-4">
              <label className="text-gray-400 text-sm font-medium">Age</label>
              <p className="text-white text-lg">{profile.age} years</p>
            </div>

            <div className="bg-gray-800 rounded-lg p-4">
              <label className="text-gray-400 text-sm font-medium">Gender</label>
              <p className="text-white text-lg">{profile.gender}</p>
            </div>

            <div className="bg-gray-800 rounded-lg p-4">
              <label className="text-gray-400 text-sm font-medium">Affiliation</label>
              <p className="text-white text-lg">{profile.affiliation}</p>
            </div>

            {profile.qualifications && (
              <div className="bg-gray-800 rounded-lg p-4">
                <label className="text-gray-400 text-sm font-medium">Qualifications</label>
                <p className="text-white text-lg">{profile.qualifications}</p>
              </div>
            )}

            <div className="bg-gray-800 rounded-lg p-4">
              <label className="text-gray-400 text-sm font-medium">Description</label>
              <p className="text-white text-lg">{profile.description}</p>
            </div>

            {profile.price && (
              <div className="bg-gray-800 rounded-lg p-4">
                <label className="text-gray-400 text-sm font-medium">Price</label>
                <p className="text-blue-400 text-2xl font-bold">{profile.price}</p>
              </div>
            )}
          </div>

          <button
            onClick={onBookSession}
            className="w-full mt-8 bg-blue-600 hover:bg-blue-700 text-white py-4 rounded-lg transition-all duration-300 hover:scale-105 font-semibold text-lg"
          >
            Book a Session
          </button>
        </div>
      </div>
    </div>
  );
}
