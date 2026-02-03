# Antigravity Styling Guide (Approximation)

**Note:** The specific website `antigravity.google` renders its content dynamically and was not directly accessible for code inspection. However, based on its domain and likely association with Google's modern internal tools (often built with Material 3 or the "Google Material" proprietary theme), the following styling system replicates that specific high-end, clean, and futuristic aesthetic.

## 1. Typography

Google's modern web properties rely heavily on **Google Sans** (product branding) and **Roboto** (UI text), or system-native sans-serifs for performance.

### Font Families
- **Display / Headings:** `"Google Sans"`, `Inter`, `-apple-system`, `BlinkMacSystemFont`, `sans-serif`
- **Body / UI:** `"Roboto"`, `Inter`, `system-ui`, `sans-serif`
- **Monospace (Code):** `"Google Sans Mono"`, `"Roboto Mono"`, `monospace`

### Hierarchy & Scaling
- **Display Large:** 57px / 64px line-height / -0.25px spacing (Light/Regular)
- **Display Medium:** 45px / 52px line-height / 0px spacing
- **Headline Large:** 32px / 40px line-height / 0px spacing
- **Body Large:** 16px / 24px line-height / 0.5px spacing
- **Label Medium (Buttons):** 14px / 20px line-height / 0.1px spacing (Medium Weight)

---

## 2. Color Palette (Dark Theme Focus)

Modern Google developer tools often default to a high-contrast dark theme (often called "Cloud Dark" or "IDE Dark").

### Backgrounds
- **Surface Base:** `#1F1F1F` or `#131314` (Deep matte charcoal, not pure black)
- **Surface Container:** `#2D2F31` (Cards, sidebars)
- **Surface Highlight:** `#3C4043` (Hover states)

### Text Colors
- **Primary Text:** `#E8EAED` (High emphasis, ~90% white)
- **Secondary Text:** `#9AA0A6` (Medium emphasis, ~60% white)
- **Disabled/Placeholder:** `#5F6368`

### Brand Accents (Google Brand)
- **Blue:** `#8AB4F8` (Light blue for dark mode links/primary actions)
- **Red:** `#F28B82` (Errors, destructive actions)
- **Yellow:** `#FDD663` (Warnings, highlights)
- **Green:** `#81C995` (Success, secure status)

### "Antigravity" Specifics (Inferred)
If the theme implies "anti-gravity" or physics, it likely uses:
- **Primary Accent:** Neon Purple/Violet (`#C58AF9`) or Electric Blue (`#8AB4F8`)
- **Gradients:** Subtle linear gradients for buttons or hero text (e.g., Blue to Violet).

---

## 3. UI Elements & Components

### Shapes & Borders
- **Cards/Containers:** `border-radius: 12px` or `16px` (Rounded standard)
- **Buttons:** `border-radius: 9999px` (Pill shape)
- **Inputs:** `border-radius: 4px` or `8px` with a bottom border focus animation.

### Shadows & Depth
- **Elevation 1:** `box-shadow: 0 1px 2px 0 rgba(0,0,0,0.3), 0 1px 3px 1px rgba(0,0,0,0.15)`
- **Elevation 2 (Hover):** `box-shadow: 0 1px 2px 0 rgba(0,0,0,0.3), 0 2px 6px 2px rgba(0,0,0,0.15)`

### Interactive States
- **Ripple Effect:** Standard Material ink ripple on click.
- **Hover:** 8% white overlay on the base color.

---

## 4. Implementation (Tailwind CSS Snippets)

To achieve this look in your `globals.css` or Tailwind config:

```css
:root {
  --bg-surface: #131314;
  --bg-card: #2D2F31;
  --text-primary: #E8EAED;
  --text-secondary: #9AA0A6;
  --accent-blue: #8AB4F8;
}

body {
  background-color: var(--bg-surface);
  color: var(--text-primary);
  font-family: 'Inter', sans-serif; /* Fallback for Google Sans */
}
```

```tsx
// Example Button Component
<button className="bg-[#8AB4F8] text-[#202124] px-6 py-2.5 rounded-full font-medium hover:bg-[#AECBFA] transition-colors shadow-md">
  Get Started
</button>

// Example Card
<div className="bg-[#2D2F31] border border-[#3C4043] rounded-2xl p-6 text-[#E8EAED]">
  <h3 className="text-xl font-google-sans mb-2">Project Antigravity</h3>
  <p className="text-[#9AA0A6]">
    Experience the weightlessness of modern web development.
  </p>
</div>
```
