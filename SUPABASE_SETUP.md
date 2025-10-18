# Supabase Setup Guide

This guide will help you set up Supabase for the Interext application.

## Prerequisites

1. Create a Supabase account at [supabase.com](https://supabase.com/)
2. Create a new Supabase project

## Environment Variables

After creating your Supabase project, you'll need to add the following environment variables to your [.env](file:///c:/Users/dhrub/OneDrive/Desktop/APP/.env) file:

```env
NEXT_PUBLIC_SUPABASE_URL=your_supabase_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_supabase_anon_key
SUPABASE_SERVICE_ROLE_KEY=your_supabase_service_role_key
```

You can find these values in your Supabase project dashboard:
- `NEXT_PUBLIC_SUPABASE_URL`: Project Settings → API → Project URL
- `NEXT_PUBLIC_SUPABASE_ANON_KEY`: Project Settings → API → Project API keys (anon public)
- `SUPABASE_SERVICE_ROLE_KEY`: Project Settings → API → Project API keys (service_role secret)

## Database Setup

Run the SQL migration script to create the necessary tables:

1. Go to your Supabase project dashboard
2. Navigate to SQL Editor
3. Run the contents of [supabase/migrations/001_create_profiles_table.sql](file:///c:/Users/dhrub/OneDrive/Desktop/APP/supabase/migrations/001_create_profiles_table.sql)

This will create:
- A `profiles` table for storing user profile information
- Row Level Security (RLS) policies for secure data access
- A trigger to automatically update the `updated_at` timestamp

## Authentication Setup

The application uses Supabase Auth with the following providers:
- Email/Password authentication
- Google OAuth

To enable Google OAuth:
1. Go to your Supabase project dashboard
2. Navigate to Authentication → Providers
3. Enable the Google provider
4. Configure with your Google OAuth credentials

## Testing the Setup

After completing the setup:
1. Run the development server: `npm run dev`
2. Visit [http://localhost:3000](http://localhost:3000)
3. Try signing up with a new account
4. Check that user data is properly stored in the database

## Troubleshooting

If you encounter issues:

1. **Environment variables not loading**: Make sure your [.env](file:///c:/Users/dhrub/OneDrive/Desktop/APP/.env) file is in the root directory and the variables are correctly named
2. **Database connection errors**: Verify that your Supabase URL and keys are correct
3. **Authentication errors**: Check that the auth providers are properly configured in the Supabase dashboard