import { useState } from 'react';
import {
  LayoutDashboard,
  Users,
  Video,
  UserCircle,
  History,
  Search,
  TrendingUp,
  Settings,
  HelpCircle,
  LogOut,
  Film,
  Bell,
  Moon,
  Crown
} from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';

interface DashboardLayoutProps {
  children: React.ReactNode;
  activeTab: string;
  onTabChange: (tab: string) => void;
}

export function DashboardLayout({ children, activeTab, onTabChange }: DashboardLayoutProps) {
  const { user, signOut } = useAuth();
  const [showNotifications, setShowNotifications] = useState(false);

  const handleSignOut = async () => {
    try {
      await signOut();
    } catch (error) {
      console.error('Error signing out:', error);
    }
  };

  const mainMenuItems = [
    { id: 'dashboard', icon: LayoutDashboard, label: 'Dashboard', roles: ['team_manager', 'player', 'scout', 'super_admin', 'moderator'] },
    { id: 'players', icon: Users, label: 'Player Management', roles: ['team_manager', 'super_admin', 'moderator'] },
    { id: 'staff', icon: UserCircle, label: 'Staff Management', roles: ['team_manager', 'super_admin', 'moderator'] },
    { id: 'videos', icon: Video, label: 'Matches Upload', roles: ['team_manager', 'player'] },
  ];

  const clubMenuItems = [
    { id: 'profile', icon: UserCircle, label: 'Club Profile', roles: ['team_manager'] },
    { id: 'history', icon: History, label: 'Club History', roles: ['team_manager'] },
  ];

  const scoutingMenuItems = [
    { id: 'explore', icon: Search, label: 'Explore Talent', roles: ['scout', 'team_manager'] },
    { id: 'ai-scouting', icon: TrendingUp, label: 'AI Assisted Scouting', roles: ['scout', 'team_manager'] },
  ];

  const extrasMenuItems = [
    { id: 'settings', icon: Settings, label: 'Settings', roles: ['team_manager', 'player', 'scout', 'super_admin', 'moderator'] },
    { id: 'support', icon: HelpCircle, label: 'Support', roles: ['team_manager', 'player', 'scout', 'super_admin', 'moderator'] },
  ];

  const canAccessMenuItem = (roles: string[]) => {
    return user && roles.includes(user.role);
  };

  const filterMenuItems = (items: typeof mainMenuItems) => {
    return items.filter(item => canAccessMenuItem(item.roles));
  };

  const filteredMainMenuItems = filterMenuItems(mainMenuItems);
  const filteredClubMenuItems = filterMenuItems(clubMenuItems);
  const filteredScoutingMenuItems = filterMenuItems(scoutingMenuItems);
  const filteredExtrasMenuItems = filterMenuItems(extrasMenuItems);

  return (
    <div className="flex h-screen bg-black text-white">
      <aside className="w-64 bg-gradient-to-b from-gray-900 to-black border-r border-gray-800 flex flex-col">
        <div className="p-6 border-b border-gray-800">
          <div className="flex items-center space-x-3">
            <div className="w-10 h-10 bg-gradient-to-br from-red-500 to-pink-600 rounded-xl flex items-center justify-center">
              <Film className="w-6 h-6" />
            </div>
            <div>
              <div className="font-bold text-sm">SPORTS REELS</div>
            </div>
          </div>
        </div>

        <nav className="flex-1 overflow-y-auto py-4">
          {filteredMainMenuItems.length > 0 && (
            <div className="px-3 mb-6">
              <div className="text-xs font-semibold text-gray-500 uppercase mb-2 px-3">
                Main
              </div>
              {filteredMainMenuItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => onTabChange(item.id)}
                  className={`w-full flex items-center space-x-3 px-3 py-2.5 rounded-lg transition-all ${
                    activeTab === item.id
                      ? 'bg-gradient-to-r from-red-500/20 to-pink-600/20 text-red-500 border-l-4 border-red-500'
                      : 'text-gray-400 hover:text-white hover:bg-gray-800/50'
                  }`}
                >
                  <item.icon className="w-5 h-5" />
                  <span className="text-sm">{item.label}</span>
                </button>
              ))}
            </div>
          )}

          {filteredClubMenuItems.length > 0 && (
            <div className="px-3 mb-6">
              <div className="text-xs font-semibold text-gray-500 uppercase mb-2 px-3">
                Club
              </div>
              {filteredClubMenuItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => onTabChange(item.id)}
                  className={`w-full flex items-center space-x-3 px-3 py-2.5 rounded-lg transition-all ${
                    activeTab === item.id
                      ? 'bg-gradient-to-r from-red-500/20 to-pink-600/20 text-red-500 border-l-4 border-red-500'
                      : 'text-gray-400 hover:text-white hover:bg-gray-800/50'
                  }`}
                >
                  <item.icon className="w-5 h-5" />
                  <span className="text-sm">{item.label}</span>
                </button>
              ))}
            </div>
          )}

          {filteredScoutingMenuItems.length > 0 && (
            <div className="px-3 mb-6">
              <div className="text-xs font-semibold text-gray-500 uppercase mb-2 px-3">
                Scouting
              </div>
              {filteredScoutingMenuItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => onTabChange(item.id)}
                  className={`w-full flex items-center space-x-3 px-3 py-2.5 rounded-lg transition-all ${
                    activeTab === item.id
                      ? 'bg-gradient-to-r from-red-500/20 to-pink-600/20 text-red-500 border-l-4 border-red-500'
                      : 'text-gray-400 hover:text-white hover:bg-gray-800/50'
                  }`}
                >
                  <item.icon className="w-5 h-5" />
                  <span className="text-sm">{item.label}</span>
                </button>
              ))}
            </div>
          )}

          {filteredExtrasMenuItems.length > 0 && (
            <div className="px-3 mb-6">
              <div className="text-xs font-semibold text-gray-500 uppercase mb-2 px-3">
                Extras
              </div>
              {filteredExtrasMenuItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => onTabChange(item.id)}
                  className={`w-full flex items-center space-x-3 px-3 py-2.5 rounded-lg transition-all ${
                    activeTab === item.id
                      ? 'bg-gradient-to-r from-red-500/20 to-pink-600/20 text-red-500 border-l-4 border-red-500'
                      : 'text-gray-400 hover:text-white hover:bg-gray-800/50'
                  }`}
                >
                  <item.icon className="w-5 h-5" />
                  <span className="text-sm">{item.label}</span>
                </button>
              ))}
            </div>
          )}
        </nav>

        <div className="p-3 border-t border-gray-800">
          <div className="bg-gradient-to-r from-red-500 to-pink-600 rounded-xl p-4 mb-3">
            <div className="flex items-center justify-between mb-2">
              <Crown className="w-5 h-5" />
              <span className="text-xs font-semibold bg-white/20 px-2 py-1 rounded">Pro Plan</span>
            </div>
            <p className="text-xs mb-3">5 features used<br />Unlimited features available</p>
            <button className="w-full bg-white/20 hover:bg-white/30 px-3 py-2 rounded-lg text-xs font-semibold transition-all">
              Upgrade Plan
            </button>
          </div>

          <button
            onClick={handleSignOut}
            className="w-full flex items-center space-x-3 px-3 py-2.5 rounded-lg text-gray-400 hover:text-white hover:bg-gray-800/50 transition-all"
          >
            <LogOut className="w-5 h-5" />
            <span className="text-sm">Logout</span>
          </button>
        </div>
      </aside>

      <main className="flex-1 flex flex-col overflow-hidden">
        <header className="h-16 bg-gradient-to-b from-gray-900 to-black border-b border-gray-800 flex items-center justify-between px-6">
          <div className="flex items-center space-x-4">
            <div className="text-sm text-gray-400">
              Dashboard › <span className="text-white">Overview</span>
            </div>
          </div>

          <div className="flex items-center space-x-4">
            <button className="p-2 hover:bg-gray-800 rounded-lg transition-all">
              <Moon className="w-5 h-5" />
            </button>

            <button
              onClick={() => setShowNotifications(!showNotifications)}
              className="p-2 hover:bg-gray-800 rounded-lg transition-all relative"
            >
              <Bell className="w-5 h-5" />
              <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full"></span>
            </button>

            <div className="flex items-center space-x-3">
              <div className="text-right">
                <div className="text-sm font-semibold">{user?.name || 'User'}</div>
                <div className="text-xs text-gray-400 capitalize">{user?.role?.replace('_', ' ')}</div>
              </div>
              <div className="w-10 h-10 bg-gradient-to-br from-red-500 to-pink-600 rounded-full flex items-center justify-center">
                <span className="text-sm font-bold">{user?.name?.[0] || 'U'}</span>
              </div>
            </div>
          </div>
        </header>

        <div className="flex-1 overflow-auto bg-black">
          {children}
        </div>
      </main>
    </div>
  );
}
