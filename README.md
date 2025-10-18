# Interext 🌐
## Discover, Connect, and Vibe Nearby

Interext is a location-based social web app that helps users find and connect with nearby people who share similar moods or activities — whether it's catching a movie, sharing a cab, hanging at the park, or grabbing coffee.

It combines geolocation, social posting, and real-time chatting into one elegant and aesthetic platform built for spontaneous, meaningful connections.

## ✨ Core Concept

"Sometimes the best connections are the ones closest to you."

Users create mood-based posts — like "Movie", "Cab", or "Park" — and others within a 500m–1km radius can see and join them.
It's about discovering people nearby, matching vibes, and connecting instantly.

## 🚀 Key Features

### 🔑 1. User Authentication
- Email + Password Sign Up/Sign In
- Unique username validation
- Passwords securely hashed using bcrypt before storage
- Authentication handled by Supabase Auth
- Google Sign-In / Sign-Up
- Seamless OAuth flow via Supabase's built-in Google provider
- Automatically fetches user's name, email, and profile picture
- Option to edit username after first login

### 🏠 2. Home Screen — Mood Dashboard
- Clean, welcoming dashboard with personalized greeting
- Grid of mood tiles: Movie, Cab, Park, Café, Gaming, Dinner
- Soft gradients and rounded tiles with micro-interactions
- Selecting a mood opens the Post Creation page

### 📝 3. Create a Mood Post
- Select Mood Type
- Add a description (optional)
- Pick time & place
- Choose number of participants
- Card-style form with glassmorphism effect
- Time and location picker inputs
- Animated "Post Mood" button

### 📍 4. Nearby Discovery
- Automatically fetches the user's location on login
- Displays nearby posts (within a 500m–1km radius)
- Interactive map view showing active posts or users nearby
- Uses MapTiler API (default, free tier friendly) or Google Maps API

### 💬 5. Connect & Chat
- Tap "I'm In" to send a connection request
- Post creators can view all interested users, see profiles, and accept/reject requests
- Once accepted, both users are added to the Chat Section
- Real-time chat enabled via Supabase Realtime

### 🔍 6. Search
- Search for moods (e.g., "movie", "cab") or usernames
- Instant search suggestions with debounced API requests
- Click-to-view user profile or post

### ⚙️ 7. Settings & Profile
- Manage profile picture (upload/change)
- Edit username and bio (with uniqueness validation)
- Password reset (for email sign-ins)
- Secure logout

## 🎨 Animations & UI Enhancements

### Fade Animations
- **Fade In**: Elements smoothly fade in when they appear on screen
- **Fade Out**: Elements gracefully fade out when they're removed
- **Staggered Fade**: Lists and groups of elements fade in with a staggered delay for a cascading effect
- **Custom Hooks**: Reusable `useFadeIn` hook for simple fade animations
- **Components**: Pre-built `FadeIn` and `StaggeredFadeIn` components for easy implementation

### Motion Effects
- **Hover Animations**: Interactive elements scale slightly on hover
- **Tap Feedback**: Buttons provide tactile feedback when pressed
- **Page Transitions**: Smooth transitions between pages
- **Micro-interactions**: Subtle animations for user actions

## 🧩 Tech Stack

| Layer | Technology | Purpose |
|-------|------------|---------|
| Frontend | Next.js (App Router) | UI rendering & routing |
| | Tailwind CSS | Styling with utility classes |
| | Framer Motion | Animations and transitions |
| Backend | Supabase | Auth, database, storage |
| | Prisma ORM | Schema and database queries |
| Auth | Supabase Auth + Google OAuth | User login/signup |
| Security | bcrypt | Password hashing |
| Maps | MapTiler / Google Maps API | Location and radius-based search |

## 🎨 Design System

### Colors
- Primary: #4F46E5 (Indigo)
- Accent: #06B6D4 (Cyan)
- Background: #F9FAFB (Off-white)
- Card Gradient: from-indigo-500 via-purple-500 to-pink-500
- Text: #111827 (Dark Gray)

### Typography
- Font: Inter (clean, modern, readable)
- Headings: Bold (text-3xl, text-4xl)
- Body: Light/Medium (text-base, leading-relaxed)

### UI Style
- Glassmorphism for cards and modals
- Rounded corners (rounded-2xl)
- Soft shadows (shadow-lg, shadow-indigo-200/30)
- Motion effects using Framer Motion
- Dark mode toggle with smooth gradient transitions

## 🔐 Security
- All passwords hashed before saving
- OAuth tokens managed via Supabase Auth
- Private data (chats, locations) protected with Supabase Row Level Security (RLS)
- HTTPS enforced for all network communication

## 🗺️ Future Enhancements
- Push notifications for nearby posts or messages
- Live location updates on map
- Filters (interests, gender, availability)
- Voice messages or quick call feature
- AI-based "mood companion" recommendations

## 🧭 Goal
To make local social discovery beautiful, safe, and instant — where people connect through shared moods, moments, and experiences, not just profiles.

## 🛠️ Development Setup

For detailed Supabase setup instructions, see [SUPABASE_SETUP.md](file:///c:/Users/dhrub/OneDrive/Desktop/APP/SUPABASE_SETUP.md).

1. Create a Supabase project at [supabase.com](https://supabase.com/)
2. Copy your Supabase URL and keys from the Supabase dashboard
3. Update the [.env](file:///c:/Users/dhrub/OneDrive/Desktop/APP/.env) file with your Supabase credentials:

```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_supabase_service_role_key
```

4. Set up the database by running the SQL migration in [supabase/migrations/001_create_profiles_table.sql](file:///c:/Users/dhrub/OneDrive/Desktop/APP/supabase/migrations/001_create_profiles_table.sql)

5. Install dependencies:
```bash
npm install
```

6. Run the development server:
```bash
npm run dev
```

## Supabase Integration

This application uses Supabase for:

- **Authentication**: Email/password sign up and sign in, Google OAuth
- **User Data Storage**: Storing user profiles and metadata
- **Real-time Data**: (To be implemented) Real-time updates for posts and interactions

### Environment Variables

The application requires the following environment variables:

- `NEXT_PUBLIC_SUPABASE_URL`: Your Supabase project URL
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`: Your Supabase anonymous key (public)
- `SUPABASE_SERVICE_ROLE_KEY`: Your Supabase service role key (private, server-side only)

### Auth Integration

The authentication flow is implemented in:
- [src/app/(auth)/sign-in/page.tsx](file:///c:/Users/dhrub/OneDrive/Desktop/APP/src/app/(auth)/sign-in/page.tsx): Sign in with email/password or Google OAuth
- [src/app/(auth)/sign-up/page.tsx](file:///c:/Users/dhrub/OneDrive/Desktop/APP/src/app/(auth)/sign-up/page.tsx): Sign up with email/password
- [src/lib/supabaseClient.ts](file:///c:/Users/dhrub/OneDrive/Desktop/APP/src/lib/supabaseClient.ts): Supabase client initialization

### User Data Management

User data operations are handled in:
- [src/lib/user.ts](file:///c:/Users/dhrub/OneDrive/Desktop/APP/src/lib/user.ts): User CRUD operations

## Learn More

To learn more about the technologies used in this project:

- [Next.js Documentation](https://nextjs.org/docs)
- [Supabase Documentation](https://supabase.com/docs)
- [Framer Motion Documentation](https://www.framer.com/docs/)
