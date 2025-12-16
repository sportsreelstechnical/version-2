# Sports Reels - AI-Powered Sports Talent Platform

A comprehensive sports scouting and player development platform with team management, video analytics, transfer marketplace, and tokenized payments.

## Current Implementation Status

### Completed Features

#### 1. Database Schema (PostgreSQL via Supabase)
- **Users table**: Role-based authentication (super_admin, team_manager, scout, player, moderator)
- **Teams table**: Team profiles with verification and profile completion tracking
- **Players table**: Comprehensive player profiles with contracts and market values
- **Videos table**: Video uploads with metadata and processing status
- **Video tags table**: Player tagging with timestamps and bounding boxes
- **Analyses table**: Performance metrics, heatmaps, and ratings
- **Transfer listings table**: Marketplace with prediction scoring
- **Message threads & messages**: Secure communication with moderation
- **Token wallets & transactions**: Payment system with $10 starter bonus
- **Shortlists table**: Scout player tracking
- **Row Level Security (RLS)**: Comprehensive security policies for all tables

#### 2. Authentication System
- JWT-based authentication via Supabase
- Role-based access control
- Automatic wallet creation with $10 starter tokens
- Session management with auto-refresh
- Profile management

#### 3. Landing Page
- Hero section with compelling value proposition
- About section
- Features showcase
- Pricing plans (Team $200/mo, Scout $500/mo)
- Testimonials from top clubs
- Call-to-action sections
- Responsive design with dark theme

#### 4. Dashboard Layout
- Sidebar navigation with role-based menu items
- Main sections: Dashboard, Players, Videos, Club, Scouting, Settings
- Top header with user profile and notifications
- Premium subscription upgrade prompt
- Dark theme with red/pink accent colors

#### 5. Dashboard Overview
- KPI cards: Total Players, Matches Uploaded, AI Recommendations, Subscription Status
- Recent players table with status indicators
- Team performance metrics with win rate and statistics
- AI Insights panel with tactical recommendations
- AI Scouting Recommendations with match percentages
- Real-time data loading from Supabase

#### 6. Player Management
- Player roster grid view
- Add new player form with comprehensive fields
- Search and filter functionality
- Player cards with status badges
- Jersey numbers and position display
- Bulk upload placeholder (UI ready)

## Tech Stack

- **Frontend**: React 18 with TypeScript
- **Styling**: Tailwind CSS
- **Icons**: Lucide React
- **Database**: PostgreSQL (via Supabase)
- **Authentication**: Supabase Auth with JWT
- **Backend**: Supabase (Row Level Security for API)
- **Build Tool**: Vite

## Getting Started

1. The database is already configured with all required tables
2. Environment variables are set in `.env`
3. Start the development server (automatically running)
4. Build for production: `npm run build`

## Database Structure

### Core Tables
- `users` - User accounts with roles
- `teams` - Team/club profiles
- `players` - Player roster management
- `videos` - Video library
- `video_tags` - Player event tagging
- `analyses` - Performance analytics
- `transfer_listings` - Transfer marketplace
- `message_threads` - Communication threads
- `messages` - Individual messages
- `tokens_wallets` - User token balances
- `token_transactions` - Payment history
- `shortlists` - Scout saved players

## Features To Be Implemented

### Phase 1: Core Features
1. **Video Upload & Management**
   - Video file upload to storage
   - VEO camera integration
   - Video player with controls
   - Team sheet creation

2. **Player Tagging System**
   - Drag-and-drop tagging interface
   - Timeline with event markers
   - Bounding box drawing
   - Event type selection

3. **Transfer Marketplace**
   - Player listing creation
   - Browse and filter listings
   - Transfer prediction display
   - Price negotiation

### Phase 2: AI/ML Features
1. **Video Analysis Pipeline (Python)**
   - Frame extraction
   - Player detection (YOLOv8)
   - Multi-object tracking
   - Jersey number recognition
   - Event detection
   - Metrics calculation
   - Heatmap generation

2. **Transfer Prediction System**
   - ML model for transfer scoring (0-15)
   - Tier recommendations (A, B, C, D)
   - Explainability features

3. **Scout Report Generation**
   - Automated report compilation
   - Performance summaries
   - Comparison analytics

### Phase 3: Communication & Tokens
1. **Messaging System**
   - Thread-based conversations
   - Content moderation (regex filtering)
   - Flagging and review workflow
   - Real-time notifications

2. **Token Payment System**
   - Token purchase flow ($25, $50, $100)
   - Token-gated features
   - Transaction history
   - Wallet management UI

### Phase 4: Additional Features
1. **Team Profile Management**
   - Multi-step onboarding
   - Profile completion tracking
   - Team verification process

2. **Club History**
   - Match history
   - Performance trends
   - Historical analytics

3. **Settings & Configuration**
   - User preferences
   - Notification settings
   - Language selection (35+ languages)

4. **Admin Console**
   - User management
   - Content moderation
   - Team verification
   - Token management
   - Analytics dashboard

## User Roles & Permissions

### Super Admin
- Full platform access
- User management
- Team verification
- Token management
- Content moderation

### Team Manager
- Manage team profile
- Add/edit players
- Upload videos
- Create transfer listings
- View analytics
- Message scouts

### Scout/Agent
- Browse marketplace
- View player analytics
- Purchase tokens
- Message teams
- Create shortlists
- Generate reports

### Player
- View own profile
- See tagged videos
- Receive notifications
- Read-only access

### Moderator
- Review flagged content
- Moderate messages
- Generate reports

## Security Features

- Row Level Security (RLS) on all tables
- JWT authentication
- Role-based access control
- Secure password hashing
- Automatic wallet creation
- Content filtering (phone/email detection)
- Audit logging ready

## API Endpoints (To Be Implemented)

Future REST API structure:
- `/api/auth/*` - Authentication
- `/api/teams/*` - Team operations
- `/api/videos/*` - Video management
- `/api/transfers/*` - Marketplace
- `/api/wallet/*` - Token transactions
- `/api/admin/*` - Administrative

## Python Microservices (To Be Implemented)

1. **Video Processing Service**
   - FastAPI endpoint
   - YOLOv8 integration
   - Frame extraction
   - Player detection

2. **Analytics Engine**
   - Metrics calculation
   - Heatmap generation
   - Performance scoring

3. **Transfer Prediction Service**
   - ML model serving
   - Scoring algorithm
   - Recommendation engine

4. **Report Generation Service**
   - Template engine
   - PDF generation
   - Data aggregation

## Development Roadmap

- [x] Database schema design and implementation
- [x] Authentication system
- [x] Landing page
- [x] Dashboard layout
- [x] Dashboard overview with KPIs
- [x] Player management
- [ ] Video upload and library
- [ ] Player tagging interface
- [ ] Video analysis pipeline
- [ ] Transfer marketplace
- [ ] Messaging system
- [ ] Token payment system
- [ ] Admin console
- [ ] ML model integration
- [ ] Mobile responsiveness
- [ ] Multi-language support
- [ ] Production deployment

## Contributing

This is a production-ready platform being built in phases. Each feature is implemented with scalability, security, and user experience in mind.

## License

Proprietary - Sports Reels Platform
