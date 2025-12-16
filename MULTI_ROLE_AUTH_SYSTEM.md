# Multi-Role Authentication System

This document describes the comprehensive multi-role authentication system implemented for the Sports Reels platform.

## Overview

The platform supports three distinct user types with specific registration and login workflows:

1. **Teams** - Organizations that manage players
2. **Scouts** - Independent users who evaluate players
3. **Players** - Athletes managed by teams

## Authentication Workflows

### Registration

#### Teams
- **Self-Registration**: Teams can register through the signup form
- **Required Information**:
  - Admin details (name, email, country, phone)
  - Password creation
  - Club details (name, sport, year founded, league, division)
- **Process**:
  1. Fill out admin information
  2. Create secure password
  3. Provide club details
  4. System creates team manager account and club record
  5. Initial wallet with 10 tokens created automatically

#### Scouts
- **Self-Registration**: Scouts can register through the signup form
- **Required Information**:
  - Personal details (name, email, country, phone)
  - Password creation
  - Experience information (organization, specialization, years of experience, bio)
- **Process**:
  1. Fill out scout information
  2. Create secure password
  3. Provide experience details
  4. System creates scout account and profile
  5. Initial wallet with 10 tokens created automatically

#### Players
- **Cannot Self-Register**: Players are added by team managers
- **Process**:
  1. Team manager adds player through Player Management interface
  2. Optional: Team can create login account for player
  3. If account creation enabled:
     - System generates secure 12-character password
     - Creates authentication account automatically
     - Creates user record and wallet
     - Links player profile to user account
     - Displays credentials to team manager
     - Team manager shares credentials with player

### Login Access

#### Teams
- Log in using email and password created during signup
- Select "Team Manager/Administrator" role during login
- Must accept terms and conditions
- Access full team management dashboard

#### Scouts
- Log in using email and password created during signup
- Select "Scout/Agent" role during login
- Must accept terms and conditions
- Access scout dashboard and talent exploration features

#### Players
- Log in using email provided by team
- Use default password provided by team OR team-reset password
- Select "Player" role during login
- Must accept terms and conditions
- Access player-specific dashboard
- Can change password after first login

## Player Management System

### Adding Players

Team managers can add players through the Player Management interface:

1. Navigate to Player Management
2. Click "Add Player" button
3. Fill in player details:
   - First name, last name (required)
   - Position (required)
   - Jersey number, date of birth, nationality
   - Height, weight, preferred foot
4. **Optional**: Enable "Create login account for this player"
5. If account creation enabled:
   - Provide player email address
   - System automatically generates secure password
   - Credentials displayed after creation
   - Copy credentials to share with player

### Password Management

Team managers have full control over player passwords:

#### Viewing Players with Accounts
- Players with login accounts show a key icon
- Key icon indicates password management is available

#### Resetting Player Passwords
1. Click the key icon on player card (grid view) or in actions (table view)
2. Confirm password reset action
3. System generates new secure password
4. New credentials displayed to team manager
5. Copy password to share with player
6. Player receives notification (if email integration enabled)

### Password Generation

