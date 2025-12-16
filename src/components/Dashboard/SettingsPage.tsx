import { useState } from 'react';
import { User, Lock, Bell, Globe, CreditCard, Download, Shield } from 'lucide-react';
import { useAuth } from '../../contexts/AuthContext';

export function SettingsPage() {
  const { user } = useAuth();
  const [activeTab, setActiveTab] = useState('account');

  return (
    <div className="p-6">
      <div className="mb-6">
        <h1 className="text-3xl font-bold mb-1">Settings</h1>
        <p className="text-gray-400">Manage your account and preferences</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        <div className="lg:col-span-1">
          <div className="bg-gradient-to-b from-gray-900 to-black border border-gray-800 rounded-xl p-2">
            <nav className="space-y-1">
              {[
                { id: 'account', label: 'Account', icon: User },
                { id: 'security', label: 'Security', icon: Lock },
                { id: 'notifications', label: 'Notifications', icon: Bell },
                { id: 'preferences', label: 'Preferences', icon: Globe },
                { id: 'billing', label: 'Billing', icon: CreditCard },
                { id: 'data', label: 'Data & Privacy', icon: Shield },
              ].map((tab) => (
                <button
                  key={tab.id}
                  onClick={() => setActiveTab(tab.id)}
                  className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg transition-all ${
                    activeTab === tab.id
                      ? 'bg-gradient-to-r from-red-500 to-pink-600 text-white'
                      : 'text-gray-400 hover:text-white hover:bg-gray-800'
                  }`}
                >
                  <tab.icon className="w-5 h-5" />
                  <span>{tab.label}</span>
                </button>
              ))}
            </nav>
          </div>
        </div>

        <div className="lg:col-span-3">
          <div className="bg-gradient-to-b from-gray-900 to-black border border-gray-800 rounded-xl p-6">
            {activeTab === 'account' && (
              <div>
                <h2 className="text-2xl font-bold mb-6">Account Settings</h2>
                <div className="space-y-6">
                  <div>
                    <label className="block text-sm text-gray-400 mb-2">Full Name</label>
                    <input
                      type="text"
                      defaultValue={user?.name || ''}
                      className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-red-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm text-gray-400 mb-2">Email Address</label>
                    <input
                      type="email"
                      defaultValue={user?.email || ''}
                      className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-red-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm text-gray-400 mb-2">Role</label>
                    <input
                      type="text"
                      value={user?.role || ''}
                      disabled
                      className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-gray-500"
                    />
                  </div>
                  <button className="bg-gradient-to-r from-red-500 to-pink-600 px-6 py-3 rounded-lg font-semibold hover:shadow-lg hover:shadow-red-500/50 transition-all">
                    Save Changes
                  </button>
                </div>
              </div>
            )}

            {activeTab === 'security' && (
              <div>
                <h2 className="text-2xl font-bold mb-6">Security Settings</h2>
                <div className="space-y-6">
                  <div>
                    <label className="block text-sm text-gray-400 mb-2">Current Password</label>
                    <input
                      type="password"
                      placeholder="Enter current password"
                      className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-red-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm text-gray-400 mb-2">New Password</label>
                    <input
                      type="password"
                      placeholder="Enter new password"
                      className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-red-500"
                    />
                  </div>
                  <div>
                    <label className="block text-sm text-gray-400 mb-2">Confirm New Password</label>
                    <input
                      type="password"
                      placeholder="Confirm new password"
                      className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-red-500"
                    />
                  </div>
                  <button className="bg-gradient-to-r from-red-500 to-pink-600 px-6 py-3 rounded-lg font-semibold hover:shadow-lg hover:shadow-red-500/50 transition-all">
                    Update Password
                  </button>
                </div>
              </div>
            )}

            {activeTab === 'notifications' && (
              <div>
                <h2 className="text-2xl font-bold mb-6">Notification Preferences</h2>
                <div className="space-y-4">
                  {[
                    { label: 'Email Notifications', description: 'Receive updates via email' },
                    { label: 'Match Updates', description: 'Notifications about match uploads and analysis' },
                    { label: 'Player Activity', description: 'Updates when players join or leave' },
                    { label: 'Scouting Reports', description: 'AI-generated scouting recommendations' },
                    { label: 'System Updates', description: 'Important system announcements' },
                  ].map((item, idx) => (
                    <div key={idx} className="flex items-center justify-between p-4 bg-gray-800/50 rounded-lg">
                      <div>
                        <h3 className="font-semibold mb-1">{item.label}</h3>
                        <p className="text-sm text-gray-400">{item.description}</p>
                      </div>
                      <label className="relative inline-flex items-center cursor-pointer">
                        <input type="checkbox" defaultChecked className="sr-only peer" />
                        <div className="w-11 h-6 bg-gray-700 peer-focus:outline-none rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-gradient-to-r peer-checked:from-red-500 peer-checked:to-pink-600"></div>
                      </label>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {activeTab === 'preferences' && (
              <div>
                <h2 className="text-2xl font-bold mb-6">Application Preferences</h2>
                <div className="space-y-6">
                  <div>
                    <label className="block text-sm text-gray-400 mb-2">Language</label>
                    <select className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-red-500">
                      <option>English</option>
                      <option>Spanish</option>
                      <option>French</option>
                      <option>German</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm text-gray-400 mb-2">Time Zone</label>
                    <select className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-red-500">
                      <option>UTC (GMT+0:00)</option>
                      <option>EST (GMT-5:00)</option>
                      <option>PST (GMT-8:00)</option>
                      <option>CET (GMT+1:00)</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm text-gray-400 mb-2">Date Format</label>
                    <select className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-red-500">
                      <option>MM/DD/YYYY</option>
                      <option>DD/MM/YYYY</option>
                      <option>YYYY-MM-DD</option>
                    </select>
                  </div>
                  <button className="bg-gradient-to-r from-red-500 to-pink-600 px-6 py-3 rounded-lg font-semibold hover:shadow-lg hover:shadow-red-500/50 transition-all">
                    Save Preferences
                  </button>
                </div>
              </div>
            )}

            {activeTab === 'billing' && (
              <div>
                <h2 className="text-2xl font-bold mb-6">Billing & Subscription</h2>
                <div className="bg-gradient-to-br from-red-500/10 to-pink-600/10 border border-red-500/20 rounded-lg p-6 mb-6">
                  <div className="flex items-center justify-between">
                    <div>
                      <h3 className="text-xl font-bold mb-1">Pro Plan</h3>
                      <p className="text-gray-400">Active until December 31, 2024</p>
                    </div>
                    <div className="text-right">
                      <div className="text-3xl font-bold">$49</div>
                      <div className="text-gray-400 text-sm">/month</div>
                    </div>
                  </div>
                </div>
                <div className="space-y-4">
                  <button className="w-full border border-gray-700 py-3 rounded-lg font-semibold hover:border-red-500 transition-all">
                    Upgrade Plan
                  </button>
                  <button className="w-full border border-gray-700 py-3 rounded-lg font-semibold hover:border-red-500 transition-all">
                    View Billing History
                  </button>
                  <button className="w-full border border-red-500 text-red-500 py-3 rounded-lg font-semibold hover:bg-red-500/10 transition-all">
                    Cancel Subscription
                  </button>
                </div>
              </div>
            )}

            {activeTab === 'data' && (
              <div>
                <h2 className="text-2xl font-bold mb-6">Data & Privacy</h2>
                <div className="space-y-6">
                  <div className="p-4 bg-gray-800/50 rounded-lg">
                    <h3 className="font-semibold mb-2">Export Your Data</h3>
                    <p className="text-sm text-gray-400 mb-4">
                      Download a copy of all your data including players, matches, and videos
                    </p>
                    <button className="flex items-center space-x-2 border border-gray-700 px-4 py-2 rounded-lg hover:border-red-500 transition-all">
                      <Download className="w-4 h-4" />
                      <span>Request Export</span>
                    </button>
                  </div>
                  <div className="p-4 bg-red-500/10 border border-red-500/20 rounded-lg">
                    <h3 className="font-semibold mb-2 text-red-500">Delete Account</h3>
                    <p className="text-sm text-gray-400 mb-4">
                      Permanently delete your account and all associated data
                    </p>
                    <button className="border border-red-500 text-red-500 px-4 py-2 rounded-lg hover:bg-red-500/10 transition-all">
                      Delete Account
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
