# Logo Customization Guide

This guide explains how to customize the logo in the Interext application.

## Current Implementation

The application currently uses a placeholder SVG logo component located at `src/components/Logo.tsx`. This component is used throughout the application in various sizes.

## How to Replace the Logo

### Option 1: Replace the SVG Logo Component

1. Open `src/components/Logo.tsx`
2. Replace the SVG content inside the `<svg>` tag with your own logo SVG
3. Adjust the colors and styling as needed

### Option 2: Use an Image File

1. Add your logo image file to the `public` directory (e.g., `public/logo.png`)
2. Replace the Logo component with an image tag:

```jsx
// Instead of <Logo size="lg" />
<img src="/logo.png" alt="Interext Logo" className="h-10 w-10" />
```

### Option 3: Create a New Logo Component

1. Create a new logo component in `src/components/`
2. Import and use it instead of the current Logo component

## Logo Usage Throughout the Application

The logo is currently used in the following places:

1. **Main Landing Page** - Large size in the center
2. **Sign In Page** - Large size above the form
3. **Sign Up Page** - Large size above the form
4. **Reset Password Page** - Large size above the form
5. **Debug Reset Page** - Large size above the content
6. **Authenticated Header** - Medium size next to the app name

## Customization Options

The Logo component accepts the following props:

- `size`: 'sm' | 'md' | 'lg' | 'xl' (default: 'md')
- `className`: Additional CSS classes to apply

### Size Options

- `sm`: 24x24 pixels
- `md`: 32x32 pixels
- `lg`: 40x40 pixels
- `xl`: 48x48 pixels

### Example Usage

```jsx
<Logo size="xl" className="text-blue-500" />
```

## Branding Guidelines

When replacing the logo, consider the following:

1. **Consistency**: Use the same logo throughout the application
2. **Responsive Design**: Ensure the logo looks good at all sizes
3. **Contrast**: Make sure the logo is visible against different background colors
4. **Accessibility**: Provide appropriate alt text for screen readers

## Testing Your Changes

After updating the logo:

1. Restart the development server: `npm run dev`
2. Check all pages where the logo appears:
   - Main landing page
   - Sign in page
   - Sign up page
   - Reset password page
   - Authenticated views

## Performance Considerations

- SVG logos generally have better performance than raster images
- If using raster images, optimize file size
- Consider using different resolutions for different device pixel densities