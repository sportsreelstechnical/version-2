# Authentication Flow Documentation

## Overview
The Sports Reels platform implements a role-based authentication system with three primary user types: Club/Team Managers, Scouts/Agents, and Players.

## User Roles

### 1. Club/Team Manager (`team_manager`)
- Can sign up independently
- Manages team profile and roster
- Can add players and create login accounts for them
- Access to team management features

### 2. Scout/Agent (`scout`)
- Can sign up independently
- Browse transfer marketplace
- View player analytics
- Create shortlists and reports
- Purchase tokens for premium features

### 3. Player (`player`)
- **Cannot sign up independently**
- Added by Club/Team Manager
- Receives default login credentials from their club
- Read-only access to their own profile and tagged videos

## Login Flow

### For Club Managers and Scouts
1. Navigate to login page
2. Select role: "Club/Team Manager" or "Scout/Agent"
3. Enter email and password
4. Access personalized dashboard

### For Players
1. Receive login credentials from club manager
2. Navigate to login page
3. Select role: "Player"
4. Enter provided email and temporary password
5. Recommended to change password after first login

## Sign Up Flow

### Available for: Club Managers and Scouts Only
1. Navigate to sign up page
2. Select role: "Club/Team Manager" or "Scout/Agent"
3. Enter full name
4. Enter email address
5. Create password (min 6 characters)
6. Accept terms and conditions
7. Account created with $10 starter tokens

### Not Available for: Players
- Players cannot create their own accounts
- Must be added by a club manager
- Ensures proper team management and verification

## Adding Players (Club Manager Feature)

### Steps to Add a Player
1. Navigate to Player Management
2. Click "Add Player" button
3. Fill in player details:
   - First Name *
   - Last Name *
   - Position *
   - Jersey Number
   - Date of Birth
   - Nationality
   - Height (cm)
   - Weight (kg)
   - Preferred Foot

### Creating Player Login Account
1. Check "Create login account for this player"
2. Enter player's email address
3. Submit form
4. System generates random 12-character password
5. Credentials displayed to manager:
   - Email address
   - Temporary password
6. Manager copies and shares credentials with player
7. Player receives $10 starter tokens automatically

### Password Generation
- Random 12-character password
- Excludes ambiguous characters (0, O, I, l)
- Easy to type and communicate
- Player should change after first login

## Security Features

### Authentication
- JWT-based authentication via Supabase
- Secure password hashing
- Session management with auto-refresh
- Role-based access control

### Row Level Security (RLS)
- Database policies restrict access by role
- Players can only view their own data
- Managers can only manage their team's data
- Scouts have read access to marketplace

### Account Creation
- Email validation required
- Password strength requirements
- Automatic wallet creation with starter tokens
- Audit trail of all account actions

## User Experience Flow

```
Landing Page
    |
    ├── Login Button (for existing users)
    |   └── Login Modal
    |       ├── Select Role: Club/Scout/Player
    |       ├── Enter Email & Password
    |       └── Access Dashboard
    |
    └── Sign Up Button (for new users)
        └── Sign Up Modal
            ├── Select Role: Club/Scout only
            ├── Enter Name, Email & Password
            ├── Accept Terms
            └── Create Account → Dashboard
```

## Best Practices

### For Club Managers
1. Create player accounts immediately when adding to roster
2. Share credentials securely (in person or encrypted message)
3. Remind players to change password after first login
4. Keep player email addresses up to date

### For Players
1. Change temporary password immediately after first login
2. Use a strong, unique password
3. Keep login credentials secure
4. Report any access issues to club manager

### For Scouts
1. Complete profile after sign up
2. Add payment method for token purchases
3. Set up notifications for new listings
4. Build shortlists before contacting teams

## API Integration

### Sign Up Endpoint
```typescript
signUp(email: string, password: string, name: string, role: UserRole)
- Creates Supabase auth account
- Inserts user profile in database
- Creates token wallet with $10 bonus
- Returns user session
```

### Sign In Endpoint
```typescript
signIn(email: string, password: string)
- Validates credentials via Supabase
- Loads user profile from database
- Updates last login timestamp
- Returns user session
```

### Create Player Account
```typescript
- Generates random password
- Creates Supabase auth account
- Creates user profile (role: player)
- Creates token wallet
- Links to player roster entry
- Returns credentials to manager
```

## Troubleshooting

### Common Issues

**"Email already exists"**
- User already has an account
- Try logging in instead
- Use password reset if needed

**"Invalid credentials"**
- Check email spelling
- Verify password (case-sensitive)
- Ensure correct role selected

**"Player cannot sign up"**
- Expected behavior
- Contact club manager for account creation
- Provide email address to manager

**"Password too weak"**
- Minimum 6 characters required
- Use combination of letters and numbers
- Avoid common passwords

## Future Enhancements

1. **Two-Factor Authentication (2FA)**
   - SMS verification
   - Authenticator app support
   - Email verification codes

2. **Password Reset Flow**
   - Forgot password link
   - Email verification
   - Secure reset process

3. **Social Authentication**
   - Google Sign-In
   - Apple Sign-In
   - LinkedIn for professional users

4. **Bulk Player Import**
   - CSV upload with email addresses
   - Automatic account creation
   - Batch credential generation

5. **Player Self-Service**
   - Password change interface
   - Profile update permissions
   - Notification preferences
