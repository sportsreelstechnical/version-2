import { useState } from 'react';
import { AuthProvider, useAuth } from './contexts/AuthContext';
import { LandingPage } from './components/LandingPage';
import { AuthPage } from './components/AuthPage';
import { DashboardLayout } from './components/Dashboard/DashboardLayout';
import { DashboardOverview } from './components/Dashboard/DashboardOverview';
import { TeamManagerDashboard } from './components/Dashboard/TeamManagerDashboard';
import { PlayerDashboard } from './components/Dashboard/PlayerDashboard';
import { ScoutDashboard } from './components/Dashboard/ScoutDashboard';
import { PlayerManagement } from './components/Dashboard/PlayerManagement';
import { StaffManagement } from './components/Dashboard/StaffManagement';
import { MatchesUpload } from './components/Dashboard/MatchesUpload';
import { ClubProfile } from './components/Dashboard/ClubProfile';
import { ClubHistory } from './components/Dashboard/ClubHistory';
import { ExploreTalent } from './components/Dashboard/ExploreTalent';
import { AIScoutingPage } from './components/Dashboard/AIScoutingPage';
import { SettingsPage } from './components/Dashboard/SettingsPage';
import { SupportPage } from './components/Dashboard/SupportPage';

function AppContent() {
  const { user, loading } = useAuth();
  const [showAuthPage, setShowAuthPage] = useState(false);
  const [activeTab, setActiveTab] = useState('dashboard');

  if (loading) {
    return (
      <div className="min-h-screen bg-black flex items-center justify-center">
        <div className="text-center">
          <div className="w-16 h-16 border-4 border-red-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
          <p className="text-white">Loading...</p>
        </div>
      </div>
    );
  }

  if (!user) {
    if (showAuthPage) {
      return (
        <AuthPage
          onBack={() => setShowAuthPage(false)}
          onSuccess={() => {}}
        />
      );
    }

    return <LandingPage onGetStarted={() => setShowAuthPage(true)} />;
  }

  const getDashboardComponent = () => {
    if (!user) return null;

    switch (user.role) {
      case 'team_manager':
        return <TeamManagerDashboard />;
      case 'player':
        return <PlayerDashboard />;
      case 'scout':
        return <ScoutDashboard />;
      case 'super_admin':
      case 'moderator':
        return <DashboardOverview />;
      default:
        return <DashboardOverview />;
    }
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return getDashboardComponent();
      case 'players':
        return <PlayerManagement />;
      case 'staff':
        return <StaffManagement />;
      case 'videos':
        return <MatchesUpload />;
      case 'profile':
        return <ClubProfile />;
      case 'history':
        return <ClubHistory />;
      case 'explore':
        return <ExploreTalent />;
      case 'ai-scouting':
        return <AIScoutingPage />;
      case 'settings':
        return <SettingsPage />;
      case 'support':
        return <SupportPage />;
      default:
        return getDashboardComponent();
    }
  };

  return (
    <DashboardLayout activeTab={activeTab} onTabChange={setActiveTab}>
      {renderContent()}
    </DashboardLayout>
  );
}

function App() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}

export default App;
