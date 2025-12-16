# Team Sheet Modal Fix - Upload Match Workflow

## Problem Summary
The "Upload Match" button was not triggering the team sheet (lineup) pop-up modal as expected. Users expected the team sheet modal to appear FIRST before proceeding with match upload, but it was going directly to the upload modal instead.

## Root Cause
The "Upload Match" button was directly opening the `UploadMatchModal` component, which required team sheet file upload and video upload together. There was no integration with the interactive `MatchLineupModal` (the football field lineup creator) at the start of the workflow.

## Solution Implemented

### 1. New Workflow Architecture
The upload match process now follows this sequence:
1. User clicks "Upload Match" button
2. System creates a temporary match record in the database
3. **Team Sheet Modal (MatchLineupModal) appears first** with interactive football field
4. User selects formation, assigns players to positions, and selects substitutes
5. After lineup is finalized, the modal transitions to the Upload Match Details modal
6. User completes match information and uploads video
7. Match is marked as complete

### 2. Code Changes

#### A. MatchesUpload.tsx - Main Component

**Added State Management:**
```typescript
const [pendingMatchForLineup, setPendingMatchForLineup] = useState(false);
```

**New Function - handleUploadMatchClick():**
- Creates a temporary match record with status "pending"
- Stores the match ID in state
- Opens the MatchLineupModal automatically

**Updated Button Handler:**
```typescript
<button onClick={handleUploadMatchClick}>
  Upload Match
</button>
```

**Enhanced Modal Callbacks:**
- `onSuccess` in MatchLineupModal now checks if it's a new match upload
- If yes, transitions to UploadMatchModal automatically
- If no (editing existing lineup), shows success message

#### B. UploadMatchModal - Enhanced Modal Component

**New Props:**
```typescript
matchId?: string | null  // Optional match ID for updating existing match
```

**Conditional Logic:**
- If `matchId` exists: Updates existing match (skips team sheet upload step)
- If `matchId` is null: Creates new match (requires team sheet)

**UI Improvements:**
- Title changes based on context: "Complete Match Details" vs "Upload Match Video"
- Success banner shows when lineup was already created
- Step 1 (team sheet upload) is automatically skipped when updating
- Submit button text adapts: "Complete Match" vs "Upload Match"

### 3. User Experience Flow

#### New Match Upload Flow:
```
[Upload Match Button]
    ↓
[System creates temp match record]
    ↓
[Team Sheet Modal Opens] ← User sees this FIRST
    ↓ (Select formation, assign players)
[Lineup Finalized]
    ↓
[Upload Match Details Modal Opens]
    ↓ (Enter match info, upload video)
[Match Completed]
```

#### Existing Match Lineup Creation (unchanged):
```
[Match Card] → [Create Lineup Button]
    ↓
[Team Sheet Modal Opens]
    ↓
[Lineup Created]
    ↓
[Success Message]
```

## Key Features

### 1. Seamless Transition
- Users don't need to manually navigate between modals
- System automatically transitions from lineup to match details

### 2. Data Integrity
- Match record is created before lineup to maintain referential integrity
- Lineup is always associated with a valid match ID

### 3. Clear User Feedback
- Green success banner shows when lineup is complete
- Progress indicators clearly show current step
- Button text accurately describes the action

### 4. Flexible Architecture
- Same UploadMatchModal component handles both new uploads and updates
- Existing "Create Lineup" functionality remains unchanged
- No breaking changes to existing features

## Testing Checklist

### Test Scenario 1: New Match Upload
- [ ] Click "Upload Match" button
- [ ] Verify Team Sheet Modal (MatchLineupModal) opens immediately
- [ ] Select formation (e.g., 4-4-2)
- [ ] Assign 11 players to positions on the field
- [ ] Select substitutes
- [ ] Click "Finalize & Notify Players"
- [ ] Verify Upload Match Details modal opens automatically
- [ ] Verify green success banner shows lineup completion
- [ ] Enter match details (title, opponent, competition)
- [ ] Upload match video
- [ ] Click "Complete Match"
- [ ] Verify match appears in the matches list

### Test Scenario 2: Existing Match Lineup (Should Still Work)
- [ ] Navigate to existing match card
- [ ] Click "Create Lineup" button
- [ ] Verify Team Sheet Modal opens
- [ ] Complete lineup
- [ ] Verify success message appears
- [ ] Verify no upload modal opens (correct behavior)

### Test Scenario 3: Error Handling
- [ ] Click "Upload Match" button
- [ ] Verify error handling if database insert fails
- [ ] Close lineup modal before completing
- [ ] Verify temporary match record exists
- [ ] Can reload matches list without errors

## Database Schema
No database changes were required. The solution uses the existing `videos` table with:
- `processing_status`: 'pending' for temporary records, 'completed' when finalized
- `match_lineups` table: Links lineup to match via `match_id`

## Benefits

1. **User-Centric Design**: Team sheet creation happens first, matching the logical workflow
2. **Reduced Friction**: No manual navigation between screens
3. **Better Data Flow**: Match → Lineup → Details (logical progression)
4. **Maintains Existing Features**: Player profile pop-ups and other modals work unchanged
5. **Error Prevention**: Users must complete lineup before entering match details

## Rollback Plan
If issues arise, revert the following changes in `MatchesUpload.tsx`:
1. Change button handler back to: `onClick={() => setShowUploadModal(true)}`
2. Remove `handleUploadMatchClick()` function
3. Remove `pendingMatchForLineup` state
4. Revert `UploadMatchModal` props to original (no matchId)

## Future Enhancements
- Add ability to save lineup as draft during upload process
- Implement lineup templates for common formations
- Add validation to prevent incomplete match records
- Consider adding a "Resume Upload" feature for pending matches
