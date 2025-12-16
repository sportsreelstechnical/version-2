import { Users, Search } from 'lucide-react';

export type UserType = 'team' | 'scout';

interface RoleSelectionProps {
  onSelect: (role: UserType) => void;
  onBack: () => void;
}

export function RoleSelection({ onSelect, onBack }: RoleSelectionProps) {
  return (
    <div className="space-y-6">
      <div className="text-center mb-8">
        <h2 className="text-2xl font-bold mb-2">Choose Your Role</h2>
        <p className="text-gray-400 text-sm">Select how you want to join the platform</p>
      </div>

      <div className="grid grid-cols-1 gap-4">
        <button
          onClick={() => onSelect('team')}
          className="group relative bg-gradient-to-br from-gray-800 to-gray-900 border-2 border-gray-700 hover:border-red-500 rounded-xl p-6 transition-all duration-300 hover:shadow-lg hover:shadow-red-500/20 text-left"
        >
          <div className="flex items-start space-x-4">
            <div className="w-14 h-14 bg-gradient-to-br from-red-500 to-pink-600 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
              <Users className="w-7 h-7 text-white" />
            </div>
            <div className="flex-1">
              <h3 className="text-xl font-bold mb-2 group-hover:text-red-400 transition-colors">Sign up as Team</h3>
              <p className="text-gray-400 text-sm leading-relaxed">
                Register your club or team to showcase players, upload match videos, and connect with scouts worldwide.
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                <span className="text-xs px-2 py-1 bg-gray-700 rounded-full text-gray-300">Player Management</span>
                <span className="text-xs px-2 py-1 bg-gray-700 rounded-full text-gray-300">Video Upload</span>
                <span className="text-xs px-2 py-1 bg-gray-700 rounded-full text-gray-300">Analytics</span>
              </div>
            </div>
          </div>
        </button>

        <button
          onClick={() => onSelect('scout')}
          className="group relative bg-gradient-to-br from-gray-800 to-gray-900 border-2 border-gray-700 hover:border-blue-500 rounded-xl p-6 transition-all duration-300 hover:shadow-lg hover:shadow-blue-500/20 text-left"
        >
          <div className="flex items-start space-x-4">
            <div className="w-14 h-14 bg-gradient-to-br from-blue-500 to-cyan-600 rounded-xl flex items-center justify-center flex-shrink-0 group-hover:scale-110 transition-transform">
              <Search className="w-7 h-7 text-white" />
            </div>
            <div className="flex-1">
              <h3 className="text-xl font-bold mb-2 group-hover:text-blue-400 transition-colors">Sign up as Scout</h3>
              <p className="text-gray-400 text-sm leading-relaxed">
                Join as a talent scout to discover promising players, analyze performance data, and build your shortlist.
              </p>
              <div className="mt-3 flex flex-wrap gap-2">
                <span className="text-xs px-2 py-1 bg-gray-700 rounded-full text-gray-300">Player Discovery</span>
                <span className="text-xs px-2 py-1 bg-gray-700 rounded-full text-gray-300">AI Analysis</span>
                <span className="text-xs px-2 py-1 bg-gray-700 rounded-full text-gray-300">Shortlisting</span>
              </div>
            </div>
          </div>
        </button>
      </div>

      <button
        onClick={onBack}
        className="w-full border border-gray-700 py-3 rounded-lg font-semibold hover:border-red-500 transition-all mt-4"
      >
        Back
      </button>
    </div>
  );
}
