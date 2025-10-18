# Password Reset Configuration Guide

This guide explains how to properly configure Supabase for password reset functionality in the Interext application.

## Common Issues and Solutions

### 1. "Invalid Reset Link" Error

This error typically occurs due to one of the following reasons:

1. **Incorrect Site URL Configuration in Supabase**
2. **Mismatched Redirect URLs**
3. **Expired or Already Used Tokens**
4. **Environment Variables Not Properly Set**

## Supabase Configuration

### Step 1: Configure Site URL

1. Go to your Supabase project dashboard
2. Navigate to **Settings** → **Configuration** → **Auth**
3. Find the **Site URL** field
4. Set it to your application's URL:
   - For local development: `http://localhost:3000` or `http://localhost:3001` (depending on which port Next.js is using)
   - For production: `https://yourdomain.com`

### Step 2: Configure Redirect URLs

1. In the same **Auth** settings page, find the **Redirect URLs** section
2. Add your application's URLs:
   - For local development: `http://localhost:3000/*` and `http://localhost:3001/*`
   - For production: `https://yourdomain.com/*`
   - Specifically for password reset: `http://localhost:3000/reset-password` and `http://localhost:3001/reset-password`

### Step 3: Verify Environment Variables

Ensure your [.env](file:///c:/Users/dhrub/OneDrive/Desktop/APP/.env) file contains the correct Supabase credentials:

```env
NEXT_PUBLIC_SUPABASE_URL=your_actual_supabase_project_url
NEXT_PUBLIC_SUPABASE_ANON_KEY=your_actual_supabase_anon_key
```

## Testing the Configuration

### 1. Restart Development Server

After making configuration changes, always restart your development server:

```bash
npm run dev
```

### 2. Test Password Reset Flow

1. Go to the sign-in page
2. Enter your email address
3. Click the "Forgot?" link
4. Check your email for the reset link
5. Click the link and verify it takes you to the reset password page

## Troubleshooting

### Issue: Reset Link Still Invalid

1. **Check Site URL**: Ensure the Site URL in Supabase matches your application URL
2. **Check Redirect URLs**: Ensure the redirect URLs include your reset password path
3. **Verify Environment Variables**: Make sure your [.env](file:///c:/Users/dhrub/OneDrive/Desktop/APP/.env) file has the correct values and restart the server
4. **Check Supabase Logs**: Look at the Supabase authentication logs for more detailed error information

### Issue: Email Not Received

1. **Check Spam Folder**: The reset email might be in your spam folder
2. **Verify Email Address**: Ensure you're using the correct email address registered with your account
3. **Check Supabase Email Settings**: Verify that email sending is properly configured in your Supabase project

## Code Implementation Details

### Reset Password Page

The reset password page (`src/app/(auth)/reset-password/page.tsx`) handles token validation by:

1. Extracting tokens from both query parameters and hash parameters (for backward compatibility)
2. Setting the session with the provided tokens
3. Displaying appropriate error messages if the tokens are invalid or expired

### Sign-In Page

The sign-in page (`src/app/(auth)/sign-in/page.tsx`) handles password reset requests by:

1. Sending a reset password email with the correct redirect URL
2. Providing user feedback when the email is sent
3. Handling errors appropriately

## Security Considerations

1. **Token Expiration**: Supabase tokens expire after a certain period for security
2. **Single Use**: Reset tokens can only be used once
3. **Secure Transport**: Always use HTTPS in production
4. **Environment Variables**: Never commit actual Supabase credentials to version control

## Production Deployment

When deploying to production:

1. Update the Site URL in Supabase to your production domain
2. Add your production domain to the Redirect URLs
3. Ensure your production environment has the correct environment variables
4. Test the password reset flow in production