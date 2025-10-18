# How to Add a PNG Logo to Your Application

This guide explains how to replace the current SVG logo with your own PNG logo.

## Steps to Add Your PNG Logo

### 1. Add Your PNG File

1. Place your PNG logo file in the `public` directory
2. Rename it to `logo.png` for automatic usage, or use any name you prefer

### 2. If You Renamed Your File

If you didn't name your file `logo.png`, you can specify the path when using the Logo component:

```jsx
// If your file is named "my-logo.png"
<Logo type="png" src="/my-logo.png" size="lg" />
```

### 3. Using Your PNG Logo

To use the PNG version of the logo, pass the `type` prop:

```jsx
<Logo type="png" size="lg" />
```

If your PNG file has a different name, specify it with the `src` prop:

```jsx
<Logo type="png" src="/my-custom-logo.png" size="lg" />
```

### 4. Converting All Logos to PNG

If you want to replace all SVG logos with PNG versions, you'll need to update each usage:

1. **Main Page** - Update in `src/app/page.tsx`
2. **Sign In Page** - Update in `src/app/(auth)/sign-in/page.tsx`
3. **Sign Up Page** - Update in `src/app/(auth)/sign-up/page.tsx`
4. **Reset Password Page** - Update in `src/app/(auth)/reset-password/page.tsx`
5. **Debug Reset Page** - Update in `src/app/(auth)/debug-reset/page.tsx`

For each file, find:
```jsx
<Logo size="lg" />
```

And replace with:
```jsx
<Logo type="png" size="lg" />
```

## Logo Size Options

The logo component supports 4 sizes:
- `sm`: 24x24 pixels
- `md`: 32x32 pixels
- `lg`: 40x40 pixels
- `xl`: 48x48 pixels

## PNG Logo Best Practices

1. **File Size**: Keep your PNG file under 100KB for optimal performance
2. **Dimensions**: Use a square aspect ratio (e.g., 100x100 pixels)
3. **Transparency**: PNG supports transparency, which can be useful for different backgrounds
4. **Resolution**: Create your logo at 2x the largest size you'll need for crisp display on high-DPI screens

## Testing Your PNG Logo

After adding your PNG file:

1. Restart your development server: `npm run dev`
2. Visit each page to verify the logo appears correctly:
   - Main landing page
   - Sign in page
   - Sign up page
   - Reset password page
   - Authenticated views

## Troubleshooting

### Logo Not Appearing

1. Check that your PNG file is in the `public` directory
2. Verify the filename matches what's referenced in the Logo component
3. Check the browser's developer tools for 404 errors on the image

### Logo Looks Pixelated

1. Use a higher resolution version of your logo
2. Consider creating the logo at 2x the display size

### Logo Has Wrong Colors

1. If your logo has transparency, check it against different background colors
2. Consider creating different versions for light and dark backgrounds