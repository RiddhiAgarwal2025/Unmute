import { useState } from 'react';
import { Search, Filter } from 'lucide-react';
import { Profile } from '../types';
import { mentors, counsellors } from '../data/dummyData';
import ProfileCard from '../components/ProfileCard';
import ProfileDetailModal from '../components/ProfileDetailModal';

export default function SearchPage() {
  const [selectedProfile, setSelectedProfile] = useState<Profile | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [showFilters, setShowFilters] = useState(false);
  const [selectedCollege, setSelectedCollege] = useState('');
  const [selectedGender, setSelectedGender] = useState('');

  const allProfiles = [...mentors, ...counsellors];

  const colleges = Array.from(new Set(allProfiles.map(p => p.affiliation)));
  const genders = Array.from(new Set(allProfiles.map(p => p.gender)));

  const filteredProfiles = allProfiles.filter(profile => {
    const matchesSearch = profile.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          profile.description.toLowerCase().includes(searchQuery.toLowerCase()) ||
                          profile.affiliation.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesCollege = !selectedCollege || profile.affiliation === selectedCollege;
    const matchesGender = !selectedGender || profile.gender === selectedGender;
    return matchesSearch && matchesCollege && matchesGender;
  });

  const handleBookSession = () => {
    alert('Session booking functionality will be available soon!');
    setSelectedProfile(null);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-950 via-gray-900 to-gray-950 pb-28 pt-8">
      <div className="max-w-7xl mx-auto px-8">
        <div className="mb-8 flex items-center gap-4">
          <div className="flex-1 relative">
            <Search className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by name, affiliation, or description..."
              className="w-full bg-gray-800 text-white rounded-xl pl-12 pr-4 py-4 border border-gray-700 focus:border-blue-500 focus:outline-none transition-colors"
            />
          </div>
          <button
            onClick={() => setShowFilters(!showFilters)}
            className={`p-4 rounded-xl transition-all duration-300 hover:scale-105 ${
              showFilters ? 'bg-blue-600 text-white' : 'bg-gray-800 text-gray-400 hover:bg-gray-700'
            }`}
          >
            <Filter className="w-6 h-6" />
          </button>
        </div>

        {showFilters && (
          <div className="mb-8 bg-gray-800 rounded-xl p-6 border border-gray-700">
            <h3 className="text-white font-semibold mb-4">Filters</h3>
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="block text-gray-300 mb-2 text-sm font-medium">Affiliated College</label>
                <select
                  value={selectedCollege}
                  onChange={(e) => setSelectedCollege(e.target.value)}
                  className="w-full bg-gray-900 text-white rounded-lg px-4 py-3 border border-gray-700 focus:border-blue-500 focus:outline-none transition-colors"
                >
                  <option value="">All Colleges</option>
                  {colleges.map(college => (
                    <option key={college} value={college}>{college}</option>
                  ))}
                </select>
              </div>
              <div>
                <label className="block text-gray-300 mb-2 text-sm font-medium">Gender</label>
                <select
                  value={selectedGender}
                  onChange={(e) => setSelectedGender(e.target.value)}
                  className="w-full bg-gray-900 text-white rounded-lg px-4 py-3 border border-gray-700 focus:border-blue-500 focus:outline-none transition-colors"
                >
                  <option value="">All Genders</option>
                  {genders.map(gender => (
                    <option key={gender} value={gender}>{gender}</option>
                  ))}
                </select>
              </div>
            </div>
          </div>
        )}

        <div className="mb-6">
          <p className="text-gray-400">
            Found <span className="text-blue-400 font-semibold">{filteredProfiles.length}</span> results
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProfiles.map((profile) => (
            <ProfileCard
              key={profile.id}
              profile={profile}
              onReadMore={() => setSelectedProfile(profile)}
            />
          ))}
        </div>

        {filteredProfiles.length === 0 && (
          <div className="text-center py-16">
            <p className="text-gray-400 text-lg">No profiles found matching your criteria</p>
          </div>
        )}
      </div>

      {selectedProfile && (
        <ProfileDetailModal
          profile={selectedProfile}
          onClose={() => setSelectedProfile(null)}
          onBookSession={handleBookSession}
        />
      )}
    </div>
  );
}
