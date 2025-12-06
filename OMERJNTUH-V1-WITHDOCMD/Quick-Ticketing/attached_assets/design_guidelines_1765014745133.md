# Design Guidelines: JNTU EduAssist - Phase 2 Enhanced Platform

## Design Approach
**Hybrid Approach**: Building on Phase 1's Material Design foundation, Phase 2 adds authentication flows, enhanced dashboard tabs, and multilingual AI tutor interface. Focus remains on clarity, accessibility, and educational platform aesthetics (Coursera, Khan Academy inspiration).

## Typography System (Unchanged from Phase 1)
**Headings**: Neue Haas Grotesk
- H1: text-4xl md:text-5xl, font-bold
- H2: text-2xl md:text-3xl, font-semibold  
- H3: text-xl md:text-2xl, font-semibold
- H4: text-lg, font-medium

**Body**: System sans-serif stack
- Regular: text-base
- Small/metadata: text-sm
- Labels: text-sm, font-medium

## Layout System
**Spacing**: Tailwind units 2, 4, 6, 8
**Containers**: max-w-7xl mx-auto px-4

## Authentication Pages

### Login Page
**Layout**: Centered card on viewport (min-h-screen flex items-center justify-center)
- Card: max-w-md w-full, p-8, rounded-lg
- Logo/branding at top (h-12 mb-8)
- Form fields stack vertically (space-y-4)
- Input height: h-12, rounded-lg
- "Remember Me" checkbox with "Forgot Password?" link in flex justify-between
- Primary login button: w-full h-12
- "New user? Sign up" link below (text-sm text-center mt-4)
- Background: Subtle education-themed illustration or gradient

### Signup Page  
**Layout**: Same centered card approach, max-w-lg for wider form
- Multi-step feel with progress indicator (optional visual: 4 dots showing step)
- Personal info section (Name, Hall Ticket, Email)
- Password fields (Password, Confirm)
- Academic info section with visual separator (degree/branch/year/semester dropdowns in 2-column grid on desktop)
- Dropdown height: h-12
- All inputs: rounded-lg with focus:ring states
- Submit button: w-full h-12, font-medium

## Enhanced Dashboard

### Header (Sticky Navigation)
**Structure** (sticky top-0 z-50, h-16):
- Left: Logo + "JNTU EduAssist" 
- Center: Tab navigation [My Profile] [Study Materials] [Results] [AI Tutor] [Settings]
- Right: Notification bell icon + User avatar dropdown with name + Logout

**Tab Navigation**: 
- Underline indicator for active tab
- Hover states with subtle background
- Mobile: Collapsible hamburger menu

### Tab 1: My Profile
**Hero Section** (h-48):
- Student photo placeholder (circular, w-32 h-32) + Name + Hall Ticket
- Background: Subtle gradient or campus illustration with backdrop-blur effect

**Stats Grid** (grid-cols-2 md:grid-cols-4 gap-4):
- Cards with large numbers (text-4xl font-bold) + labels (text-sm)
- Current CGPA, Total Credits, Backlogs Count, Questions Asked
- Card padding: p-6

**Profile Details Section**:
- Two-column layout (grid-cols-1 md:grid-cols-2)
- Left: Academic info (Degree, Branch, Year, Semester)
- Right: Contact info (Email with edit button)
- Edit profile button: secondary style, h-10

### Tab 2: Study Materials
**Accordion Structure** (space-y-4):
- Semester headers with expand/collapse (h-12 with padding)
- Each subject: Nested card (p-4) with icon + subject name + code
- Resource links in grid (grid-cols-2 gap-2):
  - Syllabus PDF (badge: "PDF")
  - Lecture Notes (badge: "Notes")  
  - Previous Papers (badge: "Papers")
  - Important Links (badge: "Links")
- Each link button: h-10, text-sm, full-width within grid
- File type badge: rounded-full px-2 py-1 text-xs

### Tab 3: Results & Grades
**Summary Cards Grid** (grid-cols-1 md:grid-cols-3 gap-6 mb-8):
- SGPA card, CGPA card, Backlogs card
- Large number display (text-5xl font-bold)
- Icon at top-left of each card

**Semester Results**:
- Expandable accordion per semester
- Table layout (desktop): striped rows, sticky header
- Mobile: Card view with key info
- Cell padding: px-4 py-3
- Grade badges: Rounded with status-based styling (A=green accent, F=destructive)
- Upload button: Top-right, h-10, secondary style

**Backlog Section** (if applicable):
- Red border card with warning icon
- List of backlog subjects with attempt count

### Tab 4: AI Tutor (Primary Feature)
**Layout** (h-[calc(100vh-4rem)]):
- Language selector bar at top (h-14, flex gap-2)
  - Pill buttons for each language
  - Active language: primary style, others: secondary
- Chat container (flex-1, overflow-y-auto)
  - Messages: max-w-3xl mx-auto
  - Student messages: right-aligned (bg-primary text-primary-foreground)
  - AI messages: left-aligned (bg-muted)
  - Message padding: p-4, rounded-lg
  - Related notes links below AI response (text-sm with icon)
- Input bar (sticky bottom-0, h-16):
  - Textarea with auto-expand (max h-32)
  - Voice input button (w-10 h-10, rounded-full)
  - Send button (w-10 h-10, rounded-full, primary)

**Chat Message Styling**:
- Student: ml-auto, max-w-[80%]
- AI: mr-auto, max-w-[80%]
- Timestamp: text-xs, opacity-70
- Loading state: Animated dots

### Tab 5: Settings
**Card Layout** (max-w-2xl mx-auto, space-y-6):
- Each setting section in separate card (p-6)
- Change Password: Form with current/new/confirm fields (h-12 each)
- Email Update: Input with verify button
- Language Preference: Radio group with flag icons
- Notifications: Toggle switches (h-6)
- Danger zone (delete account): Separate card with destructive border

## Component Specifications

### Form Inputs
- Height: h-12
- Border radius: rounded-lg
- Focus state: ring-2 ring-ring
- Label: text-sm font-medium mb-2
- Error state: border-destructive with error message below

### Buttons
- Primary action: h-12, font-medium, rounded-lg
- Secondary: h-10, rounded-lg
- Icon-only: w-10 h-10, rounded-full
- Mobile: Full-width for primary actions

### Tables
- Desktop: Traditional table with striped rows
- Mobile: Transform to cards (display-block on small screens)
- Header: Sticky on scroll, font-medium
- Hover rows: Subtle background change

## Icons
**Heroicons** via CDN (outline for UI, solid for actions):
- Profile: UserCircleIcon
- Materials: BookOpenIcon
- Results: ChartBarIcon
- AI Tutor: ChatBubbleLeftRightIcon
- Settings: Cog6ToothIcon
- Upload: ArrowUpTrayIcon
- Language: LanguageIcon

## Images
**Profile placeholder**: Default avatar illustration (circular)
**Empty states**: Custom illustrations for "No results", "No chat history", "Select semester"
**Background patterns**: Subtle education-themed textures for authentication pages

## Accessibility
- All interactive elements: Keyboard navigable with visible focus
- ARIA labels on icon buttons
- Color contrast: WCAG AA minimum
- Multilingual: RTL support for Urdu
- Screen reader announcements for AI responses

## Responsive Breakpoints
- Mobile (base): Single column, stacked nav, full-width buttons
- Tablet (md): 2-column grids, visible tabs
- Desktop (lg): Multi-column, expanded layouts, sidebar visible