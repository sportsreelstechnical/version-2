import { useState, useEffect } from 'react';
import { ChevronDown } from 'lucide-react';
import { validateClubName, validateSportType, validateYearFounded, validateLeague } from '../../utils/validation';
import { sportsData, getLeaguesBySport, getDivisionsByLeague } from '../../utils/sportsData';

export interface ClubDetailsData {
  clubName: string;
  sportType: string;
  yearFounded: string;
  league: string;
  division: string;
}

interface ClubDetailsStepProps {
  data: ClubDetailsData;
  onUpdate: (data: ClubDetailsData) => void;
  onComplete: () => void;
  onBack: () => void;
  loading?: boolean;
}

export function ClubDetailsStep({ data, onUpdate, onComplete, onBack, loading }: ClubDetailsStepProps) {
  const [formData, setFormData] = useState<ClubDetailsData>(data);
  const [errors, setErrors] = useState<Partial<Record<keyof ClubDetailsData, string>>>({});
  const [touched, setTouched] = useState<Partial<Record<keyof ClubDetailsData, boolean>>>({});

  const availableLeagues = getLeaguesBySport(formData.sportType);
  const availableDivisions = getDivisionsByLeague(formData.sportType, formData.league);

  useEffect(() => {
    onUpdate(formData);
  }, [formData, onUpdate]);

  const handleBlur = (field: keyof ClubDetailsData) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
    validateField(field, formData[field]);
  };

  const validateField = (field: keyof ClubDetailsData, value: string) => {
    let result;
    switch (field) {
      case 'clubName':
        result = validateClubName(value);
        break;
      case 'sportType':
        result = validateSportType(value);
        break;
      case 'yearFounded':
        result = validateYearFounded(value);
        break;
      case 'league':
      case 'division':
        result = validateLeague(value);
        break;
      default:
        return;
    }

    setErrors((prev) => ({
      ...prev,
      [field]: result.isValid ? undefined : result.error,
    }));
  };

  const handleChange = (field: keyof ClubDetailsData, value: string) => {
    setFormData((prev) => {
      const newData = { ...prev, [field]: value };

      if (field === 'sportType') {
        newData.league = '';
        newData.division = '';
      }

      if (field === 'league') {
        newData.division = '';
      }

      return newData;
    });

    if (touched[field]) {
      validateField(field, value);
    }
  };

  const isFormValid = () => {
    const clubNameValid = validateClubName(formData.clubName).isValid;
    const sportTypeValid = validateSportType(formData.sportType).isValid;
    const yearValid = validateYearFounded(formData.yearFounded).isValid;
    const leagueValid = validateLeague(formData.league).isValid;
    const divisionValid = validateLeague(formData.division).isValid;
    return clubNameValid && sportTypeValid && yearValid && leagueValid && divisionValid;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    setTouched({
      clubName: true,
      sportType: true,
      yearFounded: true,
      league: true,
      division: true,
    });

    Object.keys(formData).forEach((key) => {
      validateField(key as keyof ClubDetailsData, formData[key as keyof ClubDetailsData]);
    });

    if (isFormValid()) {
      onComplete();
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className="block text-sm text-gray-400 mb-2">Club/Team Name *</label>
        <input
          type="text"
          value={formData.clubName}
          onChange={(e) => handleChange('clubName', e.target.value)}
          onBlur={() => handleBlur('clubName')}
          placeholder="Enter your club or team name"
          className={`w-full bg-gray-800 border ${
            errors.clubName && touched.clubName ? 'border-red-500' : 'border-gray-700'
          } rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-red-500 transition-colors`}
        />
        {errors.clubName && touched.clubName && (
          <p className="text-red-500 text-xs mt-1">{errors.clubName}</p>
        )}
      </div>

      <div>
        <label className="block text-sm text-gray-400 mb-2">Sport Type *</label>
        <div className="relative">
          <select
            value={formData.sportType}
            onChange={(e) => handleChange('sportType', e.target.value)}
            onBlur={() => handleBlur('sportType')}
            className={`w-full bg-gray-800 border ${
              errors.sportType && touched.sportType ? 'border-red-500' : 'border-gray-700'
            } rounded-lg px-4 py-3 text-white appearance-none focus:outline-none focus:border-red-500 transition-colors cursor-pointer`}
          >
            <option value="">Select sport type</option>
            {sportsData.map((sport) => (
              <option key={sport.id} value={sport.id}>
                {sport.icon} {sport.name}
              </option>
            ))}
          </select>
          <ChevronDown className="absolute right-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400 pointer-events-none" />
        </div>
        {errors.sportType && touched.sportType && (
          <p className="text-red-500 text-xs mt-1">{errors.sportType}</p>
        )}
      </div>

      {formData.sportType && (
        <div>
          <label className="block text-sm text-gray-400 mb-2">League *</label>
          <div className="relative">
            <select
              value={formData.league}
              onChange={(e) => handleChange('league', e.target.value)}
              onBlur={() => handleBlur('league')}
              className={`w-full bg-gray-800 border ${
                errors.league && touched.league ? 'border-red-500' : 'border-gray-700'
              } rounded-lg px-4 py-3 text-white appearance-none focus:outline-none focus:border-red-500 transition-colors cursor-pointer`}
            >
              <option value="">Select league</option>
              {availableLeagues.map((league) => (
                <option key={league.id} value={league.id}>
                  {league.name}
                </option>
              ))}
            </select>
            <ChevronDown className="absolute right-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400 pointer-events-none" />
          </div>
          {errors.league && touched.league && (
            <p className="text-red-500 text-xs mt-1">{errors.league}</p>
          )}
        </div>
      )}

      {formData.league && availableDivisions.length > 0 && (
        <div>
          <label className="block text-sm text-gray-400 mb-2">Division *</label>
          <div className="relative">
            <select
              value={formData.division}
              onChange={(e) => handleChange('division', e.target.value)}
              onBlur={() => handleBlur('division')}
              className={`w-full bg-gray-800 border ${
                errors.division && touched.division ? 'border-red-500' : 'border-gray-700'
              } rounded-lg px-4 py-3 text-white appearance-none focus:outline-none focus:border-red-500 transition-colors cursor-pointer`}
            >
              <option value="">Select division</option>
              {availableDivisions.map((division) => (
                <option key={division.id} value={division.id}>
                  {division.name}
                </option>
              ))}
            </select>
            <ChevronDown className="absolute right-4 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400 pointer-events-none" />
          </div>
          {errors.division && touched.division && (
            <p className="text-red-500 text-xs mt-1">{errors.division}</p>
          )}
        </div>
      )}

      <div>
        <label className="block text-sm text-gray-400 mb-2">Year Founded *</label>
        <input
          type="text"
          value={formData.yearFounded}
          onChange={(e) => {
            const value = e.target.value.replace(/\D/g, '').slice(0, 4);
            handleChange('yearFounded', value);
          }}
          onBlur={() => handleBlur('yearFounded')}
          placeholder="e.g., 1995"
          maxLength={4}
          className={`w-full bg-gray-800 border ${
            errors.yearFounded && touched.yearFounded ? 'border-red-500' : 'border-gray-700'
          } rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-red-500 transition-colors`}
        />
        {errors.yearFounded && touched.yearFounded && (
          <p className="text-red-500 text-xs mt-1">{errors.yearFounded}</p>
        )}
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
