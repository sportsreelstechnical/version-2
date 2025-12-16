# Developer Guide - Dual Sign-Up System

## Quick Start

### Testing Team Registration
1. Navigate to the application
2. Click "Get Started"
3. Click "Sign Up"
4. Select "Sign up as Team" (red card with Users icon)
5. Complete 3 steps:
   - Admin Info: Name, email, country, phone
   - Password: Create secure password
   - Club Details: Club name, sport, league, division
6. Submit and verify redirect to Team Manager Dashboard

### Testing Scout Registration
1. Navigate to the application
2. Click "Get Started"
3. Click "Sign Up"
4. Select "Sign up as Scout" (blue card with Search icon)
5. Complete 3 steps:
   - Scout Info: Name, email, country, phone
   - Password: Create secure password
   - Experience: Organization, specialization, years, bio
6. Submit and verify redirect to Scout Dashboard

## Code Architecture

### Component Hierarchy

```
App.tsx
└── AuthProvider
    └── AppContent
        ├── LandingPage (if not authenticated)
        └── AuthPage (if showing auth)
            ├── AuthToggle (Sign In / Sign Up toggle)
            ├── RoleSelection (if Sign Up selected)
            │   ├── Team Card → SignUpForm
            │   └── Scout Card → ScoutSignUpForm
            ├── SignUpForm (Team Registration)
            │   ├── ClubAdminStep
            │   ├── PasswordCreationStep
            │   └── ClubDetailsStep
            └── ScoutSignUpForm (Scout Registration)
                ├── ScoutInfoStep
                ├── PasswordCreationStep
                └── ScoutExperienceStep
```

### State Management

#### AuthContext (`src/contexts/AuthContext.tsx`)
- Manages global authentication state
- Provides `user` object with role information
- Handles sign up, sign in, sign out operations
- Automatically loads user profile after authentication

**Key Methods:**
```typescript
signUp(email, password, name, role: UserRole)
signIn(email, password)
signOut()
updateProfile(updates)
```

#### Local Form State
Each sign-up form manages its own state:
- Step navigation (currentStep)
- Form data for each step
- Loading states
- Error messages
- Validation states

### Data Flow

#### Team Registration
```
User submits → SignUpForm
  ↓
1. Check email uniqueness in users table
  ↓
2. Create auth user via signUp()
  ↓
3. Insert profile in users table (role: 'team_manager')
  ↓
4. Insert club record in clubs table
  ↓
5. Update user with phone number
  ↓
6. Show success toast
  ↓
7. AuthContext auto-loads profile
  ↓
8. App.tsx routes to TeamManagerDashboard
```

#### Scout Registration
```
User submits → ScoutSignUpForm
  ↓
1. Check email uniqueness in users table
  ↓
2. Create auth user via signUp()
  ↓
3. Insert profile in users table (role: 'scout')
  ↓
4. Insert scout profile in scout_profiles table
  ↓
5. Update user with phone number
  ↓
6. Show success toast
  ↓
7. AuthContext auto-loads profile
  ↓
8. App.tsx routes to ScoutDashboard
```

## Database Operations

### Creating a Team User

```typescript
// 1. Sign up with Supabase Auth
await signUp(email, password, name, 'team_manager');

// 2. Create club record
await supabase.from('clubs').insert({
  name: clubData.clubName,
  sport_type: clubData.sportType,
  year_founded: parseInt(clubData.yearFounded),
  league: clubData.league,
  division: clubData.division,
  admin_id: user.id,
  country: adminData.country,
});

// 3. Update user with phone
await supabase.from('users').update({
  phone: `${country}:${phoneNumber}`,
}).eq('id', user.id);
```

### Creating a Scout User

```typescript
// 1. Sign up with Supabase Auth
await signUp(email, password, name, 'scout');

// 2. Create scout profile
await supabase.from('scout_profiles').insert({
  user_id: user.id,
  organization: experienceData.organization,
  specialization: experienceData.specialization,
  years_experience: parseInt(experienceData.yearsExperience),
  bio: experienceData.bio,
});

// 3. Update user with phone
await supabase.from('users').update({
  phone: `${country}:${phoneNumber}`,
}).eq('id', user.id);
```

## Validation System

### Shared Validators (`src/utils/validation.ts`)

```typescript
validateName(name: string)
validateEmail(email: string)
validateCountry(code: string)
validatePhone(phone: string)
validatePassword(password: string)
validatePasswordMatch(password: string, confirm: string)
```

### Custom Validators

Each component implements field-specific validation:
- Inline validation on blur
- Real-time validation after first blur
- Form-level validation before submission
- Visual error states and messages

## Styling Patterns

### Color Scheme
- **Team/General:** Red gradient (`from-red-500 to-pink-600`)
- **Scout:** Blue gradient (`from-blue-500 to-cyan-600`)
- **Background:** Black with gray gradients
- **Inputs:** Gray-800 background, Gray-700 borders
- **Text:** White primary, Gray-400 secondary

