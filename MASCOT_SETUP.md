# Aadhaar Mascot Setup Guide

## 📋 Overview

The Citizen Login page now includes Aadhaar mascot illustrations on both sides of the login form. This guide explains how to add your official Aadhaar mascot image.

## 🎨 Image Requirements

- **Format**: PNG, SVG, or JPG
- **Recommended Size**: 192x256px (or proportional)
- **Background**: Transparent (PNG) or white background
- **File Name**: `aadhaar-mascot.png` (or update the path in code)

## 📁 Adding Your Mascot Image

### Option 1: Add to Public Folder (Recommended)

1. Place your mascot image in the `public` folder:
   ```
   public/aadhaar-mascot.png
   ```

2. The component will automatically use it at `/aadhaar-mascot.png`

### Option 2: Use External URL

1. Update `src/components/ui/mascot.tsx`:
   ```typescript
   const mascotImageUrl = 'https://your-domain.com/aadhaar-mascot.png';
   ```

### Option 3: Custom Path

1. If your image is in a subfolder:
   ```typescript
   const mascotImageUrl = '/images/aadhaar-mascot.png';
   ```

## 🎯 Responsive Behavior

- **Desktop (lg+)**: Shows mascots on both left and right sides
- **Tablet (md)**: Shows mascot only on the left side
- **Mobile**: Mascots are hidden (form-focused)

## ✨ Features

- **Floating Animation**: Subtle vertical movement (4s cycle)
- **Wave Animation**: Right mascot has slight rotation
- **Welcome Animation**: Scales up slightly on successful login
- **Accessibility**: `aria-hidden="true"` - purely decorative
- **Fallback**: Shows styled placeholder if image fails to load

## 🔧 Customization

### Adjust Mascot Size

Edit `src/components/ui/mascot.tsx`:
```typescript
// Change from w-48 (192px) to your preferred size
className="w-64 h-auto object-contain" // Larger
className="w-40 h-auto object-contain"   // Smaller
```

### Adjust Animation Speed

```typescript
// In floatingAnimation
duration: 6, // Slower (was 4)
duration: 2, // Faster (was 4)
```

### Change Opacity on Login

```typescript
// In Mascot component
opacity: isLoggedIn ? 0.5 : 1, // More fade (was 0.7)
```

## 📱 Testing

1. **Desktop**: Check both mascots appear
2. **Tablet**: Check only left mascot appears
3. **Mobile**: Check mascots are hidden
4. **Login Flow**: Verify welcome animation triggers

## 🎨 Current Fallback

If the image doesn't load, a styled placeholder with:
- Gradient background (primary/accent/success colors)
- Shield icon
- "Aadhaar Mascot" text
- "Trust & Security" subtitle

This ensures the page always looks professional even without the image.

## ✅ Checklist

- [ ] Add mascot image to `public/` folder
- [ ] Verify image loads correctly
- [ ] Test responsive behavior (desktop/tablet/mobile)
- [ ] Verify animations work smoothly
- [ ] Check accessibility (mascots don't interfere with form)
- [ ] Test login flow (welcome animation)

---

**Note**: The mascot is purely decorative and does not affect form functionality or accessibility.
