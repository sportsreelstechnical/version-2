import { useState, useEffect, useRef } from 'react';
import { ChevronDown, Search, X } from 'lucide-react';
import { countries } from '../../utils/countryCodes';
import { validateName, validateEmail, validateCountry, validatePhone } from '../../utils/validation';

export interface ClubAdminData {
  fullName: string;
  email: string;
  country: string;
  phoneNumber: string;
}

interface ClubAdminStepProps {
  data: ClubAdminData;
  onUpdate: (data: ClubAdminData) => void;
  onNext: () => void;
}

export function ClubAdminStep({ data, onUpdate, onNext }: ClubAdminStepProps) {
  const [formData, setFormData] = useState<ClubAdminData>(data);
  const [errors, setErrors] = useState<Partial<Record<keyof ClubAdminData, string>>>({});
  const [touched, setTouched] = useState<Partial<Record<keyof ClubAdminData, boolean>>>({});
  const [countrySearch, setCountrySearch] = useState('');
  const [isCountryDropdownOpen, setIsCountryDropdownOpen] = useState(false);
  const countryDropdownRef = useRef<HTMLDivElement>(null);

  const selectedCountry = countries.find((c) => c.code === formData.country);

  const sortedCountries = [...countries].sort((a, b) => a.name.localeCompare(b.name));

  const filteredCountries = sortedCountries.filter((country) =>
    country.name.toLowerCase().includes(countrySearch.toLowerCase())
  );

  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (countryDropdownRef.current && !countryDropdownRef.current.contains(event.target as Node)) {
        setIsCountryDropdownOpen(false);
      }
    };

    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  useEffect(() => {
    onUpdate(formData);
  }, [formData, onUpdate]);

  const handleBlur = (field: keyof ClubAdminData) => {
    setTouched((prev) => ({ ...prev, [field]: true }));
    validateField(field, formData[field]);
  };

  const validateField = (field: keyof ClubAdminData, value: string) => {
    let result;
    switch (field) {
      case 'fullName':
        result = validateName(value);
        break;
      case 'email':
        result = validateEmail(value);
        break;
      case 'country':
        result = validateCountry(value);
        break;
      case 'phoneNumber':
        result = validatePhone(value);
        break;
      default:
        return;
    }

    setErrors((prev) => ({
      ...prev,
      [field]: result.isValid ? undefined : result.error,
    }));
  };

  const handleChange = (field: keyof ClubAdminData, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }));
    if (touched[field]) {
      validateField(field, value);
    }
  };

  const isFormValid = () => {
    const nameValid = validateName(formData.fullName).isValid;
    const emailValid = validateEmail(formData.email).isValid;
    const countryValid = validateCountry(formData.country).isValid;
    const phoneValid = validatePhone(formData.phoneNumber).isValid;
    return nameValid && emailValid && countryValid && phoneValid;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();

    setTouched({
      fullName: true,
      email: true,
      country: true,
      phoneNumber: true,
    });

    Object.keys(formData).forEach((key) => {
      validateField(key as keyof ClubAdminData, formData[key as keyof ClubAdminData]);
    });

    if (isFormValid()) {
      onNext();
    }
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div>
        <label className="block text-sm text-gray-400 mb-2">Full Name *</label>
        <input
          type="text"
          value={formData.fullName}
          onChange={(e) => handleChange('fullName', e.target.value)}
          onBlur={() => handleBlur('fullName')}
          placeholder="Enter your full name"
          className={`w-full bg-gray-800 border ${
            errors.fullName && touched.fullName ? 'border-red-500' : 'border-gray-700'
          } rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-red-500 transition-colors`}
        />
        {errors.fullName && touched.fullName && (
          <p className="text-red-500 text-xs mt-1">{errors.fullName}</p>
        )}
      </div>

      <div>
        <label className="block text-sm text-gray-400 mb-2">Email Address *</label>
        <input
          type="email"
          value={formData.email}
          onChange={(e) => handleChange('email', e.target.value)}
          onBlur={() => handleBlur('email')}
          placeholder="your.email@example.com"
          className={`w-full bg-gray-800 border ${
            errors.email && touched.email ? 'border-red-500' : 'border-gray-700'
          } rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-red-500 transition-colors`}
        />
        {errors.email && touched.email && (
          <p className="text-red-500 text-xs mt-1">{errors.email}</p>
        )}
      </div>

      <div>
        <label className="block text-sm text-gray-400 mb-2">Country *</label>
        <div className="relative" ref={countryDropdownRef}>
          <button
            type="button"
            onClick={() => setIsCountryDropdownOpen(!isCountryDropdownOpen)}
            onBlur={() => handleBlur('country')}
            className={`w-full bg-gray-800 border ${
              errors.country && touched.country ? 'border-red-500' : 'border-gray-700'
            } rounded-lg px-4 py-3 text-left flex items-center justify-between focus:outline-none focus:border-red-500 transition-colors`}
          >
            <span className={selectedCountry ? 'text-white' : 'text-gray-500'}>
              {selectedCountry ? `${selectedCountry.flag} ${selectedCountry.name}` : 'Select your country'}
            </span>
            <ChevronDown className={`w-5 h-5 text-gray-400 transition-transform ${isCountryDropdownOpen ? 'transform rotate-180' : ''}`} />
          </button>

          {isCountryDropdownOpen && (
            <div className="absolute z-10 w-full mt-2 bg-gray-800 border border-gray-700 rounded-lg shadow-lg overflow-hidden">
              <div className="p-2 border-b border-gray-700">
                <div className="relative">
                  <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                  <input
                    type="text"
                    value={countrySearch}
                    onChange={(e) => setCountrySearch(e.target.value)}
                    placeholder="Type to search countries..."
                    className="w-full bg-gray-900 border border-gray-700 rounded-lg pl-10 pr-8 py-2 text-white text-sm placeholder-gray-500 focus:outline-none focus:border-red-500"
                    onClick={(e) => e.stopPropagation()}
                  />
                  {countrySearch && (
                    <button
                      type="button"
                      onClick={(e) => {
                        e.stopPropagation();
                        setCountrySearch('');
                      }}
                      className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-white"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  )}
                </div>
              </div>
              <div className="max-h-60 overflow-y-auto">
                {filteredCountries.length > 0 ? (
                  filteredCountries.map((country) => (
                    <button
                      key={country.code}
                      type="button"
                      onClick={() => {
                        handleChange('country', country.code);
                        setIsCountryDropdownOpen(false);
                        setCountrySearch('');
                      }}
                      className={`w-full px-4 py-2.5 text-left hover:bg-gray-700 transition-colors flex items-center space-x-2 ${
                        formData.country === country.code ? 'bg-gray-700' : ''
                      }`}
                    >
                      <span className="text-xl">{country.flag}</span>
                      <span className="text-white text-sm">{country.name}</span>
                      <span className="text-gray-500 text-xs ml-auto">{country.dialCode}</span>
                    </button>
                  ))
                ) : (
                  <div className="px-4 py-3 text-center text-gray-500 text-sm">
                    No countries found
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
        {errors.country && touched.country && (
          <p className="text-red-500 text-xs mt-1">{errors.country}</p>
        )}
      </div>

      <div>
        <label className="block text-sm text-gray-400 mb-2">Phone Number *</label>
        <div className="flex space-x-2">
          <div className="w-24 bg-gray-800 border border-gray-700 rounded-lg px-3 py-3 text-gray-400 flex items-center justify-center">
            {selectedCountry ? selectedCountry.dialCode : '+1'}
          </div>
          <input
            type="tel"
            value={formData.phoneNumber}
            onChange={(e) => {
              const value = e.target.value.replace(/\D/g, '');
              handleChange('phoneNumber', value);
            }}
            onBlur={() => handleBlur('phoneNumber')}
            placeholder="1234567890"
            className={`flex-1 bg-gray-800 border ${
              errors.phoneNumber && touched.phoneNumber ? 'border-red-500' : 'border-gray-700'
            } rounded-lg px-4 py-3 text-white placeholder-gray-500 focus:outline-none focus:border-red-500 transition-colors`}
          />
        </div>
        {errors.phoneNumber && touched.phoneNumber && (
          <p className="text-red-500 text-xs mt-1">{errors.phoneNumber}</p>
        )}
      </div>

      <button
        type="submit"
        disabled={!isFormValid()}
        className="w-full bg-gradient-to-r from-red-500 to-pink-600 py-3 rounded-lg font-semibold hover:shadow-lg hover:shadow-red-500/50 transition-all disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:shadow-none mt-6"
      >
        Next Step
      </button>
    </form>
  );
}
