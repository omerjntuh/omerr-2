# Design Guidelines: JNTU EduAssist - Enhanced Guest Access Platform

## Design Approach
**Hybrid Approach**: Material Design foundation with Coursera/Khan Academy inspiration. Phase 3 introduces guest access, progressive authentication, and feature gating with clear visual differentiation between public and authenticated features.

## Typography System
**Headings**: Neue Haas Grotesk
- H1: text-4xl md:text-5xl, font-bold
- H2: text-2xl md:text-3xl, font-semibold  
- H3: text-xl md:text-2xl, font-semibold
- H4: text-lg, font-medium

**Body**: System sans-serif stack (text-base for regular, text-sm for metadata/labels)

## Layout System
**Spacing**: Tailwind units 2, 4, 6, 8
**Containers**: max-w-7xl mx-auto px-4

## Guest Landing Experience (New)

### Public Home Page
**Hero Section** (h-[70vh] min-h-[500px]):
- Full-width background image (campus/education theme with subtle overlay)
- Centered content: Logo + tagline "Your Academic Companion" + dual CTA
- Primary CTA: "Get Started" (navigates to materials/browse) - h-14 w-48
- Secondary CTA: "Sign In" (opens auth modal) - h-14 w-48, secondary style
- Both buttons with backdrop-blur-md bg-white/10 background

**Quick Access Cards** (grid-cols-1 md:grid-cols-3 gap-6, max-w-5xl mx-auto, py-20):
- Study Materials card (BookOpenIcon) - Browse without login
- Check Results card (ChartBarIcon) - Enter hall ticket to view
- AI Tutor card (ChatBubbleLeftRightIcon) - Badge: "Login Required" in accent color
- Each card: p-8, h-64, hover:scale-105 transition

**Feature Highlight Section** (py-20):
- Two-column layout showcasing platform benefits
- Left: "Access Anytime" with illustration
- Right: "Multi-language Support" with language flags

### Progressive Authentication Pattern
**Feature Gating Indicators**:
- Locked features show lock icon (LockClosedIcon) with "Sign in to unlock"
- When guest clicks AI Tutor: Smooth modal overlay explaining benefits + login CTA
- Modal: max-w-md, centered, with feature list (bullet points) explaining what login provides

## Authentication Pages (Updated)

### Hall Ticket Validation Rules
**Input specifications**:
- Length: 6-20 characters
- Format: Alphanumeric only (no special characters except hyphen)
- Placeholder: "e.g., 24Q61A6600"
- Real-time validation feedback below input
- Error message: "Hall ticket must be 6-20 alphanumeric characters"

### Signup Form Updates
**Branch Selection Dropdown** (h-12):
- New options added to existing list:
  - CSE (Computer Science & Engineering) - existing
  - **CSE(AI & ML)** (AI & Machine Learning)
  - **CSE(CS)** (Cyber Security)
  - **CSE(DS)** (Data Science)
  - ECE, EEE, MECH, CIVIL - existing options

## Dashboard (Authenticated)

### Header Navigation
**Structure** (sticky top-0, h-16):
- Left: Logo + "JNTU EduAssist"
- Center tabs: [My Profile] [Study Materials] [Results] [AI Tutor] [Settings]
- Right: Notification icon + Avatar + "Logout"
- Active tab: border-b-2 border-primary

### Tab 1: My Profile
**Hero card** (p-8, rounded-lg):
- Avatar (w-32 h-32) + Name + Hall Ticket
- Stats grid below (grid-cols-2 md:grid-cols-4, gap-4)
- CGPA, Credits, Backlogs, Questions Asked

### Tab 2: Study Materials (Public + Enhanced when logged in)
**Accordion structure** (space-y-4):
- Semester headers with count badges
- Subject cards (p-4) with resource buttons grid (grid-cols-2 gap-2)
- Resource types: PDF, Notes, Papers, Links (h-10 buttons)
- Logged-in users: "Save to Favorites" heart icon on each resource

### Tab 3: Results (Guest: Manual Entry, Logged In: Saved)
**For guests**: 
- Hall ticket input form (max-w-md mx-auto) to fetch results
- Results display same as authenticated users

**For authenticated**:
- Auto-load saved results
- Summary cards (grid-cols-1 md:grid-cols-3)
- Expandable semester tables

### Tab 4: AI Tutor (Authenticated Only)
**Layout** (h-[calc(100vh-4rem)]):
- Language selector pills at top (h-14): English, Hindi, Telugu, Urdu
- Chat messages container (flex-1, overflow-y-auto, max-w-3xl mx-auto)
- Student messages: right-aligned, bg-primary, rounded-2xl, max-w-[80%]
- AI responses: left-aligned, bg-muted, rounded-2xl, max-w-[80%]
- Input bar (sticky bottom-0, h-16): textarea + voice icon + send button

### Tab 5: Settings
**Card layout** (max-w-2xl mx-auto, space-y-6):
- Password change form
- Email update with verification
- Language preference (radio group with flags)
- Notification toggles
- Danger zone (delete account) - destructive border card

## Performance Optimizations

### Loading States
**Skeleton screens**:
- Profile tab: Shimmer effect for stats cards (h-24 bg-muted animate-pulse)
- Materials: Loading bars for accordion items
- AI Chat: Typing indicator (three animated dots)

### Code Splitting Indicators
**Progressive loading**:
- Dashboard tabs lazy load on click
- Initial bundle: Landing + Auth only
- Suspense fallback: Centered spinner with "Loading..."

## Component Specifications

### Buttons
- Primary: h-12, rounded-lg, font-medium
- Secondary: h-10, rounded-lg
- On image backgrounds: backdrop-blur-md bg-white/10 border border-white/20

### Form Inputs
- Height: h-12, rounded-lg
- Focus: ring-2 ring-ring
- Error state: border-destructive with message below

### Feature Badges
- "Login Required": px-3 py-1, text-xs, rounded-full, bg-accent/20 text-accent
- "New": bg-primary/20 text-primary

## Icons (Heroicons via CDN)
- Guest features: UnlockIcon for public access
- Locked features: LockClosedIcon
- AI Tutor: ChatBubbleLeftRightIcon
- Materials: BookOpenIcon
- Results: ChartBarIcon

## Images
**Hero background**: Education-themed campus/library scene with subtle gradient overlay
**Feature illustrations**: Modern line-art style icons for "Access Anytime" and "Multi-language Support" sections

## Accessibility
- Keyboard navigation for all interactive elements
- ARIA labels on icon-only buttons
- Focus visible on all form inputs
- Screen reader announcements for loading states

## Responsive Breakpoints
- Mobile: Single column, full-width buttons, stacked navigation
- Tablet (md): 2-column grids
- Desktop (lg): Full multi-column layouts