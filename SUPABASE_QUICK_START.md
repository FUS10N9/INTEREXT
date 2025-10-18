# Supabase Quick Start Guide

This guide will help you quickly set up Supabase for your Interext application.

## Step 1: Create a Supabase Project

1. Go to [supabase.com](https://supabase.com/) and sign up or log in
2. Click "New Project"
3. Fill in the project details:
   - Name: Interext (or any name you prefer)
   - Database password: Create a strong password
   - Region: Choose the region closest to you
4. Click "Create Project"

## Step 2: Get Your API Credentials

1. After your project is created, go to Project Settings → API
2. Find the following information:
   - Project URL (starts with https://)
   - anon public key (under Project API keys)
   - service_role secret key (under Project API keys)

## Step 3: Update Your Environment Variables

Open your [.env](file:///c:/Users/dhrub/OneDrive/Desktop/APP/.env) file and replace the placeholder values:

```env
# Replace these with your actual Supabase credentials
NEXT_PUBLIC_SUPABASE_URL=your-actual-project-url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-actual-anon-key
SUPABASE_SERVICE_ROLE_KEY=your-actual-service-role-key
```

For example:
```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project-ref.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
SUPABASE_SERVICE_ROLE_KEY=eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9...
```

## Step 4: Run the Database Migration

1. In your Supabase dashboard, go to SQL Editor
2. Copy the contents of [supabase/migrations/001_create_profiles_table.sql](file:///c:/Users/dhrub/OneDrive/Desktop/APP/supabase/migrations/001_create_profiles_table.sql)
3. Paste it into the SQL Editor and click "Run"

## Step 5: Enable Authentication Providers

1. In your Supabase dashboard, go to Authentication → Providers
2. Enable Email authentication
3. Optionally enable Google authentication if you want OAuth login

## Step 6: Test Your Configuration

1. Check your configuration:
   ```bash
   npm run check-supabase-config
   ```

2. Restart your development server:
   ```bash
   npm run dev
   ```

## Troubleshooting

If you're still seeing errors:

1. Make sure you've restarted your development server after updating environment variables
2. Check that there are no extra spaces in your environment variables
3. Verify that your Supabase URL starts with "https://"
4. Make sure your API keys are correct

You can verify your configuration at any time by running:
```bash
npm run check-supabase-config
```