All default and reset passwords follow these security requirements:
- **Length**: 12 characters
- **Composition**:
  - At least 1 uppercase letter (A-Z, excluding I, O)
  - At least 1 lowercase letter (a-z, excluding i, l, o)
  - At least 1 number (2-9, excluding 0, 1)
  - At least 1 special character (!@#$%&*)
- **Randomization**: Characters shuffled for unpredictability

## Security Features

### Row Level Security (RLS)

All database tables have RLS enabled with appropriate policies:

#### Users Table
- Users can view and update their own profile
- Super admins can view all users

#### Players Table
- Authenticated users can view all players
- Only team managers can manage their own team's players
- Players can view their own profile

#### Teams Table
- Anyone can view verified teams
- Team managers can update their own teams
- Team managers can create teams

### Authentication Security

1. **Password Hashing**: All passwords stored using Supabase Auth hashing
2. **Email Verification**: Optional (disabled by default for easier onboarding)
3. **Session Management**: Secure JWT-based sessions
4. **Role-Based Access**: Strict role checking on all sensitive operations
5. **Token Wallet**: Each user receives initial 10 tokens for platform features

## Technical Implementation

### Key Files

#### Utilities
- `/src/utils/passwordUtils.ts` - Password generation and type definitions
- `/src/utils/validation.ts` - Email and password validation

#### Services
- `/src/services/playerAccountService.ts` - Player account creation and management

#### Components
- `/src/components/Dashboard/PlayerManagement.tsx` - Main player management interface
- `/src/components/auth/LoginForm.tsx` - Login form with role selection
- `/src/components/auth/SignUpForm.tsx` - Team manager signup flow
- `/src/components/signup/ScoutSignUpForm.tsx` - Scout signup flow

#### Edge Functions
- `/supabase/functions/send-player-credentials` - Email notification system

### API Functions

#### `createPlayerAccount(email, firstName, lastName)`
Creates a new player authentication account
- Checks for existing email
- Generates secure password
- Creates Supabase Auth user
- Creates user record in database
- Creates token wallet
- Returns credentials and userId

#### `resetPlayerPassword(userId, email)`
Resets a player's password
- Generates new secure password
- Updates Supabase Auth password
- Updates user record
- Returns new password

## Email Notifications

The system includes an edge function for sending player credentials via email:

**Endpoint**: `/functions/v1/send-player-credentials`

**Usage**:
```typescript
const response = await fetch(
  `${supabaseUrl}/functions/v1/send-player-credentials`,
  {
    method: 'POST',
    headers: {
      'Authorization': `Bearer ${supabaseAnonKey}`,
      'Content-Type': 'application/json',
    },
    body: JSON.stringify({
      to: playerEmail,
      playerName: fullName,
      email: playerEmail,
      password: generatedPassword,
      teamName: clubName,
    }),
  }
);
```

**Note**: Email sending requires integration with an email service provider (e.g., SendGrid, Resend, AWS SES).

## User Experience Flow

### Team Manager Onboarding
1. Visit registration page
2. Complete 3-step signup process
3. Receive confirmation
4. Automatically logged in
5. Access team dashboard
6. Add players and staff
7. Manage player accounts

### Scout Onboarding
1. Visit registration page
2. Select scout role
3. Complete 3-step signup process
4. Receive confirmation
5. Automatically logged in
6. Access scout dashboard
7. Browse talent marketplace

### Player Onboarding
1. Team manager creates player account
2. Player receives credentials (email/manually)
3. Visit login page
4. Select "Player" role
5. Enter email and temporary password
6. Accept terms and conditions
7. Access player dashboard
8. Recommended: Change password in settings

## Best Practices

### For Team Managers
1. Always create player accounts when adding players
2. Securely share credentials with players
3. Use password reset if player forgets password
4. Keep player information up to date
5. Review player access regularly

### For Players
1. Change default password immediately after first login
2. Use strong, unique password
3. Do not share account credentials
4. Contact team manager if locked out
5. Keep profile information current

### For Scouts
1. Complete profile thoroughly for better visibility
2. Keep specialization information updated
3. Maintain professional communication
4. Follow platform guidelines

## Troubleshooting

### Common Issues

**Player cannot login**
- Verify player account was created (check for key icon)
- Confirm correct email address
- Try password reset if forgotten
- Check caps lock and typing accuracy

**Password reset not working**
- Ensure player has active user account
- Check database connectivity
- Verify RLS policies are correct
- Check edge function logs

**Account creation fails**
- Email may already exist in system
- Check network connectivity
- Verify database permissions
- Review error message for specific issue

## Future Enhancements

1. **Email Integration**: Connect with email service provider for automatic credential delivery
2. **SMS Notifications**: Send password reset codes via SMS
3. **Two-Factor Authentication**: Add optional 2FA for enhanced security
4. **Password Change Requirement**: Force password change on first login
5. **Account Deactivation**: Soft delete for temporary suspensions
6. **Audit Logging**: Track password resets and login attempts
7. **Bulk Player Import**: CSV upload for multiple players
8. **Player Self-Service**: Password reset via email link

## Support

For technical support or questions about the authentication system:
- Review this documentation
- Check database migration files for schema details
- Examine RLS policies for access control
- Review edge function logs for email issues
- Contact system administrator for assistance
