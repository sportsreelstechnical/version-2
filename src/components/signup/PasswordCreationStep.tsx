import { useState, useEffect } from 'react';
import { Eye, EyeOff, Check, X } from 'lucide-react';
import { validatePassword, validatePasswordMatch, getPasswordStrength } from '../../utils/validation';

export interface PasswordCreationData {
  password: string;
  confirmPassword: string;
}

interface PasswordCreationStepProps {
  data: PasswordCreationData;
  onUpdate: (data: PasswordCreationData) => void;
  onNext: () => void;
  onBack: () => void;
}

export function PasswordCreationStep({ data, onUpdate, onNext, onBack }: PasswordCreationStepProps) {
  const [formData, setFormData] = useState<PasswordCreationData>(data);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [errors, setErrors] = useState<Partial<Record<keyof PasswordCreationData, string>>>({});
  const [touched, setTouched] = useState<Partial<Record<keyof PasswordCreationData, boolean>>>({});

  const passwordStrength = getPasswordStrength(formData.password);

  useEffect(() => {
    onUpdate(formData);
  }, [formData, onUpdate]);

  const handleBlur = (field: keyof PasswordCreationData) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
    validateField(field, formData[field]);
  };

  const validateField = (field: keyof PasswordCreationData, value: string) => {
    let result;
    if (field === 'password') {
      result = validatePassword(value);
    } else {
      result = validatePasswordMatch(formData.password, value);
    }

    setErrors((prev) => ({
      ...prev,
      [field]: result.isValid ? undefined : result.error,
    }));
  };

  const handleChange = (field: keyof PasswordCreationData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (touched[field]) {
      validateField(field, value);
    }
    if (field === 'password' && touched.confirmPassword && formData.confirmPassword) {
      validateField('confirmPassword', formData.confirmPassword);
    }
  };

  const isFormValid = () => {
    const passwordValid = validatePassword(formData.password).isValid;
    const confirmPasswordValid = validatePasswordMatch(formData.password, formData.confirmPassword).isValid;
    return passwordValid && confirmPasswordValid;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    setTouched({
      password: true,
      confirmPassword: true,
    });

    validateField('password', formData.password);
    validateField('confirmPassword', formData.confirmPassword);

    if (isFormValid()) {
      onNext();
    }
  };

  const getStrengthBarColor = (index: number) => {
    if (index >= passwordStrength.score) return 'bg-gray-700';

    switch (passwordStrength.color) {
      case 'red':
        return 'bg-red-500';
      case 'yellow':
        return 'bg-yellow-500';
      case 'lime':
        return 'bg-lime-500';
      case 'green':
        return 'bg-green-500';
      default:
        return 'bg-gray-700';
    }
  };

  const getStrengthTextColor = () => {
    switch (passwordStrength.color) {
      case 'red':
        return 'text-red-500';
      case 'yellow':
        return 'text-yellow-500';
      case 'lime':
        return 'text-lime-500';
      case 'green':
        return 'text-green-500';
      default:
        return 'text-gray-500';
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className="block text-sm text-gray-400 mb-2">Create Password *</label>
        <div className="relative">
          <input
            type={showPassword ? 'text' : 'password'}
            value={formData.password}
            onChange={(e) => handleChange('password', e.target.value)}
            onBlur={() => handleBlur('password')}
            placeholder="Enter your password"
            className={`w-full bg-gray-800 border ${
              errors.password && touched.password ? 'border-red-500' : 'border-gray-700'
            } rounded-lg px-4 py-3 pr-12 text-white placeholder-gray-500 focus:outline-none focus:border-red-500 transition-colors`}
          />
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-white transition-colors"
          >
            {showPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
          </button>
        </div>
        {errors.password && touched.password && (
          <p className="text-red-500 text-xs mt-1">{errors.password}</p>
        )}

        {formData.password && (
          <div className="mt-3 space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs text-gray-400">Password Strength:</span>
              <span className={`text-xs font-semibold ${getStrengthTextColor()}`}>
                {passwordStrength.label}
              </span>
            </div>
            <div className="flex space-x-1">
              {[0, 1, 2, 3].map((index) => (
                <div
                  key={index}
                  className={`h-1.5 flex-1 rounded-full transition-colors ${getStrengthBarColor(index)}`}
                />
              ))}
            </div>
          </div>
        )}
      </div>

      <div className="bg-gray-800/50 border border-gray-700 rounded-lg p-4 space-y-2">
        <p className="text-xs text-gray-400 font-semibold mb-2">Password Requirements:</p>
        <div className="space-y-1.5">
          <div className="flex items-center space-x-2">
            {passwordStrength.requirements.minLength ? (
              <Check className="w-4 h-4 text-green-500" />
            ) : (
              <X className="w-4 h-4 text-gray-600" />
            )}
            <span
              className={`text-xs ${
                passwordStrength.requirements.minLength ? 'text-green-500' : 'text-gray-500'
              }`}
            >
              At least 8 characters
            </span>
          </div>
          <div className="flex items-center space-x-2">
            {passwordStrength.requirements.hasUpperCase ? (
              <Check className="w-4 h-4 text-green-500" />
            ) : (
              <X className="w-4 h-4 text-gray-600" />
            )}
            <span
              className={`text-xs ${
                passwordStrength.requirements.hasUpperCase ? 'text-green-500' : 'text-gray-500'
              }`}
            >
              One uppercase letter
            </span>
          </div>
          <div className="flex items-center space-x-2">
            {passwordStrength.requirements.hasLowerCase ? (
              <Check className="w-4 h-4 text-green-500" />
            ) : (
              <X className="w-4 h-4 text-gray-600" />
            )}
            <span
              className={`text-xs ${
                passwordStrength.requirements.hasLowerCase ? 'text-green-500' : 'text-gray-500'
              }`}
            >
              One lowercase letter
            </span>
          </div>
          <div className="flex items-center space-x-2">
            {passwordStrength.requirements.hasNumber ? (
              <Check className="w-4 h-4 text-green-500" />
            ) : (
              <X className="w-4 h-4 text-gray-600" />
            )}
            <span
              className={`text-xs ${
                passwordStrength.requirements.hasNumber ? 'text-green-500' : 'text-gray-500'
              }`}
            >
              One number
            </span>
          </div>
          <div className="flex items-center space-x-2">
            {passwordStrength.requirements.hasSpecialChar ? (
              <Check className="w-4 h-4 text-green-500" />
            ) : (
              <X className="w-4 h-4 text-gray-600" />
            )}
            <span
              className={`text-xs ${
                passwordStrength.requirements.hasSpecialChar ? 'text-green-500' : 'text-gray-500'
              }`}
            >
              One special character (!@#$%^&*)
            </span>
          </div>
        </div>
      </div>

      <div>
        <label className="block text-sm text-gray-400 mb-2">Confirm Password *</label>
        <div className="relative">
          <input
            type={showConfirmPassword ? 'text' : 'password'}
            value={formData.confirmPassword}
            onChange={(e) => handleChange('confirmPassword', e.target.value)}
            onBlur={() => handleBlur('confirmPassword')}
            placeholder="Re-enter your password"
            className={`w-full bg-gray-800 border ${
              errors.confirmPassword && touched.confirmPassword ? 'border-red-500' : 'border-gray-700'
            } rounded-lg px-4 py-3 pr-12 text-white placeholder-gray-500 focus:outline-none focus:border-red-500 transition-colors`}
          />
          <button
            type="button"
            onClick={() => setShowConfirmPassword(!showConfirmPassword)}
            className="absolute right-4 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-white transition-colors"
          >
            {showConfirmPassword ? <EyeOff className="w-5 h-5" /> : <Eye className="w-5 h-5" />}
          </button>
        </div>
        {errors.confirmPassword && touched.confirmPassword && (
          <p className="text-red-500 text-xs mt-1">{errors.confirmPassword}</p>
        )}
        {!errors.confirmPassword && touched.confirmPassword && formData.confirmPassword && (
          <div className="flex items-center space-x-2 mt-1">
            <Check className="w-4 h-4 text-green-500" />
            <p className="text-green-500 text-xs">Passwords match</p>
          </div>
        )}
      </div>

      <div className="flex space-x-3 mt-6">
        <button
          type="button"
          onClick={onBack}
          className="flex-1 border border-gray-700 py-3 rounded-lg font-semibold hover:border-red-500 transition-all"
        >
          Back
        </button>
        <button
          type="submit"
          disabled={!isFormValid()}
          className="flex-1 bg-gradient-to-r from-red-500 to-pink-600 py-3 rounded-lg font-semibold hover:shadow-lg hover:shadow-red-500/50 transition-all disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:shadow-none"
        >
          Next Step
        </button>
      </div>
    </form>
  );
}
