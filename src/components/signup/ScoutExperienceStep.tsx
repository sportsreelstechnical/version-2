import { useState, useEffect } from 'react';
import { ChevronDown } from 'lucide-react';
import { sportsData } from '../../utils/sportsData';

export interface ScoutExperienceData {
  organization: string;
  specialization: string;
  yearsExperience: string;
  bio: string;
}

interface ScoutExperienceStepProps {
  data: ScoutExperienceData;
  onUpdate: (data: ScoutExperienceData) => void;
  onComplete: () => void;
  onBack: () => void;
  loading?: boolean;
}

export function ScoutExperienceStep({ data, onUpdate, onComplete, onBack, loading }: ScoutExperienceStepProps) {
  const [formData, setFormData] = useState<ScoutExperienceData>(data);
  const [errors, setErrors] = useState<Partial<Record<keyof ScoutExperienceData, string>>>({});
  const [touched, setTouched] = useState<Partial<Record<keyof ScoutExperienceData, boolean>>>({});

  useEffect(() => {
    onUpdate(formData);
  }, [formData, onUpdate]);

  const handleBlur = (field: keyof ScoutExperienceData) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
    validateField(field, formData[field]);
  };

  const validateField = (field: keyof ScoutExperienceData, value: string) => {
    let error: string | undefined;

    switch (field) {
      case 'organization':
        if (!value.trim()) {
          error = 'Organization is required';
        } else if (value.trim().length < 2) {
          error = 'Organization must be at least 2 characters';
        }
        break;
      case 'specialization':
        if (!value) {
          error = 'Specialization is required';
        }
        break;
      case 'yearsExperience':
        if (!value) {
          error = 'Years of experience is required';
        } else if (parseInt(value) < 0) {
          error = 'Years cannot be negative';
        } else if (parseInt(value) > 100) {
          error = 'Please enter a valid number of years';
        }
        break;
      case 'bio':
        if (!value.trim()) {
          error = 'Bio is required';
        } else if (value.trim().length < 20) {
          error = 'Bio must be at least 20 characters';
        } else if (value.trim().length > 500) {
          error = 'Bio must not exceed 500 characters';
        }
        break;
      default:
        break;
    }

    setErrors((prev) => ({
      ...prev,
      [field]: error,
    }));
  };

  const handleChange = (field: keyof ScoutExperienceData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (touched[field]) {
      validateField(field, value);
    }
  };

  const isFormValid = () => {
    return (
      formData.organization.trim().length >= 2 &&
      formData.specialization &&
      formData.yearsExperience &&
      parseInt(formData.yearsExperience) >= 0 &&
      parseInt(formData.yearsExperience) <= 100 &&
      formData.bio.trim().length >= 20 &&
      formData.bio.trim().length <= 500
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    setTouched({
      organization: true,
      specialization: true,
      yearsExperience: true,
      bio: true,
    });

    Object.keys(formData).forEach((key) => {
      validateField(key as keyof ScoutExperienceData, formData[key as keyof ScoutExperienceData]);
    });

    if (isFormValid()) {
      onComplete();
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className="block text-sm text-gray-400 mb-2">Organization/Agency *</label>
        <input
          type="text"
          value={formData.organization}
          onChange={(e) => handleChange('organization', e.target.value)}
          onBlur={() => handleBlur('organization')}
          placeholder="e.g., Independent Scout, Sports Agency Name"
          className={`w-full bg-gray-800 border ${
            errors.organization && touched.organization ? 'border-red-500' : 'border-gray-700'
          } rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-red-500 transition-colors`}
        />
        {errors.organization && touched.organization && (
          <p className="text-red-500 text-xs mt-1">{errors.organization}</p>
        )}
      </div>

      <div>
        <label className="block text-sm text-gray-400 mb-2">Sport Specialization *</label>
        <div className="relative">
          <select
            value={formData.specialization}
            onChange={(e) => handleChange('specialization', e.target.value)}
            onBlur={() => handleBlur('specialization')}
            className={`w-full bg-gray-800 border ${
              errors.specialization && touched.specialization ? 'border-red-500' : 'border-gray-700'
            } rounded-lg px-4 py-3 text-white appearance-none focus:outline-none focus:border-red-500 transition-colors cursor-pointer`}
          >
            <option value="">Select your sport specialization</option>
            {sportsData.map((sport) => (
              <option key={sport.id} value={sport.id}>
                {sport.icon} {sport.name}
              </option>
            ))}
          </select>
          <ChevronDown className="absolute right-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400 pointer-events-none" />
        </div>
        {errors.specialization && touched.specialization && (
          <p className="text-red-500 text-xs mt-1">{errors.specialization}</p>
        )}
      </div>

      <div>
        <label className="block text-sm text-gray-400 mb-2">Years of Experience *</label>
        <input
          type="number"
          min="0"
          max="100"
          value={formData.yearsExperience}
          onChange={(e) => handleChange('yearsExperience', e.target.value)}
          onBlur={() => handleBlur('yearsExperience')}
          placeholder="e.g., 5"
          className={`w-full bg-gray-800 border ${
            errors.yearsExperience && touched.yearsExperience ? 'border-red-500' : 'border-gray-700'
          } rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-red-500 transition-colors`}
        />
        {errors.yearsExperience && touched.yearsExperience && (
          <p className="text-red-500 text-xs mt-1">{errors.yearsExperience}</p>
        )}
      </div>

      <div>
        <label className="block text-sm text-gray-400 mb-2">Professional Bio *</label>
        <textarea
          value={formData.bio}
          onChange={(e) => handleChange('bio', e.target.value)}
          onBlur={() => handleBlur('bio')}
          placeholder="Tell us about your scouting experience, expertise, and what you're looking for..."
          rows={5}
          className={`w-full bg-gray-800 border ${
            errors.bio && touched.bio ? 'border-red-500' : 'border-gray-700'
          } rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-red-500 transition-colors resize-none`}
        />
        <div className="flex justify-between items-center mt-1">
          <div>
            {errors.bio && touched.bio && (
              <p className="text-red-500 text-xs">{errors.bio}</p>
            )}
          </div>
          <p className={`text-xs ${
            formData.bio.length > 500 ? 'text-red-500' : 'text-gray-400'
          }`}>
            {formData.bio.length}/500
          </p>
        </div>
      </div>

      <div className="flex space-x-3 mt-6">
        <button
          type="button"
          onClick={onBack}
          disabled={loading}
          className="flex-1 border border-gray-700 py-3 rounded-lg font-semibold hover:border-red-500 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
        >
          Back
        </button>
        <button
          type="submit"
          disabled={!isFormValid() || loading}
          className="flex-1 bg-gradient-to-r from-red-500 to-pink-600 py-3 rounded-lg font-semibold hover:shadow-lg hover:shadow-red-500/50 transition-all disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:shadow-none flex items-center justify-center"
        >
          {loading ? (
            <div className="w-6 h-6 border-2 border-white border-t-transparent rounded-full animate-spin" />
          ) : (
            'Complete Registration'
          )}
        </button>
      </div>
    </form>
  );
}
