import { useState } from 'react';
import { ProgressIndicator } from '../common/ProgressIndicator';
import { ScoutInfoStep, ScoutInfoData } from './ScoutInfoStep';
import { PasswordCreationStep, PasswordCreationData } from './PasswordCreationStep';
import { ScoutExperienceStep, ScoutExperienceData } from './ScoutExperienceStep';
import { useAuth } from '../../contexts/AuthContext';
import { supabase } from '../../lib/supabase';

interface ScoutSignUpFormProps {
  onSuccess: () => void;
}

export function ScoutSignUpForm({ onSuccess }: ScoutSignUpFormProps) {
  const [currentStep, setCurrentStep] = useState(1);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const { signUp } = useAuth();

  const [scoutInfo, setScoutInfo] = useState<ScoutInfoData>({
    fullName: '',
    email: '',
    country: '',
    phoneNumber: '',
  });

  const [passwordData, setPasswordData] = useState<PasswordCreationData>({
    password: '',
    confirmPassword: '',
  });

  const [experienceData, setExperienceData] = useState<ScoutExperienceData>({
    organization: '',
    specialization: '',
    yearsExperience: '',
    bio: '',
  });

  const handleInfoNext = () => {
    setCurrentStep(2);
  };

  const handlePasswordNext = () => {
    setCurrentStep(3);
  };

  const handlePasswordBack = () => {
    setCurrentStep(1);
  };

  const handleExperienceBack = () => {
    setCurrentStep(2);
  };

  const handleComplete = async () => {
    setError('');
    setLoading(true);

    try {
      const { data: existingUser } = await supabase
        .from('users')
        .select('email')
        .eq('email', scoutInfo.email)
        .maybeSingle();

      if (existingUser) {
        setError('An account with this email already exists');
        setLoading(false);
        return;
      }

      await signUp(
        scoutInfo.email,
        passwordData.password,
        scoutInfo.fullName,
        'scout'
      );

      const { data: { user } } = await supabase.auth.getUser();

      if (user) {
        const { error: profileError } = await supabase.from('scout_profiles').insert({
          user_id: user.id,
          organization: experienceData.organization,
          specialization: experienceData.specialization,
          years_experience: parseInt(experienceData.yearsExperience),
          bio: experienceData.bio,
        });

        if (profileError) {
          throw profileError;
        }

        const { error: updateError } = await supabase.from('users').update({
          phone: `${scoutInfo.country}:${scoutInfo.phoneNumber}`,
        }).eq('id', user.id);

        if (updateError) {
          throw updateError;
        }

        // Small delay to ensure all database operations are committed
        await new Promise(resolve => setTimeout(resolve, 500));

        showSuccessToast();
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
    toast.textContent = 'Scout registration successful!';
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
        steps={['Scout Info', 'Password', 'Experience']}
      />

      {error && (
        <div className="bg-red-500/10 border border-red-500 rounded-lg p-3 text-red-500 text-sm">
          {error}
        </div>
      )}

      {currentStep === 1 && (
        <ScoutInfoStep
          data={scoutInfo}
          onUpdate={setScoutInfo}
          onNext={handleInfoNext}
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
        <ScoutExperienceStep
          data={experienceData}
          onUpdate={setExperienceData}
          onComplete={handleComplete}
          onBack={handleExperienceBack}
          loading={loading}
        />
      )}
    </div>
  );
}
