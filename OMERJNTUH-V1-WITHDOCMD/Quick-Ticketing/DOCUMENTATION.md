# JNTU EduAssist - Complete Documentation

## Table of Contents

1. [Project Overview](#project-overview)
2. [Features](#features)
3. [Technology Stack](#technology-stack)
4. [Project Structure](#project-structure)
5. [Database Schema](#database-schema)
6. [API Reference](#api-reference)
7. [Authentication System](#authentication-system)
8. [Frontend Components](#frontend-components)
9. [Configuration](#configuration)
10. [Environment Variables](#environment-variables)
11. [Development Guide](#development-guide)
12. [Deployment Guide](#deployment-guide)
13. [Troubleshooting](#troubleshooting)

---

## Project Overview

JNTU EduAssist is a comprehensive academic companion web application designed for JNTU (Jawaharlal Nehru Technological University) students. It provides:

- Study materials organized by degree, branch, and semester
- Academic results lookup with CGPA/SGPA calculation
- AI-powered tutoring with multi-language support
- User profile management and settings

### Key Highlights

- **Guest Access**: Browse materials and check results without logging in
- **Premium Features**: AI Tutor, Profile, and Settings require authentication
- **Multi-language**: Supports English, Hindi, Telugu, and Urdu
- **Dark/Light Mode**: Full theme support with system preference detection
- **Performance Optimized**: React.lazy() code splitting and loading skeletons

---

## Features

### 1. Home Page
- Hero section with call-to-action buttons
- Feature cards for Materials, Results, and AI Tutor
- Multi-language support showcase
- Responsive design for mobile and desktop

### 2. Study Materials (Public)
- Browse by degree (B.Tech, M.Tech, MBA, MCA)
- Filter by branch and semester
- Access syllabus, notes, and previous papers
- Direct links to external resources

### 3. Results Lookup (Public)
- Search by hall ticket number
- View semester-wise results
- Grade display with SGPA calculation
- Backlog tracking

### 4. AI Tutor (Login Required)
- Powered by OpenAI GPT-5
- Context-aware responses based on student's program
- Multi-language support (English, Hindi, Telugu, Urdu)
- Chat history saved to database

### 5. User Profile (Login Required)
- Display academic information
- CGPA calculation
- Total credits earned
- Questions asked count

### 6. Settings (Login Required)
- Change password
- Update email
- Language preference
- Delete account option

---

## Technology Stack

### Frontend
| Technology | Purpose |
|------------|---------|
| React 18 | UI Framework |
| TypeScript | Type Safety |
| Vite | Build Tool |
| Tailwind CSS | Styling |
| Shadcn/UI | Component Library |
| React Query (TanStack) | Data Fetching |
| Wouter | Routing |
| React Hook Form | Form Handling |
| Zod | Validation |
| Lucide React | Icons |
| Framer Motion | Animations |

### Backend
| Technology | Purpose |
|------------|---------|
| Node.js | Runtime |
| Express.js | Web Framework |
| TypeScript | Type Safety |
| Drizzle ORM | Database ORM |
| PostgreSQL | Database |
| Express Session | Session Management |
| bcryptjs | Password Hashing |
| OpenAI SDK | AI Integration |

---

## Project Structure

```
jntu-eduassist/
├── client/                    # Frontend application
│   └── src/
│       ├── components/        # Reusable components
│       │   ├── dashboard/     # Dashboard tab components
│       │   │   ├── AITutorTab.tsx
│       │   │   ├── MaterialsTab.tsx
│       │   │   ├── ProfileTab.tsx
│       │   │   ├── ResultsTab.tsx
│       │   │   └── SettingsTab.tsx
│       │   ├── ui/            # Shadcn UI components
│       │   ├── LoadingSkeleton.tsx
│       │   └── ThemeToggle.tsx
│       ├── contexts/          # React contexts
│       │   ├── AuthContext.tsx
│       │   └── ThemeContext.tsx
│       ├── hooks/             # Custom hooks
│       │   ├── use-mobile.tsx
│       │   └── use-toast.ts
│       ├── lib/               # Utilities
│       │   ├── queryClient.ts
│       │   └── utils.ts
│       ├── pages/             # Route pages
│       │   ├── Dashboard.tsx
│       │   ├── Home.tsx
│       │   ├── Login.tsx
│       │   ├── Signup.tsx
│       │   └── not-found.tsx
│       ├── App.tsx            # Root component
│       ├── index.css          # Global styles
│       └── main.tsx           # Entry point
├── server/                    # Backend application
│   ├── index.ts               # Server entry
│   ├── routes.ts              # API routes
│   ├── storage.ts             # Database operations
│   └── vite.ts                # Vite middleware
├── shared/                    # Shared code
│   └── schema.ts              # Database schema & types
├── drizzle.config.ts          # Drizzle configuration
├── package.json               # Dependencies
├── tailwind.config.ts         # Tailwind configuration
├── tsconfig.json              # TypeScript configuration
└── vite.config.ts             # Vite configuration
```

---

## Database Schema

### Users Table
| Column | Type | Description |
|--------|------|-------------|
| id | varchar(36) | Primary key (UUID) |
| hall_ticket | varchar(20) | Unique hall ticket number |
| name | text | Student's full name |
| email | text | Unique email address |
| password | text | Hashed password (bcrypt) |
| degree | text | B.Tech, M.Tech, MBA, MCA |
| branch | text | CSE, ECE, EEE, etc. |
| year | text | 1, 2, 3, or 4 |
| semester | text | 1 through 8 |
| language | text | Preferred language (default: English) |
| created_at | timestamp | Account creation time |

### Results Table
| Column | Type | Description |
|--------|------|-------------|
| id | varchar(36) | Primary key (UUID) |
| hall_ticket | varchar(20) | Student's hall ticket |
| semester | text | Semester number |
| subject_code | varchar(20) | Subject code |
| subject_name | text | Subject name |
| credits | integer | Credit hours |
| grade | text | O, A+, A, B+, B, C, D, F, Ab |
| grade_points | integer | Grade point value (0-10) |
| is_backlog | boolean | Whether it's a backlog |
| attempt_number | integer | Attempt number |

### Chat History Table
| Column | Type | Description |
|--------|------|-------------|
| id | varchar(36) | Primary key (UUID) |
| user_id | varchar(36) | Reference to user |
| question | text | User's question |
| answer | text | AI's response |
| language | text | Response language |
| created_at | timestamp | Message timestamp |

### Study Materials Table
| Column | Type | Description |
|--------|------|-------------|
| id | varchar(36) | Primary key (UUID) |
| degree | text | Degree program |
| branch | text | Branch/specialization |
| semester | text | Semester number |
| subject_code | varchar(20) | Subject code |
| subject_name | text | Subject name |
| syllabus_url | text | Link to syllabus |
| notes_url | text | Link to notes |
| papers_url | text | Link to previous papers |
| links_url | text | Additional resource links |

### Supported Values

**Degrees:**
- B.Tech
- M.Tech
- MBA
- MCA

**Branches:**
- CSE
- CSE(AI & ML)
- CSE(CS)
- CSE(DS)
- ECE
- EEE
- MECH
- CIVIL
- IT

**Languages:**
- English
- Hindi
- Telugu
- Urdu

**Grades & Points:**
| Grade | Points |
|-------|--------|
| O | 10 |
| A+ | 9 |
| A | 8 |
| B+ | 7 |
| B | 6 |
| C | 5 |
| D | 4 |
| F | 0 |
| Ab | 0 |

---

## API Reference

### Authentication Endpoints

#### POST /api/auth/signup
Create a new user account.

**Request Body:**
```json
{
  "hallTicket": "24Q61A6600",
  "name": "John Doe",
  "email": "john@example.com",
  "password": "password123",
  "degree": "B.Tech",
  "branch": "CSE",
  "year": "2",
  "semester": "3"
}
```

**Response (201):**
```json
{
  "user": {
    "id": "uuid",
    "hallTicket": "24Q61A6600",
    "name": "John Doe",
    "email": "john@example.com",
    "degree": "B.Tech",
    "branch": "CSE",
    "year": "2",
    "semester": "3",
    "language": "English"
  }
}
```

**Validation Rules:**
- Hall ticket: 6-20 alphanumeric characters only
- Email: Valid email format
- Password: Minimum 6 characters
- Name: Minimum 2 characters

#### POST /api/auth/login
Authenticate a user.

**Request Body:**
```json
{
  "hallTicket": "24Q61A6600",
  "password": "password123",
  "rememberMe": true
}
```

**Response (200):**
```json
{
  "user": {
    "id": "uuid",
    "hallTicket": "24Q61A6600",
    "name": "John Doe",
    ...
  }
}
```

**Session Duration:**
- Default: 7 days
- Remember Me: 30 days

#### POST /api/auth/logout
End user session.

**Response (200):**
```json
{
  "message": "Logged out successfully"
}
```

#### GET /api/auth/session
Check current session.

**Response (200):**
```json
{
  "user": { ... } // or null if not authenticated
}
```

### User Endpoints (Authentication Required)

#### GET /api/user/stats
Get user statistics.

**Response (200):**
```json
{
  "cgpa": 8.5,
  "totalCredits": 120,
  "backlogs": 0,
  "questionsAsked": 15
}
```

#### POST /api/user/password
Change password.

**Request Body:**
```json
{
  "currentPassword": "oldpassword",
  "newPassword": "newpassword"
}
```

#### PATCH /api/user/email
Update email.

**Request Body:**
```json
{
  "email": "newemail@example.com"
}
```

#### PATCH /api/user/language
Update language preference.

**Request Body:**
```json
{
  "language": "Telugu"
}
```

#### DELETE /api/user/account
Delete user account permanently.

### Results Endpoints

#### GET /api/results/:hallTicket
Get results by hall ticket (Public).

**Response (200):**
```json
[
  {
    "id": "uuid",
    "hallTicket": "24Q61A6600",
    "semester": "1",
    "subjectCode": "CS101",
    "subjectName": "Programming Fundamentals",
    "credits": 4,
    "grade": "A+",
    "gradePoints": 9,
    "isBacklog": false,
    "attemptNumber": 1
  }
]
```

### AI Chat Endpoints (Authentication Required)

#### POST /api/ai/chat
Send message to AI tutor.

**Request Body:**
```json
{
  "message": "Explain binary search algorithm",
  "language": "English"
}
```

**Response (200):**
```json
{
  "response": "Binary search is an efficient algorithm..."
}
```

**AI Context:**
The AI receives student's degree, branch, year, and semester to provide personalized responses.

### Materials Endpoints

#### GET /api/materials
Get study materials (Public).

**Query Parameters:**
- `degree`: B.Tech, M.Tech, etc.
- `branch`: CSE, ECE, etc.
- `semester`: 1-8 (optional)

**Response (200):**
```json
[
  {
    "id": "uuid",
    "degree": "B.Tech",
    "branch": "CSE",
    "semester": "3",
    "subjectCode": "CS301",
    "subjectName": "Data Structures",
    "syllabusUrl": "https://...",
    "notesUrl": "https://...",
    "papersUrl": "https://...",
    "linksUrl": "https://..."
  }
]
```

---

## Authentication System

### Session Management
- Uses `express-session` with MemoryStore
- Cookies are HTTP-only and secure in production
- Session data includes user profile (excluding password)

### Password Security
- Passwords hashed with bcryptjs (12 rounds)
- Never stored or transmitted in plain text
- Compared using constant-time comparison

### Auth Flow
1. User submits credentials
2. Server validates and checks database
3. Session created with user data
4. Cookie sent to browser
5. Subsequent requests include cookie
6. `requireAuth` middleware checks session

### Protected Routes
These features require authentication:
- AI Tutor (`/api/ai/chat`)
- User Profile
- User Settings
- Password/Email changes

---

## Frontend Components

### Pages

| Page | Route | Auth Required | Description |
|------|-------|---------------|-------------|
| Home | `/` | No | Landing page with features |
| Login | `/login` | No | Sign in form |
| Signup | `/signup` | No | Registration form |
| Dashboard | `/dashboard` | Partial | Main application |
| Not Found | `*` | No | 404 page |

### Dashboard Tabs

| Tab | Query Param | Auth Required | Component |
|-----|-------------|---------------|-----------|
| Profile | `?tab=profile` | Yes | ProfileTab |
| Materials | `?tab=materials` | No | MaterialsTab |
| Results | `?tab=results` | No | ResultsTab |
| AI Tutor | `?tab=tutor` | Yes | AITutorTab |
| Settings | `?tab=settings` | Yes | SettingsTab |

### Contexts

**AuthContext:**
- Manages authentication state
- Provides `user`, `isAuthenticated`, `login`, `logout`, `signup`
- Checks session on mount

**ThemeContext:**
- Manages dark/light mode
- Persists preference to localStorage
- Respects system preference

### Loading States
Each dashboard tab has a corresponding skeleton:
- `ProfileSkeleton`
- `MaterialsSkeleton`
- `ResultsSkeleton`
- `ChatSkeleton`

---

## Configuration

### Tailwind CSS
Custom colors and design tokens are defined in `client/src/index.css` and `tailwind.config.ts`.

### Vite
- Frontend served on port 5000
- Backend API proxied automatically
- Hot module replacement enabled

### TypeScript
- Strict mode enabled
- Path aliases configured (@/, @shared/)
- Shared types between frontend and backend

---

## Environment Variables

### Required Secrets

| Variable | Description | Where to Get |
|----------|-------------|--------------|
| `DATABASE_URL` | PostgreSQL connection string | Replit Database or your PostgreSQL provider |
| `OPENAI_API_KEY` | OpenAI API key for AI Tutor | https://platform.openai.com/api-keys |
| `SESSION_SECRET` | Secret for session encryption | Generate a random string |

### Setting Up Environment Variables

On Replit:
1. Click the "Secrets" tab in the Tools panel
2. Add each variable with its value
3. Variables are automatically available as `process.env.VARIABLE_NAME`

---

## Development Guide

### Prerequisites
- Node.js 18+
- PostgreSQL database
- OpenAI API key

### Local Setup

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd jntu-eduassist
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   Create a `.env` file:
   ```
   DATABASE_URL=postgresql://user:pass@host:5432/dbname
   OPENAI_API_KEY=sk-...
   SESSION_SECRET=your-secret-key
   ```

4. **Push database schema**
   ```bash
   npm run db:push
   ```

5. **Start development server**
   ```bash
   npm run dev
   ```

6. **Access the application**
   Open http://localhost:5000

### Available Scripts

| Command | Description |
|---------|-------------|
| `npm run dev` | Start development server |
| `npm run build` | Build for production |
| `npm run db:push` | Push schema to database |
| `npm run db:studio` | Open Drizzle Studio |

### Adding New Features

**New API Endpoint:**
1. Add route in `server/routes.ts`
2. Add storage method in `server/storage.ts`
3. Update types in `shared/schema.ts` if needed

**New Dashboard Tab:**
1. Create component in `client/src/components/dashboard/`
2. Add lazy import in `Dashboard.tsx`
3. Add TabTrigger and TabContent
4. Create loading skeleton if needed

**New Database Table:**
1. Define table in `shared/schema.ts`
2. Create insert schema with `createInsertSchema`
3. Export types
4. Run `npm run db:push`

---

## Deployment Guide

### Deploying on Replit

Replit provides the easiest deployment experience with built-in hosting, database, and secrets management.

#### Step 1: Prepare Your Application

1. **Ensure all environment variables are set**
   - Go to the "Secrets" tab
   - Verify `DATABASE_URL`, `OPENAI_API_KEY`, and `SESSION_SECRET` are configured

2. **Test your application**
   - Click "Run" to start the development server
   - Test all features work correctly

3. **Push database schema** (if not done)
   ```bash
   npm run db:push
   ```

#### Step 2: Publish Your Application

1. **Click the "Publish" button** in your Replit workspace (top right corner)

2. **Choose a deployment type:**
   
   | Type | Best For | Pricing |
   |------|----------|---------|
   | **Autoscale** | Variable traffic apps | Pay per request |
   | **Reserved VM** | Consistent traffic | Fixed monthly cost |
   | **Static** | Frontend-only apps | Free tier available |
   
   For JNTU EduAssist, choose **Autoscale** or **Reserved VM** since it has a backend.

3. **Configure deployment settings:**
   - Set your app name
   - Choose your subdomain (yourapp.replit.app)
   - Configure resources based on expected traffic

4. **Click "Publish"**
   - Replit will build and deploy your application
   - This may take a few minutes

5. **Verify deployment**
   - Visit your app URL (yourapp.replit.app)
   - Test all functionality

#### Step 3: Custom Domain (Optional)

1. **After publishing**, go to the "Deployments" tab
2. Click "Settings"
3. Choose one of these options:

**Option A: Buy a domain through Replit**
- Click "Buy a domain"
- Search for your desired domain
- Complete purchase
- Domain auto-configures

**Option B: Connect existing domain**
- Click "Link a domain"
- Enter your domain (e.g., www.jntueduassist.com)
- Add DNS records to your registrar:
  - **A Record**: Point to the IP provided by Replit
  - **TXT Record**: Add verification record
- Wait for DNS propagation (up to 48 hours)
- Verify connection

#### Step 4: Post-Deployment

1. **Monitor your app**
   - Check the Deployments tab for logs
   - Monitor resource usage

2. **Update your app**
   - Make changes in the editor
   - Click "Publish" again to deploy updates

3. **Database management**
   - Use `npm run db:studio` for database GUI
   - Access production database from Replit Database panel

### Environment-Specific Settings

The application automatically handles:
- Secure cookies in production (`secure: true`)
- HTTPS enforcement
- Optimized builds

### Backup Recommendations

1. **Database**: Replit PostgreSQL includes automatic backups
2. **Code**: Push to GitHub regularly
3. **Secrets**: Keep a secure backup of your API keys

---

## Troubleshooting

### Common Issues

#### "Cannot find package" Error
```bash
npm install <package-name>
```
Then restart the workflow.

#### Database Connection Failed
- Check `DATABASE_URL` is correct
- Ensure PostgreSQL is running
- Try reconnecting to database

#### AI Tutor Not Responding
- Verify `OPENAI_API_KEY` is valid
- Check API usage limits
- Ensure you're logged in

#### Session Not Persisting
- Check `SESSION_SECRET` is set
- Clear browser cookies
- Check for HTTPS in production

#### Login Not Working
- Verify hall ticket format (6-20 alphanumeric)
- Check password meets requirements
- Clear browser cache

### Debug Commands

```bash
# Check database connection
npm run db:studio

# View logs
# Check the workflow output in Replit

# Verify environment variables
echo $DATABASE_URL
echo $OPENAI_API_KEY
```

### Getting Help

1. Check this documentation
2. Review error messages in console
3. Check Replit forums for platform issues
4. Review OpenAI documentation for AI issues

---

## Quick Reference Card

### Hall Ticket Format
- 6-20 characters
- Letters and numbers only
- Examples: `24Q61A6600`, `ABC123`

### API Base URL
- Development: `http://localhost:5000/api`
- Production: `https://yourapp.replit.app/api`

### Default Credentials (Demo)
None - users must register

### Key Shortcuts
- Theme Toggle: Click moon/sun icon
- Navigation: Use tab bar on dashboard

---

*Documentation last updated: December 2024*
*Version: 1.0.0*
