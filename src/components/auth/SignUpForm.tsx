import { useState } from 'react';
import { ProgressIndicator } from '../common/ProgressIndicator';
import { ClubAdminStep, ClubAdminData } from '../signup/ClubAdminStep';
import { PasswordCreationStep, PasswordCreationData } from '../signup/PasswordCreationStep';
import { ClubDetailsStep, ClubDetailsData } from '../signup/ClubDetailsStep';
import { useAuth } from '../../contexts/AuthContext';
import { supabase } from '../../lib/supabase';

interface SignUpFormProps {
  onSuccess: () => void;
}

export function SignUpForm({ onSuccess }: SignUpFormProps) {
  const [currentStep, setCurrentStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const { signUp } = useAuth();

  const [adminData, setAdminData] = useState<ClubAdminData>({
    fullName: '',
    email: '',
    country: '',
    phoneNumber: '',
  });

  const [passwordData, setPasswordData] = useState<PasswordCreationData>({
    password: '',
    confirmPassword: '',
  });

  const [clubData, setClubData] = useState<ClubDetailsData>({
    clubName: '',
    sportType: '',
    yearFounded: '',
    league: '',
    division: '',
  });

  const handleAdminNext = () => {
    setCurrentStep(2);
  };

  const handlePasswordNext = () => {
    setCurrentStep(3);
  };

  const handlePasswordBack = () => {
    setCurrentStep(1);
  };

  const handleClubBack = () => {
    setCurrentStep(2);
  };

  const handleComplete = async () => {
    setError('');
    setLoading(true);

    try {
      // Check for existing user in public.users table
      const { data: existingUser } = await supabase
        .from('users')
        .select('email')
        .eq('email', adminData.email)
        .maybeSingle();

      if (existingUser) {
        setError('An account with this email already exists');
        setLoading(false);
        return;
      }

      // Create auth user and profile
      await signUp(
        adminData.email,
        passwordData.password,
        adminData.fullName,
        'team_manager'
      );

      // Get the newly created user
      const { data: { user } } = await supabase.auth.getUser();

      if (user) {
        // Create club record
        const { error: clubError } = await supabase.from('clubs').insert({
          name: clubData.clubName,
          sport_type: clubData.sportType,
          year_founded: parseInt(clubData.yearFounded),
          league: clubData.league,
          division: clubData.division,
          admin_id: user.id,
          country: adminData.country,
        });

        if (clubError) {
          throw clubError;
        }

        // Update user with phone number
        const { error: updateError } = await supabase.from('users').update({
          phone: `${adminData.country}:${adminData.phoneNumber}`,
        }).eq('id', user.id);

        if (updateError) {
          throw updateError;
        }

        // Small delay to ensure all database operations are committed
        await new Promise(resolve => setTimeout(resolve, 500));

        // Show success message
        showSuccessToast();

        // Navigation will happen automatically when AuthContext updates user state
        // The loading state will remain true briefly while the AuthContext loads the profile
      }
    } catch (err: any) {
      console.error('Registration error:', err);
      setError(err.message || 'Failed to complete registration');
      setLoading(false);
    }
  };

  const showSuccessToast = () => {
    const toast = document.createElement('div');
    toast.className = 'fixed top-4 right-4 bg-gradient-to-r from-green-500 to-emerald-600 text-white px-6 py-3 rounded-lg shadow-lg z-50 animate-slide-in';
    toast.textContent = 'Club registration successful!';
    document.body.appendChild(toast);

    setTimeout(() => {
      toast.remove();
    }, 3000);
  };

  return (
    <div className="space-y-6">
      <ProgressIndicator
        currentStep={currentStep}
        totalSteps={3}
        steps={['Admin Info', 'Password', 'Club Info']}
      />

      {error && (
        <div className="bg-red-500/10 border border-red-500 rounded-lg p-3 text-red-500 text-sm">
          {error}
        </div>
      )}

      {currentStep === 1 && (
        <ClubAdminStep
          data={adminData}
          onUpdate={setAdminData}
          onNext={handleAdminNext}
        />
      )}

      {currentStep === 2 && (
        <PasswordCreationStep
          data={passwordData}
          onUpdate={setPasswordData}
          onNext={handlePasswordNext}
          onBack={handlePasswordBack}
        />
      )}

      {currentStep === 3 && (
        <ClubDetailsStep
          data={clubData}
          onUpdate={setClubData}
          onComplete={handleComplete}
          onBack={handleClubBack}
          loading={loading}
        />
      )}
    </div>
  );
}
