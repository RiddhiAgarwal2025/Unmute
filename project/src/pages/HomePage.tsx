import { useState, useEffect } from 'react';
import { Profile } from '../types';
import { mentors, counsellors, quotes } from '../data/dummyData';
import { availableSlots } from '../data/slotsData';
import ProfileCard from '../components/ProfileCard';
import ProfileDetailModal from '../components/ProfileDetailModal';
import SlotModal from '../components/SlotModal';

export default function HomePage() {
  const [selectedProfile, setSelectedProfile] = useState<Profile | null>(null);
  const [showAllMentors, setShowAllMentors] = useState(false);
  const [showAllCounsellors, setShowAllCounsellors] = useState(false);
  const [currentQuote, setCurrentQuote] = useState(quotes[0]);
  const [userAffiliation, setUserAffiliation] = useState<string | null>(null);
  const [interIntra, setInterIntra] = useState(false);
  const [showSlotModal, setShowSlotModal] = useState(false);
  const [slotOptions, setSlotOptions] = useState<{date: string, times: string[]}[]>([]);
  const [bookingStep, setBookingStep] = useState<'slots' | 'details' | 'payment' | null>(null);
  const [selectedSlot, setSelectedSlot] = useState<string | null>(null);
  const [selectedMode, setSelectedMode] = useState<'Video' | 'Audio' | 'Chat'>('Video');
  const [revealName, setRevealName] = useState<boolean>(true);

  useEffect(() => {
    setCurrentQuote(quotes[Math.floor(Math.random() * quotes.length)]);
    const profile = localStorage.getItem('userProfile');
    if (profile) {
      const parsed = JSON.parse(profile);
      setUserAffiliation(parsed.affiliation || null);
    }
    // Listen for interIntra state from App via window event (for demo, or replace with prop)
    const handler = (e: any) => {
      if (e.data && e.data.type === 'interIntra') setInterIntra(e.data.value);
    };
    window.addEventListener('message', handler);
    return () => window.removeEventListener('message', handler);
  }, []);

  // Filtering logic
  const filteredMentors = mentors.filter(m => {
    if (!userAffiliation) return true;
    return interIntra
      ? m.affiliation === userAffiliation
      : m.affiliation !== userAffiliation;
  });
  const filteredCounsellors = counsellors.filter(c => {
    if (!userAffiliation) return true;
    return interIntra
      ? c.affiliation === userAffiliation
      : c.affiliation !== userAffiliation;
  });

  const displayedMentors = showAllMentors ? filteredMentors : filteredMentors.slice(0, 6);
  const displayedCounsellors = showAllCounsellors ? filteredCounsellors : filteredCounsellors;

  const handleBookSession = () => {
    if (!selectedProfile) return;
    // Find all slots for this mentor/counsellor
    const slotData = availableSlots.filter(s => s.mentorId === selectedProfile.id);
    if (slotData.length > 0) {
      setSlotOptions(slotData.map(s => ({ date: s.date, times: s.times })));
    } else {
      // fallback
      setSlotOptions([{ date: '2026-01-29', times: ['10:00 AM', '11:00 AM', '2:00 PM'] }]);
    }
    setShowSlotModal(true);
    setBookingStep('slots');
  };

  const [selectedDate, setSelectedDate] = useState<string | null>(null);
  const handleSlotSelect = (date: string, time: string) => {
    setSelectedDate(date);
    setSelectedSlot(time);
    setBookingStep('details');
  };

  const handleDetailsNext = () => {
    setBookingStep('payment');
  };

  const handlePayment = () => {
    if (!selectedProfile || !selectedSlot || !selectedDate) return;
    // Save meeting to localStorage
    const meeting = {
      id: 'm' + Date.now(),
      profileId: selectedProfile.id,
      profileName: selectedProfile.name,
      time: new Date(selectedDate + 'T' + (selectedSlot.includes('AM') || selectedSlot.includes('PM') ? to24Hour(selectedSlot) : selectedSlot)),
      mode: selectedMode,
      attended: false,
      upcoming: true,
      price: selectedProfile.price || '',
      revealName,
    };
    const prev = JSON.parse(localStorage.getItem('userMeetings') || '[]');
    localStorage.setItem('userMeetings', JSON.stringify([...prev, meeting]));
    alert('Payment successful! Your session is booked for ' + selectedDate + ' at ' + selectedSlot);
    setShowSlotModal(false);
    setSelectedProfile(null);
    setSelectedSlot(null);
    setSelectedDate(null);
    setBookingStep(null);
    setSelectedMode('Video');
    setRevealName(true);
  };

  // Helper to convert 12h to 24h for Date
  function to24Hour(time: string) {
    const [t, ampm] = time.split(' ');
    let [h, m] = t.split(':');
    let hour = parseInt(h, 10);
    if (ampm === 'PM' && hour !== 12) hour += 12;
    if (ampm === 'AM' && hour === 12) hour = 0;
    return `${hour.toString().padStart(2, '0')}:${m}:00`;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-950 via-gray-900 to-gray-950 pb-28 pt-8">
      <div className="max-w-7xl mx-auto px-8">
        <div className="bg-gradient-to-r from-blue-900/30 to-blue-800/20 rounded-2xl p-8 mb-12 border border-blue-800/30">
          <p className="text-gray-200 text-xl text-center italic leading-relaxed">
            "{currentQuote}"
          </p>
        </div>

        <div className="mb-12">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-3xl font-bold text-white">Mentors</h2>
            {mentors.length > 6 && (
              <button
                onClick={() => setShowAllMentors(!showAllMentors)}
                className="text-blue-400 hover:text-blue-300 font-medium transition-colors"
              >
                {showAllMentors ? 'Show Less' : 'View More'}
              </button>
            )}
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {displayedMentors.map((mentor) => (
              <ProfileCard
                key={mentor.id}
                profile={mentor}
                onReadMore={() => setSelectedProfile(mentor)}
              />
            ))}
          </div>
        </div>

        <div>
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-3xl font-bold text-white">Counsellors</h2>
            {counsellors.length > 6 && (
              <button
                onClick={() => setShowAllCounsellors(!showAllCounsellors)}
                className="text-blue-400 hover:text-blue-300 font-medium transition-colors"
              >
                {showAllCounsellors ? 'Show Less' : 'View More'}
              </button>
            )}
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {displayedCounsellors.map((counsellor) => (
              <ProfileCard
                key={counsellor.id}
                profile={counsellor}
                onReadMore={() => setSelectedProfile(counsellor)}
              />
            ))}
          </div>
        </div>
      </div>

      {selectedProfile && (
        <ProfileDetailModal
          profile={selectedProfile}
          onClose={() => setSelectedProfile(null)}
          onBookSession={handleBookSession}
        />
      )}
      {showSlotModal && bookingStep === 'slots' && (
        <SlotModal
          slots={slotOptions}
          onSelect={handleSlotSelect}
          onClose={() => { setShowSlotModal(false); setBookingStep(null); setSelectedDate(null); }}
        />
      )}
      {showSlotModal && bookingStep === 'details' && selectedProfile && (
        <div className="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center z-50 p-8">
          <div className="bg-gray-900 rounded-2xl max-w-md w-full shadow-2xl border border-gray-800 p-8 flex flex-col items-center">
            <h2 className="text-2xl font-bold text-white mb-6">Session Details</h2>
            <div className="w-full mb-4">
              <label className="block text-gray-300 mb-2">Mode of Contact</label>
              <select
                className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2 text-gray-100 mb-2"
                value={selectedMode}
                onChange={e => setSelectedMode(e.target.value as 'Video' | 'Audio' | 'Chat')}
              >
                <option value="Video">Video Call</option>
                <option value="Audio">Call</option>
                <option value="Chat">Text</option>
              </select>
            </div>
            <div className="w-full mb-6">
              <label className="block text-gray-300 mb-2">Reveal your name to mentor/counsellor?</label>
              <div className="flex gap-4">
                <label className="flex items-center gap-2">
                  <input type="radio" checked={revealName} onChange={() => setRevealName(true)} /> Yes
                </label>
                <label className="flex items-center gap-2">
                  <input type="radio" checked={!revealName} onChange={() => setRevealName(false)} /> No
                </label>
              </div>
            </div>
            <button
              onClick={handleDetailsNext}
              className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg font-medium transition-all duration-300 hover:scale-105 mb-2"
            >
              Continue to Payment
            </button>
            <button
              onClick={() => { setShowSlotModal(false); setBookingStep(null); setSelectedSlot(null); setSelectedMode('Video'); setRevealName(true); }}
              className="w-full bg-gray-700 hover:bg-gray-600 text-white py-2 rounded-lg font-medium"
            >
              Cancel
            </button>
          </div>
        </div>
      )}
      {showSlotModal && bookingStep === 'payment' && selectedProfile && (
        <div className="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center z-50 p-8">
          <div className="bg-gray-900 rounded-2xl max-w-md w-full shadow-2xl border border-gray-800 p-8 flex flex-col items-center">
            <h2 className="text-2xl font-bold text-white mb-6">Payment</h2>
            <p className="text-white mb-2">You are booking a session at <span className="text-blue-400 font-semibold">{selectedSlot}</span>.</p>
            <p className="text-white mb-2">Session Price: <span className="text-blue-400 font-semibold">{selectedProfile.price || '₹0'}</span></p>
            <p className="text-white mb-6 text-lg font-bold">Total: <span className="text-green-400">{selectedProfile.price || '₹0'}</span></p>
            <button
              onClick={handlePayment}
              className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg font-medium transition-all duration-300 hover:scale-105 mb-2"
            >
              Pay & Book
            </button>
            <button
              onClick={() => { setShowSlotModal(false); setBookingStep(null); setSelectedSlot(null); setSelectedMode('Video'); setRevealName(true); }}
              className="w-full bg-gray-700 hover:bg-gray-600 text-white py-2 rounded-lg font-medium"
            >
              Cancel
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
