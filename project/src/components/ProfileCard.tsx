import { Star } from 'lucide-react';
import { Profile } from '../types';

interface ProfileCardProps {
  profile: Profile;
  onReadMore: () => void;
}

export default function ProfileCard({ profile, onReadMore }: ProfileCardProps) {
  return (
    <div className="bg-gray-800 rounded-xl p-6 border border-gray-700 hover:border-blue-500 transition-all duration-300 hover:scale-105 hover:shadow-xl hover:shadow-blue-500/20">
      <div className="flex gap-4">
        <img
          src={profile.profilePicture}
          alt={profile.name}
          className="w-20 h-20 rounded-full object-cover"
        />
        <div className="flex-1">
          <h3 className="text-white font-semibold text-lg mb-1">{profile.name}</h3>
          <div className="flex items-center gap-2 mb-2">
            <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
            <span className="text-yellow-400 font-medium">{profile.rating}</span>
          </div>
          <p className="text-blue-400 text-sm mb-2">{profile.affiliation}</p>
          <p className="text-gray-300 text-sm line-clamp-2">{profile.description}</p>
          <button
            onClick={onReadMore}
            className="mt-3 text-blue-400 hover:text-blue-300 text-sm font-medium transition-colors"
          >
            Read More →
          </button>
        </div>
      </div>
    </div>
  );
}
