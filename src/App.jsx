import { BrowserRouter, Routes, Route, useNavigate, useLocation, useParams } from 'react-router-dom';
import { NotificationsProvider, useNotifications } from './context/NotificationsContext';
import { MOCK_BUDDIES, pickRandomBuddy } from './data/mockBuddies';
import LandingPage from './pages/Landing/LandingPage';
import LoginPage from './pages/Login/LoginPage';
import SignupPage from './pages/Signup/SignupPage';
import SignupPreferencesPage from './pages/SignupPreferences/SignupPreferencesPage';
import PreferenceSelectPage from './pages/PreferenceSelect/PreferenceSelectPage';
import MatchingPage from './pages/Matching/MatchingPage';
import MatchCompletePage from './pages/MatchComplete/MatchCompletePage';
import MapPage from './pages/MapPage/MapPage';
import BuddyListPage from './pages/BuddyList/BuddyListPage';
import MatchRequestSentPage from './pages/MatchRequestSent/MatchRequestSentPage';
import ChatListPage from './pages/ChatList/ChatListPage';
import ChatPage from './pages/Chat/ChatPage';
import HomePage from './pages/Home/HomePage';
import ArchivePage from './pages/Archive/ArchivePage';
import DevMenuPage from './pages/DevMenu/DevMenuPage';
import ForgotPasswordPage from './pages/ForgotPassword/ForgotPasswordPage';
import RestaurantListPage from './pages/RestaurantList/RestaurantListPage';

function LandingRoute() {
  const navigate = useNavigate();
  return (
    <LandingPage onStart={() => navigate('/signup')} onLogin={() => navigate('/login')} />
  );
}

function LoginRoute() {
  const navigate = useNavigate();
  return (
    <LoginPage
      onBack={() => navigate(-1)}
      onSubmit={() => navigate('/home')}
      onFindPassword={() => navigate('/forgot-password')}
      onSignup={() => navigate('/signup')}
    />
  );
}

function ForgotPasswordRoute() {
  const navigate = useNavigate();
  return (
    <ForgotPasswordPage onBack={() => navigate(-1)} onGoToLogin={() => navigate('/login')} />
  );
}

function SignupRoute() {
  const navigate = useNavigate();
  return (
    <SignupPage onBack={() => navigate(-1)} onSubmit={() => navigate('/signup/preferences')} />
  );
}

function SignupPreferencesRoute() {
  const navigate = useNavigate();
  return (
    <SignupPreferencesPage onBack={() => navigate(-1)} onSubmit={() => navigate('/home')} />
  );
}

function PreferenceSelectRoute() {
  const navigate = useNavigate();
  return <PreferenceSelectPage onStartMatching={() => navigate('/matching')} />;
}

/**
 * 매칭 요청 접수 화면.
 * 확인을 누르면 '찾는 중' 알림을 보관함에 등록하고, 잠시 뒤 백그라운드에서
 * 결과를 '매칭 완료' 알림으로 갱신한다. 사용자는 화면에서 기다리지 않고 홈으로 돌아간다.
 */
function MatchingRoute() {
  const navigate = useNavigate();
  const { startSearching, resolveMatch } = useNotifications();

  return (
    <MatchingPage
      onBack={() => navigate(-1)}
      onConfirm={() => {
        const id = startSearching({
          title: '밥친구를 찾고 있어요',
          message: '취향이 맞는 친구를 찾는 중이에요.',
        });
        setTimeout(() => {
          const buddy = pickRandomBuddy();
          resolveMatch(id, {
            title: '밥친구를 찾았어요! 🎉',
            message: `${buddy.name}님과 매칭됐어요. 눌러서 확인해보세요.`,
            payload: { partner: buddy },
          });
        }, 6000);
        navigate('/home');
      }}
      onTabChange={(key) => {
        if (key === 'home') navigate('/home');
        if (key === 'chat') navigate('/chats');
        if (key === 'archive') navigate('/archive');
      }}
    />
  );
}

/**
 * 매칭 완료 화면.
 * 보관함에서 '매칭 완료' 알림을 눌렀을 때만 진입하며, 어떤 상대인지는
 * 알림에 담긴 payload를 라우터 state로 전달받아 그린다.
 */
function MatchCompleteRoute() {
  const navigate = useNavigate();
  const location = useLocation();
  const partner = location.state?.partner;
  return (
    <MatchCompletePage
      partner={partner}
      onBack={() => navigate('/archive')}
      onStartChat={() => navigate(`/chats/${partner?.id ?? 'mintchoco'}`)}
    />
  );
}