### Button States
```css
.primary-button {
  @apply bg-gradient-to-r from-red-500 to-pink-600
         py-3 rounded-lg font-semibold
         hover:shadow-lg hover:shadow-red-500/50
         transition-all
         disabled:opacity-50 disabled:cursor-not-allowed;
}
```

### Form Inputs
```css
.form-input {
  @apply w-full bg-gray-800 border border-gray-700
         rounded-lg px-4 py-3 text-white
         placeholder-gray-500
         focus:outline-none focus:border-red-500
         transition-colors;
}
```

## Error Handling

### Common Error Scenarios

1. **Email Already Exists**
   ```typescript
   if (existingUser) {
     setError('An account with this email already exists');
     return;
   }
   ```

2. **Validation Errors**
   - Display inline below each field
   - Prevent form submission
   - Clear visual indicators

3. **Network Errors**
   - Caught in try/catch blocks
   - Displayed in error banner
   - Loading states cleared

4. **Database Errors**
   - Logged to console
   - User-friendly message displayed
   - Transaction rollback where applicable

## Testing

### Manual Testing Checklist

**Team Registration:**
- [ ] All validation rules work
- [ ] Can navigate back/forward between steps
- [ ] Data persists when going back
- [ ] Email uniqueness is checked
- [ ] Club is created with correct data
- [ ] User is redirected to correct dashboard
- [ ] Success toast appears

**Scout Registration:**
- [ ] All validation rules work
- [ ] Can navigate back/forward between steps
- [ ] Data persists when going back
- [ ] Email uniqueness is checked
- [ ] Scout profile is created with correct data
- [ ] User is redirected to correct dashboard
- [ ] Success toast appears

**Role Selection:**
- [ ] Both cards are visible and clickable
- [ ] Can change role before completing
- [ ] Correct form displays for each role
- [ ] Back button returns to role selection

### Database Verification Queries

```sql
-- Check if user was created
SELECT * FROM users WHERE email = 'test@example.com';

-- Check if club was created (for team)
SELECT * FROM clubs WHERE admin_id = 'user-uuid';

-- Check if scout profile was created (for scout)
SELECT * FROM scout_profiles WHERE user_id = 'user-uuid';

-- Check user role
SELECT email, role FROM users WHERE email = 'test@example.com';
```

## Common Customizations

### Adding a New Field to Team Registration

1. Update `ClubAdminData` or `ClubDetailsData` interface
2. Add field to initial state
3. Add input to relevant step component
4. Add validation function
5. Update database insert in `SignUpForm.handleComplete()`

### Adding a New Field to Scout Registration

1. Update `ScoutInfoData` or `ScoutExperienceData` interface
2. Add field to initial state
3. Add input to relevant step component
4. Add validation function
5. Update database insert in `ScoutSignUpForm.handleComplete()`

### Changing Role Selection UI

Edit `src/components/auth/RoleSelection.tsx`:
- Modify card designs
- Update feature lists
- Change icons or colors
- Add more options

### Customizing Dashboard Routing

Edit `src/App.tsx` `getDashboardComponent()`:
```typescript
switch (user.role) {
  case 'team_manager':
    return <TeamManagerDashboard />;
  case 'scout':
    return <ScoutDashboard />;
  // Add new roles here
}
```

## Security Considerations

### Row Level Security (RLS)
- All tables have RLS enabled
- Users can only access their own data
- Scouts can view verified scout profiles
- Teams can view verified teams

### Password Security
- Minimum 8 characters
- Requires uppercase, lowercase, number, special char
- Hashed before storage (handled by Supabase Auth)
- Never exposed in client code

### Input Sanitization
- All inputs validated before submission
- Type checking via TypeScript
- SQL injection prevented by Supabase client
- XSS protection via React

## Performance Optimization

### Best Practices Implemented
- Lazy loading of dashboard components
- Debounced validation
- Minimal re-renders with proper state management
- Indexed database queries
- Optimized Supabase queries (maybeSingle vs single)

### Bundle Size
- Current production bundle: ~412 KB (gzipped: ~105 KB)
- CSS bundle: ~25 KB (gzipped: ~5 KB)

## Troubleshooting

### Build Errors

**"Cannot find module"**
- Ensure all imports are correct
- Check file paths and extensions
- Run `npm install` to restore dependencies

**TypeScript Errors**
- Check interface definitions match usage
- Verify all required props are passed
- Use `npm run typecheck` for detailed errors

### Runtime Errors

**"User profile not found"**
- Check if profile was created in database
- Verify RLS policies allow reading
- Ensure user ID matches between auth and profile

**"Cannot read property of undefined"**
- Add null checks for user object
- Verify data exists before accessing
- Use optional chaining (?.)

### Database Errors

**"duplicate key value violates unique constraint"**
- Email already exists
- Check email uniqueness before signup

**"permission denied for table"**
- RLS policies not configured correctly
- Check policies in migration files

## Support Resources

- **Supabase Docs:** https://supabase.com/docs
- **React Docs:** https://react.dev
- **Tailwind CSS:** https://tailwindcss.com/docs
- **TypeScript:** https://www.typescriptlang.org/docs

---

*Last Updated: 2025-12-11*
