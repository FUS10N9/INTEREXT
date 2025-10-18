# How to Fix "Invalid Reset Link" Error

This document provides a step-by-step guide to resolve the "Invalid Reset Link" error in the Interext application.

## Understanding the Problem

The "Invalid Reset Link" error occurs when the password reset link sent by Supabase cannot be validated. This typically happens due to:

1. Incorrect Supabase Site URL configuration
2. Mismatched redirect URLs
3. Expired or already used tokens
4. Environment variables not properly loaded

## Step-by-Step Solution

### Step 1: Verify Supabase Configuration

First, verify that your Supabase configuration is correct:

```bash
npm run check-supabase-config
```

This should show that your environment variables are properly set.

### Step 2: Check Supabase Dashboard Settings

1. Log in to your Supabase dashboard
2. Go to **Settings** → **Configuration** → **Auth**
3. Verify the **Site URL** is set correctly:
   - For local development: `http://localhost:3000` or `http://localhost:3001`
   - For production: `https://yourdomain.com`

### Step 3: Configure Redirect URLs

In the same **Auth** settings page:

1. Find the **Redirect URLs** section
2. Add the following URLs:
   - `http://localhost:3000/*` (for local development)
   - `http://localhost:3001/*` (for local development)
   - `http://localhost:3000/reset-password`
   - `http://localhost:3001/reset-password`
   - For production: `https://yourdomain.com/*` and `https://yourdomain.com/reset-password`

### Step 4: Restart Development Server

After making configuration changes, restart your development server:

```bash
npm run dev
```

### Step 5: Test the Password Reset Flow

1. Go to the sign-in page (`/sign-in`)
2. Enter your email address
3. Click the "Forgot?" link
4. Check your email for the reset link (check spam folder too)
5. Click the link and verify it takes you to the reset password page

## Debugging Steps

If you're still experiencing issues, use the debugging tools:

### 1. Use the Debug Page

Navigate to `/debug-reset` to see detailed information about the URL parameters.

### 2. Check Browser Console

Open the browser's developer tools and check the console for error messages when loading the reset password page.

### 3. Verify Token Format

Supabase password reset links should contain `access_token` and `refresh_token` parameters. The URL should look like:

```
http://localhost:3000/reset-password?access_token=...&refresh_token=...&expires_in=...
```

## Common Issues and Solutions

### Issue 1: Site URL Mismatch

**Symptoms**: "Invalid or expired reset link" error

**Solution**: 
1. Ensure the Site URL in Supabase matches your application URL
2. Restart your development server after making changes

### Issue 2: Redirect URL Not Whitelisted

**Symptoms**: Redirect loop or "Invalid redirect URL" error

**Solution**:
1. Add your application URLs to the Redirect URLs list in Supabase Auth settings
2. Include both wildcard (`/*`) and specific paths (`/reset-password`)

### Issue 3: Environment Variables Not Loaded

**Symptoms**: "Supabase is not properly configured" error

**Solution**:
1. Verify your [.env](file:///c:/Users/dhrub/OneDrive/Desktop/APP/.env) file contains the correct values
2. Restart your development server
3. Run `npm run check-supabase-config` to verify

## Production Deployment

When deploying to production:

1. Update the Site URL in Supabase to your production domain
2. Add your production domain to the Redirect URLs
3. Ensure your production environment has the correct environment variables
4. Test the password reset flow in production

## Code Changes Made

The following improvements have been made to handle the reset link validation:

1. **Enhanced Token Extraction**: The reset password page now checks both query parameters and hash parameters
2. **Better Error Handling**: More detailed error messages are provided when validation fails
3. **Debugging Information**: Console logs have been added to help diagnose issues
4. **Improved User Feedback**: Clearer instructions for users when requesting password resets

## Additional Resources

- [Supabase Authentication Documentation](https://supabase.com/docs/guides/auth)
- [Password Reset Flow Documentation](file:///c:/Users/dhrub/OneDrive/Desktop/APP/PASSWORD_RESET_FLOW.md)
- [Password Reset Configuration Guide](file:///c:/Users/dhrub/OneDrive/Desktop/APP/PASSWORD_RESET_CONFIGURATION.md)