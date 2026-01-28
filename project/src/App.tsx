import { useState, useEffect } from 'react';
import AuthPage from './pages/AuthPage';
import ReviewForm from './components/ReviewForm';
import { Page } from './types';
import BottomNav from './components/BottomNav';
import ProfilePopup from './components/ProfilePopup';
import SettingsModal from './components/SettingsModal';
import ApplyModal from './components/ApplyModal';
import HomePage from './pages/HomePage';
import SearchPage from './pages/SearchPage';
import HistoryPage from './pages/HistoryPage';
import ChatPage from './pages/ChatPage';


function App() {
  const [currentPage, setCurrentPage] = useState<Page>('home');
  const [showProfilePopup, setShowProfilePopup] = useState(false);
  const [showSettings, setShowSettings] = useState(false);
  const [showApply, setShowApply] = useState(false);
  const [interIntra, setInterIntra] = useState(false);
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [userProfile, setUserProfile] = useState<any>(null);
  const [pendingReview, setPendingReview] = useState<any>(null);

  useEffect(() => {
    setIsAuthenticated(localStorage.getItem('isAuthenticated') === 'true');
    const profile = localStorage.getItem('userProfile');
    if (profile) {
      setUserProfile(JSON.parse(profile));
    }
    // Check for any expired session without review
    const meetings = JSON.parse(localStorage.getItem('userMeetings') || '[]');
    const now = new Date();
    for (const m of meetings) {
      const sessionStart = new Date(m.time);
      const sessionEnd = new Date(sessionStart.getTime() + 60 * 60 * 1000);
      if (now > sessionEnd) {
        const reviewKey = `review_${m.id}`;
        if (!localStorage.getItem(reviewKey)) {
          setPendingReview({
            meeting: m,
            profileName: m.profileName,
            profileId: m.profileId,
          });
          return;
        }
      }
    }
    setPendingReview(null);
  }, [currentPage]);

  const handleProfileClick = () => {
    setShowProfilePopup(!showProfilePopup);
  };

  const handleMoreSettings = () => {
    setShowProfilePopup(false);
    setShowSettings(true);
  };

  const handleApplyClick = () => {
    setShowSettings(false);
    setShowApply(true);
  };

  useEffect(() => {
    const handler = () => setCurrentPage('chat');
    window.addEventListener('openChatTab', handler);
    return () => window.removeEventListener('openChatTab', handler);
  }, []);

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <HomePage />;
      case 'search':
        return <SearchPage />;
      case 'history':
        return <HistoryPage />;
      case 'chat':
        return <ChatPage />;
      default:
        return <HomePage />;
    }
  };


  if (!isAuthenticated) {
    return <AuthPage />;
  }
  if (pendingReview) {
    return (
      <ReviewForm
        profileName={pendingReview.profileName}
        onSubmit={review => {
          localStorage.setItem(`review_${pendingReview.meeting.id}`,
            JSON.stringify({
              ...review,
              profileId: pendingReview.profileId,
              meetingId: pendingReview.meeting.id,
              date: new Date().toISOString(),
            })
          );
          setPendingReview(null);
        }}
      />
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-950 via-gray-900 to-gray-950">
      {renderPage()}

      <BottomNav
        currentPage={currentPage}
        onPageChange={setCurrentPage}
        onProfileClick={handleProfileClick}
      />

      {showProfilePopup && (
        <ProfilePopup
          onMoreSettings={handleMoreSettings}
          interIntra={interIntra}
          onToggleInterIntra={() => {
            setInterIntra((prev) => {
              const newVal = !prev;
              window.postMessage({ type: 'interIntra', value: newVal }, '*');
              return newVal;
            });
          }}
          userProfile={userProfile}
        />
      )}

      {showSettings && (
        <SettingsModal
          onClose={() => setShowSettings(false)}
          onApply={handleApplyClick}
        />
      )}

      {showApply && (
        <ApplyModal onClose={() => setShowApply(false)} />
      )}
    </div>
  );
}

export default App;