function HomeRoute() {
  const navigate = useNavigate();
  return (
    <HomePage
      onRandomMatch={() => navigate('/preferences')}
      onFindByPlace={() => navigate('/map')}
      onSelectPlace={(place) => navigate('/restaurants/buddies', { state: { restaurant: place } })}
      onTabChange={(key) => {
        if (key === 'chat') navigate('/chats');
        if (key === 'archive') navigate('/archive');
      }}
    />
  );
}

function MapRoute() {
  const navigate = useNavigate();
  return (
    <MapPage
      onSelectRestaurant={(restaurant) =>
        navigate('/restaurants/buddies', { state: { restaurant } })
      }
      onShowList={() => navigate('/restaurants')}
      onTabChange={(key) => {
        if (key === 'home') navigate('/home');
        if (key === 'chat') navigate('/chats');
        if (key === 'archive') navigate('/archive');
      }}
    />
  );
}

function RestaurantListRoute() {
  const navigate = useNavigate();
  return (
    <RestaurantListPage
      onBack={() => navigate(-1)}
      onSelectRestaurant={(restaurant) =>
        navigate('/restaurants/buddies', { state: { restaurant } })
      }
    />
  );
}

function BuddyListRoute() {
  const navigate = useNavigate();
  const location = useLocation();
  const restaurant = location.state?.restaurant;
  return (
    <BuddyListPage
      restaurant={restaurant}
      onBack={() => navigate(-1)}
      onRequestSent={(payload) => navigate('/matching/sent', { state: payload })}
    />
  );
}

function ChatListRoute() {
  const navigate = useNavigate();
  return (
    <ChatListPage
      onOpenChat={(c) => navigate(`/chats/${c.id}`)}
      onTabChange={(key) => {
        if (key === 'home') navigate('/home');
        if (key === 'archive') navigate('/archive');
      }}
    />
  );
}

function ChatRoute() {
  const navigate = useNavigate();
  const location = useLocation();
  const { id } = useParams();
  const buddy = MOCK_BUDDIES.find((b) => b.id === id);
  const peer = buddy ? { emoji: buddy.emoji, name: buddy.name, online: true } : undefined;
  const restaurant = location.state?.restaurant;
  return <ChatPage peer={peer} restaurant={restaurant} onBack={() => navigate(-1)} />;
}

function MatchRequestSentRoute() {
  const navigate = useNavigate();
  const location = useLocation();
  const restaurant = location.state?.restaurant;
  const buddy = location.state?.buddy;
  return (
    <MatchRequestSentPage
      restaurant={restaurant}
      buddy={buddy}
      onGoToChat={() =>
        navigate(`/chats/${buddy?.id ?? 'mintchoco'}`, { state: { restaurant } })
      }
      onBackToList={() => navigate(-1)}
      onTabChange={(key) => {
        if (key === 'home') navigate('/home');
        if (key === 'chat') navigate('/chats');
        if (key === 'archive') navigate('/archive');
      }}
    />
  );
}

function ArchiveRoute() {
  const navigate = useNavigate();
  const { markRead } = useNotifications();
  return (
    <ArchivePage
      onOpenNotification={(n) => {
        markRead(n.id);
        navigate('/matching/complete', { state: { partner: n.payload?.partner } });
      }}
      onTabChange={(key) => {
        if (key === 'home') navigate('/home');
        if (key === 'chat') navigate('/chats');
      }}
    />
  );
}

export default function App() {
  return (
    <NotificationsProvider>
      <BrowserRouter>
        <div className="app-stage">
          <Routes>
            <Route path="/" element={<LandingRoute />} />
            <Route path="/login" element={<LoginRoute />} />
            <Route path="/forgot-password" element={<ForgotPasswordRoute />} />
            <Route path="/signup" element={<SignupRoute />} />
            <Route path="/signup/preferences" element={<SignupPreferencesRoute />} />
            <Route path="/preferences" element={<PreferenceSelectRoute />} />
            <Route path="/matching" element={<MatchingRoute />} />
            <Route path="/matching/complete" element={<MatchCompleteRoute />} />
            <Route path="/map" element={<MapRoute />} />
            <Route path="/restaurants" element={<RestaurantListRoute />} />
            <Route path="/restaurants/buddies" element={<BuddyListRoute />} />
            <Route path="/matching/sent" element={<MatchRequestSentRoute />} />
            <Route path="/chats" element={<ChatListRoute />} />
            <Route path="/chats/:id" element={<ChatRoute />} />
            <Route path="/home" element={<HomeRoute />} />
            <Route path="/archive" element={<ArchiveRoute />} />
            <Route path="/menu" element={<DevMenuPage />} />
          </Routes>
        </div>
      </BrowserRouter>
    </NotificationsProvider>
  );
}
