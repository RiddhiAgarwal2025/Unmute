import { User } from 'lucide-react';

interface ProfilePopupProps {
  onMoreSettings: () => void;
  interIntra: boolean;
  onToggleInterIntra: () => void;
  userProfile?: {
    name?: string;
    callingName?: string;
    age?: string;
    email?: string;
    phone?: string;
    password?: string;
  } | null;
}

export default function ProfilePopup({ onMoreSettings, interIntra, onToggleInterIntra, userProfile }: ProfilePopupProps) {
  // Position fixed, bottom-24, left-8, z-50 to hover above the profile icon at all times
  return (
    <div className="fixed z-50 bottom-24 left-8 bg-gray-800 rounded-lg p-6 shadow-2xl border border-gray-700 w-72 animate-fade-in">
      <div className="flex flex-col items-center gap-4">
        <div className="w-20 h-20 rounded-full bg-gradient-to-br from-blue-600 to-blue-400 flex items-center justify-center overflow-hidden">
          {userProfile?.profilePicture ? (
            <img
              src={userProfile.profilePicture}
              alt="Profile"
              className="w-full h-full object-cover"
            />
          ) : (
            <User className="w-10 h-10 text-white" />
          )}
        </div>

        <div className="text-center">
          <h3 className="text-white font-semibold text-lg">{userProfile?.name || 'Student User'}</h3>
          <p className="text-gray-400 text-sm">{userProfile?.callingName || 'Anonymous'}</p>
        </div>

        <div className="w-full flex items-center justify-between bg-gray-900 rounded-lg p-3">
          <span className="text-gray-300 text-sm font-medium">Inter / Intra</span>
          <button
            onClick={onToggleInterIntra}
            className={`relative w-14 h-7 rounded-full transition-colors duration-300 ${
              interIntra ? 'bg-blue-600' : 'bg-gray-600'
            }`}
          >
            <div
              className={`absolute top-1 left-1 w-5 h-5 bg-white rounded-full transition-transform duration-300 ${
                interIntra ? 'translate-x-7' : 'translate-x-0'
              }`}
            />
          </button>
        </div>

        <button
          onClick={onMoreSettings}
          className="w-full bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-lg transition-all duration-300 hover:scale-105 font-medium"
        >
          More Settings
        </button>
      </div>
    </div>
  );
}
