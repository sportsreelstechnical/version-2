interface AuthToggleProps {
  isSignUp: boolean;
  onToggle: (isSignUp: boolean) => void;
}

export function AuthToggle({ isSignUp, onToggle }: AuthToggleProps) {
  return (
    <div className="flex justify-center mb-6">
      <div className="bg-gray-800/50 backdrop-blur-sm border border-gray-700 rounded-xl p-1 inline-flex">
        <button
          onClick={() => onToggle(false)}
          className={`px-8 py-2.5 rounded-lg transition-all font-semibold ${
            !isSignUp
              ? 'bg-gradient-to-r from-red-500 to-pink-600 text-white shadow-lg shadow-red-500/30'
              : 'text-gray-400 hover:text-white'
          }`}
        >
          Login
        </button>
        <button
          onClick={() => onToggle(true)}
          className={`px-8 py-2.5 rounded-lg transition-all font-semibold ${
            isSignUp
              ? 'bg-gradient-to-r from-red-500 to-pink-600 text-white shadow-lg shadow-red-500/30'
              : 'text-gray-400 hover:text-white'
          }`}
        >
          Sign Up
        </button>
      </div>
    </div>
  );
}
