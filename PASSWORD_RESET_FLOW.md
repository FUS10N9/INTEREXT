# Password Reset Flow

## Overview
This document explains how the password reset functionality works in the Interext application.

## Flow Diagram

```mermaid
graph TD
    A[User on Sign In Page] --> B[Clicks Forgot Password]
    B --> C[Enter Email Address]
    C --> D[Submit Reset Request]
    D --> E[Supabase Sends Reset Email]
    E --> F[User Receives Email with Link]
    F --> G[Clicks Reset Link]
    G --> H[Redirected to Reset Password Page]
    H --> I[Enter New Password]
    I --> J[Confirm New Password]
    J --> K[Submit New Password]
    K --> L[Password Updated Successfully]
    L --> M[Redirected to Sign In Page]
```

## Implementation Details

### 1. Forgot Password Link
- Located on the sign-in page next to the password field
- When clicked, it sends a password reset email to the user's registered email address
- The email contains a secure link that redirects to the reset password page

### 2. Reset Password Page
- Accessible only through the secure link sent in the email
- Validates the reset token from the URL hash parameters
- Allows users to set a new password
- Password must be at least 6 characters
- Requires password confirmation for validation

### 3. Security Features
- Reset links are time-limited and can only be used once
- Links contain secure tokens that are validated by Supabase
- Passwords are securely hashed and stored by Supabase
- After password reset, user is automatically signed out and must sign in with the new password

## Files Modified

1. `src/app/(auth)/sign-in/page.tsx` - Added forgot password functionality
2. `src/app/(auth)/reset-password/page.tsx` - Created new reset password page

## How to Test

1. Navigate to the sign-in page
2. Enter your email address (without entering a password)
3. Click the "Forgot?" link
4. Check your email for the reset password link
5. Click the link in the email
6. You should be redirected to the reset password page
7. Enter and confirm your new password
8. Submit the form
9. You should see a success message and be redirected to the sign-in page