import { useState, useEffect } from 'react';
import { Clock, Video, Mic, MessageSquare, CheckCircle, XCircle } from 'lucide-react';
import { Meeting } from '../types';
import { meetings as dummyMeetings, mentors, counsellors } from '../data/dummyData';

export default function HistoryPage() {
  const [countdown, setCountdown] = useState<Record<string, string>>({});


  // Load user meetings from localStorage
  const [userMeetings, setUserMeetings] = useState<Meeting[]>([]);
  useEffect(() => {
    const stored = localStorage.getItem('userMeetings');
    if (stored) {
      // Parse time as Date
      const parsed = JSON.parse(stored).map((m: any) => ({ ...m, time: new Date(m.time) }));
      setUserMeetings(parsed);
    }
  }, []);

  const allProfiles = [...mentors, ...counsellors];
  const allMeetings = [...dummyMeetings, ...userMeetings];
  const subscribedProfiles = allProfiles.filter(p =>
    allMeetings.some(m => m.profileId === p.id)
  );

  const sortedMeetings = [...allMeetings].sort((a, b) => {
    if (a.upcoming && !b.upcoming) return -1;
    if (!a.upcoming && b.upcoming) return 1;
    return b.time.getTime() - a.time.getTime();
  });

  useEffect(() => {
    const timer = setInterval(() => {
      const newCountdowns: Record<string, string> = {};
      meetings.filter(m => m.upcoming).forEach(meeting => {
        const now = new Date().getTime();
        const distance = meeting.time.getTime() - now;

        if (distance > 0) {
          const days = Math.floor(distance / (1000 * 60 * 60 * 24));
          const hours = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
          const minutes = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
          const seconds = Math.floor((distance % (1000 * 60)) / 1000);

          if (days > 0) {
            newCountdowns[meeting.id] = `${days}d ${hours}h ${minutes}m`;
          } else {
            newCountdowns[meeting.id] = `${hours}h ${minutes}m ${seconds}s`;
          }
        } else {
          newCountdowns[meeting.id] = 'Starting soon';
        }
      });
      setCountdown(newCountdowns);
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  const getModeIcon = (mode: Meeting['mode']) => {
    switch (mode) {
      case 'Video':
        return <Video className="w-5 h-5" />;
      case 'Audio':
        return <Mic className="w-5 h-5" />;
      case 'Chat':
        return <MessageSquare className="w-5 h-5" />;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-950 via-gray-900 to-gray-950 pb-28 pt-8">
      <div className="max-w-7xl mx-auto px-8">
        <div className="flex gap-8">
          <div className="w-1/5">
            <div className="bg-gray-800 rounded-xl p-6 border border-gray-700 sticky top-8">
              <h3 className="text-white font-semibold text-lg mb-4">Subscribed</h3>
              <div className="space-y-3">
                {subscribedProfiles.map(profile => (
                  <div key={profile.id} className="flex items-center gap-3 p-2 hover:bg-gray-700 rounded-lg transition-colors cursor-pointer">
                    <img
                      src={profile.profilePicture}
                      alt={profile.name}
                      className="w-10 h-10 rounded-full object-cover"
                    />
                    <div className="flex-1 min-w-0">
                      <p className="text-white text-sm font-medium truncate">{profile.callingName}</p>
                      <p className="text-gray-400 text-xs truncate">{profile.type}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div className="flex-1">
            <h2 className="text-3xl font-bold text-white mb-6">Meeting History</h2>
            <div className="space-y-4">
              {sortedMeetings.map(meeting => (
                <div
                  key={meeting.id}
                  className={`bg-gray-800 rounded-xl p-6 border transition-all duration-300 hover:scale-[1.02] ${
                    meeting.upcoming
                      ? 'border-blue-500 shadow-lg shadow-blue-500/20'
                      : 'border-gray-700'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-4 flex-1">
                      <div className={`p-3 rounded-full ${
                        meeting.upcoming ? 'bg-blue-600' : 'bg-gray-700'
                      }`}>
                        {getModeIcon(meeting.mode)}
                        <span className="text-white">{''}</span>
                      </div>
                      <div className="flex-1">
                        <h4 className="text-white font-semibold text-lg">{meeting.profileName}</h4>
                        <div className="flex items-center gap-4 mt-1">
                          <div className="flex items-center gap-2 text-gray-400 text-sm">
                            <Clock className="w-4 h-4" />
                            <span>{meeting.time.toLocaleString('en-US', {
                              dateStyle: 'medium',
                              timeStyle: 'short'
                            })}</span>
                          </div>
                          <span className="text-gray-400 text-sm">
                            {meeting.mode} Call
                          </span>
                        </div>
                      </div>
                    </div>

                    <div className="flex items-center gap-4">
                      {meeting.mode === 'Chat' && (
                        <button
                          className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-medium transition-all duration-300"
                          onClick={() => {
                            // Save selected meeting to localStorage and switch to chat tab
                            localStorage.setItem('selectedMeeting', JSON.stringify({
                              ...meeting,
                              time: meeting.time.toISOString(),
                            }));
                            window.dispatchEvent(new CustomEvent('openChatTab'));
                          }}
                        >
                          Open Chat
                        </button>
                      )}
                      {/* Show countdown for upcoming, else show attended/missed for expired */}
                      {meeting.upcoming ? (
                        <div className="bg-blue-900/30 text-blue-400 px-4 py-2 rounded-lg border border-blue-500/30">
                          <div className="flex items-center gap-2">
                            <Clock className="w-4 h-4" />
                            <span className="font-mono font-semibold">{countdown[meeting.id]}</span>
                          </div>
                        </div>
                      ) : (
                        meeting.attended ? (
                          <div className="flex items-center gap-2 text-green-400">
                            <CheckCircle className="w-5 h-5" />
                            <span className="font-medium">Attended</span>
                          </div>
                        ) : (
                          <div className="flex items-center gap-2 text-red-400">
                            <XCircle className="w-5 h-5" />
                            <span className="font-medium">Missed</span>
                          </div>
                        )
                      )}
                    </div>
                  </div>
                </div>
              ))}

              {sortedMeetings.length === 0 && (
                <div className="text-center py-16 bg-gray-800 rounded-xl border border-gray-700">
                  <p className="text-gray-400 text-lg">No meeting history yet</p>
                  <p className="text-gray-500 text-sm mt-2">Book a session to get started!</p>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
