export interface ValidationResult {
  isValid: boolean;
  error?: string;
}

export const validateEmail = (email: string): ValidationResult => {
  if (!email) {
    return { isValid: false, error: 'Email is required' };
  }

  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(email)) {
    return { isValid: false, error: 'Please enter a valid email address' };
  }

  return { isValid: true };
};

export const validateName = (name: string): ValidationResult => {
  if (!name) {
    return { isValid: false, error: 'Full name is required' };
  }

  if (name.length < 2) {
    return { isValid: false, error: 'Name must be at least 2 characters' };
  }

  const nameRegex = /^[a-zA-Z\s]+$/;
  if (!nameRegex.test(name)) {
    return { isValid: false, error: 'Name can only contain letters' };
  }

  return { isValid: true };
};

export const validatePhone = (phone: string): ValidationResult => {
  if (!phone) {
    return { isValid: false, error: 'Phone number is required' };
  }

  const phoneRegex = /^\d{6,15}$/;
  if (!phoneRegex.test(phone)) {
    return { isValid: false, error: 'Please enter a valid phone number (6-15 digits)' };
  }

  return { isValid: true };
};

export const validateCountry = (country: string): ValidationResult => {
  if (!country) {
    return { isValid: false, error: 'Country is required' };
  }

  return { isValid: true };
};

export const validateClubName = (clubName: string): ValidationResult => {
  if (!clubName) {
    return { isValid: false, error: 'Club/Team name is required' };
  }

  if (clubName.length < 2) {
    return { isValid: false, error: 'Club name must be at least 2 characters' };
  }

  return { isValid: true };
};

export const validateSportType = (sportType: string): ValidationResult => {
  if (!sportType) {
    return { isValid: false, error: 'Sport type is required' };
  }

  return { isValid: true };
};

export const validateYearFounded = (year: string): ValidationResult => {
  if (!year) {
    return { isValid: false, error: 'Year founded is required' };
  }

  const yearNum = parseInt(year);
  const currentYear = new Date().getFullYear();

  if (isNaN(yearNum) || yearNum < 1800 || yearNum > currentYear) {
    return { isValid: false, error: `Year must be between 1800 and ${currentYear}` };
  }

  return { isValid: true };
};

export const validateLeague = (league: string): ValidationResult => {
  if (!league) {
    return { isValid: false, error: 'League/Division is required' };
  }

  return { isValid: true };
};

export interface PasswordStrength {
  score: number;
  label: string;
  color: string;
  requirements: {
    minLength: boolean;
    hasUpperCase: boolean;
    hasLowerCase: boolean;
    hasNumber: boolean;
    hasSpecialChar: boolean;
  };
}

export const validatePassword = (password: string): ValidationResult => {
  if (!password) {
    return { isValid: false, error: 'Password is required' };
  }

  if (password.length < 8) {
    return { isValid: false, error: 'Password must be at least 8 characters' };
  }

  const hasUpperCase = /[A-Z]/.test(password);
  const hasLowerCase = /[a-z]/.test(password);
  const hasNumber = /[0-9]/.test(password);
  const hasSpecialChar = /[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/.test(password);

  if (!hasUpperCase || !hasLowerCase || !hasNumber || !hasSpecialChar) {
    return {
      isValid: false,
      error: 'Password must contain uppercase, lowercase, number, and special character'
    };
  }

  return { isValid: true };
};

export const getPasswordStrength = (password: string): PasswordStrength => {
  const requirements = {
    minLength: password.length >= 8,
    hasUpperCase: /[A-Z]/.test(password),
    hasLowerCase: /[a-z]/.test(password),
    hasNumber: /[0-9]/.test(password),
    hasSpecialChar: /[!@#$%^&*()_+\-=\[\]{};':"\\|,.<>\/?]/.test(password),
  };

  const metRequirements = Object.values(requirements).filter(Boolean).length;

  let score = 0;
  let label = 'Weak';
  let color = 'red';

  if (metRequirements >= 5) {
    score = 4;
    label = 'Very Strong';
    color = 'green';
  } else if (metRequirements >= 4) {
    score = 3;
    label = 'Strong';
    color = 'lime';
  } else if (metRequirements >= 3) {
    score = 2;
    label = 'Medium';
    color = 'yellow';
  } else if (metRequirements >= 1) {
    score = 1;
    label = 'Weak';
    color = 'red';
  }

  return { score, label, color, requirements };
};

export const validatePasswordMatch = (password: string, confirmPassword: string): ValidationResult => {
  if (!confirmPassword) {
    return { isValid: false, error: 'Please confirm your password' };
  }

  if (password !== confirmPassword) {
    return { isValid: false, error: 'Passwords do not match' };
  }

  return { isValid: true };
};
