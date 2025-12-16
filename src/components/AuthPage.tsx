import { useState } from 'react';
import { ArrowLeft, Film } from 'lucide-react';
import { AuthToggle } from './auth/AuthToggle';
import { LoginForm } from './auth/LoginForm';
import { SignUpForm } from './auth/SignUpForm';
import { ScoutSignUpForm } from './signup/ScoutSignUpForm';
import { RoleSelection, UserType } from './auth/RoleSelection';

interface AuthPageProps {
  onBack: () => void;
  onSuccess: () => void;
}

export function AuthPage({ onBack, onSuccess }: AuthPageProps) {
  const [isSignUp, setIsSignUp] = useState(false);
  const [selectedRole, setSelectedRole] = useState<UserType | null>(null);

  const handleToggle = (newIsSignUp: boolean) => {
    setIsSignUp(newIsSignUp);
    setSelectedRole(null);
  };

  const handleRoleSelect = (role: UserType) => {
    setSelectedRole(role);
  };

  const handleRoleBack = () => {
    setSelectedRole(null);
  };

  const getTitle = () => {
    if (!isSignUp) return 'Welcome';
    if (!selectedRole) return 'Get Started';
    return selectedRole === 'team' ? 'Team Registration' : 'Scout Registration';
  };

  const getDescription = () => {
    if (!isSignUp) return 'Sign in to access your personalized dashboard';
    if (!selectedRole) return 'Choose how you want to join the platform';
    return selectedRole === 'team'
      ? 'Create your club account to get started'
      : 'Create your scout account to discover talent';
  };

  const renderForm = () => {
    if (!isSignUp) {
      return <LoginForm onSuccess={onSuccess} />;
    }

    if (!selectedRole) {
      return <RoleSelection onSelect={handleRoleSelect} onBack={() => setIsSignUp(false)} />;
    }

    if (selectedRole === 'team') {
      return <SignUpForm onSuccess={onSuccess} />;
    }

    return <ScoutSignUpForm onSuccess={onSuccess} />;
  };

  return (
    <div className="min-h-screen bg-black flex items-center justify-center p-4">
      <button
        onClick={onBack}
        className="fixed top-6 left-6 flex items-center space-x-2 text-gray-400 hover:text-white transition-colors px-4 py-2 border border-gray-800 rounded-full hover:border-gray-600 z-10"
      >
        <ArrowLeft className="w-4 h-4" />
        <span>Back to Home</span>
      </button>

      <div className="w-full max-w-6xl">
        {!selectedRole && <AuthToggle isSignUp={isSignUp} onToggle={handleToggle} />}

        {selectedRole && (
          <div className="text-center mb-6">
            <button
              onClick={handleRoleBack}
              className="text-gray-400 hover:text-white transition-colors text-sm flex items-center space-x-1 mx-auto"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Change role</span>
            </button>
          </div>
        )}

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-0 overflow-hidden rounded-2xl border border-gray-800">
          <div className="bg-gradient-to-b from-gray-900 to-black p-8 lg:p-12">
            <div className="max-w-md mx-auto">
              <div className="flex justify-center mb-6">
                <div className="w-16 h-16 bg-gradient-to-br from-red-500 to-pink-600 rounded-2xl flex items-center justify-center">
                  <Film className="w-8 h-8" />
                </div>
              </div>

              <div className="text-center mb-8">
                <h1 className="text-3xl font-bold mb-2">{getTitle()}</h1>
                <p className="text-gray-400">{getDescription()}</p>
              </div>

              <div className="transition-all duration-300">
                {renderForm()}
              </div>
            </div>
          </div>

          <div className="hidden lg:block relative overflow-hidden">
            <img
              src="https://images.pexels.com/photos/3621104/pexels-photo-3621104.jpeg?auto=compress&cs=tinysrgb&w=1200"
              alt="Sports action"
              className="absolute inset-0 w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
          </div>
        </div>
      </div>
    </div>
  );
}
