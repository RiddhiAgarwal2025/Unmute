
import { useState, useEffect } from 'react';
import ReviewForm from '../components/ReviewForm';
import { Send, Clock } from 'lucide-react';
import { meetings, mentors, counsellors } from '../data/dummyData';


export default function ChatPage() {
  const [selectedProfileId, setSelectedProfileId] = useState<string | null>(null);
  const [message, setMessage] = useState('');
  const [messages, setMessages] = useState<{sender: 'user'|'mentor', text: string, time: string}[]>([]);
  const [countdown, setCountdown] = useState('');
  const [chatStatus, setChatStatus] = useState<'not-selected' | 'waiting' | 'active' | 'expired'>('not-selected');
  const [selectedMeeting, setSelectedMeeting] = useState<any>(null);
  const [showReview, setShowReview] = useState(false);

  const allProfiles = [...mentors, ...counsellors];
  const subscribedProfiles = allProfiles.filter(p =>
    meetings.some(m => m.profileId === p.id)
  );

  // On mount, check if a meeting was selected from HistoryPage
  useEffect(() => {
    const stored = localStorage.getItem('selectedMeeting');
    if (stored) {
      const meeting = JSON.parse(stored);
      setSelectedMeeting({ ...meeting, time: new Date(meeting.time) });
      setSelectedProfileId(meeting.profileId);
      localStorage.removeItem('selectedMeeting');
    }
  }, []);

  const selectedProfile = selectedProfileId
    ? allProfiles.find(p => p.id === selectedProfileId)
    : null;

  // Find the relevant meeting for this profile (from selectedMeeting or fallback)
  const meeting = selectedMeeting
    ? selectedMeeting
    : (selectedProfileId
      ? meetings.find(m => m.profileId === selectedProfileId && m.upcoming)
      : null);

  useEffect(() => {
    if (!meeting) {
      setChatStatus('not-selected');
      return;
    }
    // All sessions: chat is only available for 5 minutes from scheduled start
    const sessionStart = new Date(meeting.time);
    const sessionEnd = new Date(sessionStart.getTime() + 5 * 60 * 1000); // 5 minutes window
    const now = new Date();
    if (now < sessionStart) {
      setChatStatus('waiting');
    } else if (now >= sessionStart && now <= sessionEnd) {
      setChatStatus('active');
    } else {
      setChatStatus('expired');
    }

    // Optionally, update status every second if waiting/active
    if (now < sessionEnd) {
      const interval = setInterval(() => {
        const now2 = new Date();
        const end = new Date(sessionStart.getTime() + 5 * 60 * 1000);
        if (now2 < sessionStart) {
          setChatStatus('waiting');
        } else if (now2 >= sessionStart && now2 <= end) {
          setChatStatus('active');
        } else {
          setChatStatus('expired');
        }
      }, 1000);
      return () => clearInterval(interval);
    }
  }, [meeting]);

  // Show review form if session expired and review not submitted
  useEffect(() => {
    if (chatStatus === 'expired' && meeting && selectedProfile) {
      const reviewKey = `review_${meeting.id}`;
      const review = localStorage.getItem(reviewKey);
      setShowReview(!review);
    } else {
      setShowReview(false);
    }
  }, [chatStatus, meeting, selectedProfile]);

  // Load messages for the selected meeting
  useEffect(() => {
    if (meeting) {
      const key = `chat_${meeting.id}`;
      const stored = localStorage.getItem(key);
      if (stored) {
        setMessages(JSON.parse(stored));
      } else {
        setMessages([]);
      }
    }
  }, [meeting]);

  const handleSendMessage = (e: React.FormEvent) => {
    e.preventDefault();
    if (message.trim() && chatStatus === 'active' && meeting) {
      const newMsg = { sender: 'user', text: message, time: new Date().toLocaleTimeString() };
      const updated = [...messages, newMsg];
      setMessages(updated);
      localStorage.setItem(`chat_${meeting.id}`, JSON.stringify(updated));
      setMessage('');
      // Optionally, simulate mentor reply
      setTimeout(() => {
        const mentorMsg = { sender: 'mentor', text: "Thank you for your message!", time: new Date().toLocaleTimeString() };
        const updated2 = [...updated, mentorMsg];
        setMessages(updated2);
        localStorage.setItem(`chat_${meeting.id}`, JSON.stringify(updated2));
      }, 1200);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-950 via-gray-900 to-gray-950 pb-28 pt-8">
      {showReview && meeting && selectedProfile && (
        <ReviewForm
          profileName={selectedProfile.name}
          onSubmit={(review) => {
            localStorage.setItem(`review_${meeting.id}`, JSON.stringify({
              ...review,
              profileId: selectedProfile.id,
              meetingId: meeting.id,
              date: new Date().toISOString(),
            }));
            setShowReview(false);
          }}
        />
      )}
      <div className="max-w-7xl mx-auto px-8 h-[calc(100vh-12rem)]">
        <div className="flex gap-8 h-full">
          <div className="w-1/4">
            <div className="bg-gray-800 rounded-xl border border-gray-700 h-full overflow-y-auto">
              <div className="p-6 border-b border-gray-700 sticky top-0 bg-gray-800 z-10">
                <h3 className="text-white font-semibold text-lg">Messages</h3>
              </div>
              <div className="p-4 space-y-2">
                {subscribedProfiles.map(profile => (
                  <button
                    key={profile.id}
                    onClick={() => setSelectedProfileId(profile.id)}
                    className={`w-full flex items-center gap-3 p-3 rounded-lg transition-all duration-300 ${
                      selectedProfileId === profile.id
                        ? 'bg-blue-600 text-white'
                        : 'hover:bg-gray-700 text-gray-300'
                    }`}
                  >
                    <img
                      src={profile.profilePicture}
                      alt={profile.name}
                      className="w-12 h-12 rounded-full object-cover"
                    />
                    <div className="flex-1 text-left min-w-0">
                      <p className="font-medium truncate">{profile.name}</p>
                      <p className="text-sm opacity-75 truncate">{profile.type}</p>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="flex-1 flex flex-col">
            <>
              {/* Conditional rendering for chat status and profile selection */}
              {chatStatus === 'not-selected' || !selectedProfile ? (
                <div className="flex-1 bg-gray-800 rounded-xl border border-gray-700 flex items-center justify-center">
                  <div className="text-center">
                    <p className="text-gray-400 text-lg">Select a conversation to start chatting</p>
                  </div>
                </div>
              ) : chatStatus === 'waiting' ? (
                <div className="flex-1 bg-gray-800 rounded-xl border border-gray-700 flex items-center justify-center">
                  <div className="text-center max-w-md">
                    <div className="w-24 h-24 bg-blue-900/30 rounded-full flex items-center justify-center mx-auto mb-6 border-4 border-blue-500/30">
                      <Clock className="w-12 h-12 text-blue-400" />
                    </div>
                    <p className="text-gray-300 text-xl font-semibold mb-2">Session starts soon</p>
                    <p className="text-blue-400 text-4xl font-bold font-mono mb-4">{meeting && meeting.time ? meeting.time.toLocaleString('en-US', { dateStyle: 'medium', timeStyle: 'short' }) : ''}</p>
                    <p className="text-gray-400">
                      Your session with {selectedProfile.name} will begin soon
                    </p>
                  </div>
                </div>
              ) : chatStatus === 'active' ? (
                <>
                  <div className="bg-gray-800 rounded-t-xl border border-gray-700 border-b-0 p-4 flex items-center gap-3">
                    <img
                      src={selectedProfile.profilePicture}
                      alt={selectedProfile.name}
                      className="w-12 h-12 rounded-full object-cover"
                    />
                    <div>
                      <h3 className="text-white font-semibold">{selectedProfile.name}</h3>
                      <p className="text-green-400 text-sm flex items-center gap-1">
                        <span className="w-2 h-2 bg-green-400 rounded-full"></span>
                        Active now
                      </p>
                    </div>
                  </div>

                  <div className="flex-1 bg-gray-800 border-x border-gray-700 p-6 overflow-y-auto">
                    <div className="space-y-4">
                      {messages.length === 0 && (
                        <div className="flex justify-center">
                          <div className="bg-gray-700 rounded-2xl px-4 py-3 max-w-md">
                            <p className="text-white">Hi! I'm ready for our session. How are you feeling today?</p>
                          </div>
                        </div>
                      )}
                      {messages.map((msg, idx) => (
                        <div key={idx} className={`flex ${msg.sender === 'user' ? 'justify-end' : 'justify-start'}`}>
                          <div className={`${msg.sender === 'user' ? 'bg-blue-600 rounded-2xl rounded-tr-none' : 'bg-gray-700 rounded-2xl rounded-tl-none'} px-4 py-3 max-w-md`}>
                            <p className="text-white">{msg.text}</p>
                            <span className="block text-xs text-gray-400 mt-1 text-right">{msg.time}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <form onSubmit={handleSendMessage} className="bg-gray-800 rounded-b-xl border border-gray-700 border-t-0 p-4">
                    <div className="flex gap-3">
                      <input
                        type="text"
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder="Type your message..."
                        className="flex-1 bg-gray-900 text-white rounded-lg px-4 py-3 border border-gray-700 focus:border-blue-500 focus:outline-none transition-colors"
                        disabled={chatStatus !== 'active'}
                      />
                      <button
                        type="submit"
                        disabled={!message.trim() || chatStatus !== 'active'}
                        className="bg-blue-600 hover:bg-blue-700 disabled:bg-gray-700 disabled:cursor-not-allowed text-white p-3 rounded-lg transition-all duration-300 hover:scale-105"
                      >
                        <Send className="w-6 h-6" />
                      </button>
                    </div>
                  </form>
                </>
              ) : chatStatus === 'expired' ? (
                <div className="flex-1 bg-gray-800 rounded-xl border border-gray-700 flex items-center justify-center">
                  <div className="text-center max-w-md">
                    <div className="w-24 h-24 bg-gray-700 rounded-full flex items-center justify-center mx-auto mb-6 border-4 border-gray-500/30">
                      <Clock className="w-12 h-12 text-gray-400" />
                    </div>
                    <p className="text-red-400 text-2xl font-bold mb-2">Chat Expired</p>
                    <p className="text-gray-400">This chat session has ended. Please book another session to continue chatting with {selectedProfile.name}.</p>
                  </div>
                </div>
              ) : null}
            </>
          </div>
        </div>
      </div>
    </div>
  );
}
