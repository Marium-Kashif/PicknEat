# 🎨 PicknEat Splash Screen - Visual Representation

## 📱 Live Preview

**URL**: http://localhost:5173

---

## 🖼️ Screen Layout

```
╔═══════════════════════════════════════════════════════════╗
║                                                           ║
║                    Background: #FFFBF5                    ║
║                  (Warm Off-White)                         ║
║                                                           ║
║                                                           ║
║                     ┌─────────────┐                       ║
║                     │             │                       ║
║                     │   ╭─────╮   │                       ║
║                     │  ╱       ╲  │                       ║
║                     │ │  FORK   │ │  ← Animated Logo      ║
║                     │ │    &    │ │     (Pulse effect)    ║
║                     │ │  SPOON  │ │     Orange gradient   ║
║                     │  ╲       ╱  │     #FF6B35          ║
║                     │   ╰─────╯   │                       ║
║                     │   🍊 🥗 🍎  │  ← Decorative dots    ║
║                     └─────────────┘                       ║
║                                                           ║
║                                                           ║
║              Welcome to PicknEat                          ║
║           ═══════════════════════                         ║
║              Font: Bold, 4xl-5xl                          ║
║              Color: #2C3E50 (Dark Blue-Gray)              ║
║                                                           ║
║                                                           ║
║          Your campus canteen, simplified.                 ║
║          ────────────────────────────────                 ║
║              Font: Large                                  ║
║              Color: #7F8C8D (Medium Gray)                 ║
║                                                           ║
║                                                           ║
║                                                           ║
║        ┌─────────────────────────────────────┐            ║
║        │                                     │            ║
║        │         I'm New Here                │            ║
║        │                                     │            ║
║        └─────────────────────────────────────┘            ║
║          Background: #FF6B35 (Orange)                     ║
║          Hover: #FF8C42 + Scale(1.05)                     ║
║          Text: White, Bold                                ║
║                                                           ║
║                                                           ║
║        ┌─────────────────────────────────────┐            ║
║        │                                     │            ║
║        │    I've Been Here Before            │            ║
║        │                                     │            ║
║        └─────────────────────────────────────┘            ║
║          Background: White                                ║
║          Border: Gray                                     ║
║          Hover: Light Gray                                ║
║          Text: #FF6B35 (Orange), Bold                     ║
║                                                           ║
║                                                           ║
╚═══════════════════════════════════════════════════════════╝
```

---

## 🎭 Component Breakdown

### 1. Logo Component
```tsx
<Logo className="h-40 w-40 mx-auto" />
```

**Visual Elements**:
- Outer circle with orange gradient (#FF6B35 → #FF8C42)
- Fork on the left (3 prongs)
- Spoon on the right (oval head)
- Plate/bowl at the bottom (ellipse)
- 3 colorful food dots (orange, green, red)
- Subtle pulse animation (3s infinite)

**Size**: 160px × 160px (h-40 w-40)

---

### 2. Heading
```tsx
<h1>Welcome to PicknEat</h1>
```

**Styling**:
- Font Size: 2.25rem - 3rem (responsive)
- Font Weight: 800 (extrabold)
- Color: #2C3E50
- Margin Top: 2rem

---

### 3. Tagline
```tsx
<p>Your campus canteen, simplified.</p>
```

**Styling**:
- Font Size: 1.125rem
- Color: #7F8C8D
- Margin Top: 0.5rem
- Margin Bottom: 2.5rem

---

### 4. Primary Button (Register)
```tsx
<button>I'm New Here</button>
```

**Styling**:
- Background: #FF6B35 (Orange)
- Hover Background: #FF8C42
- Text Color: White
- Font Weight: Bold
- Padding: 0.75rem 1rem
- Border Radius: 0.5rem
- Width: 100% (max 320px)
- Hover Effect: Scale(1.05)
- Transition: Transform

---

### 5. Secondary Button (Login)
```tsx
<button>I've Been Here Before</button>
```

**Styling**:
- Background: White
- Hover Background: #E5E7EB (Light Gray)
- Text Color: #FF6B35 (Orange)
- Font Weight: Bold
- Padding: 0.75rem 1rem
- Border: 1px solid #D1D5DB
- Border Radius: 0.5rem
- Width: 100% (max 320px)
- Transition: Colors

---

## 📐 Spacing & Layout

```
Container:
├── Min Height: 100vh (full screen)
├── Display: Flex Column
├── Align: Center
├── Justify: Center
├── Padding: 1rem
└── Text Align: Center

Logo Container:
└── Animation: pulse-subtle

Buttons Container:
├── Space Between: 1rem (vertical)
├── Width: 100%
└── Max Width: 320px
```

---

## 🎨 Color Palette Used

| Element | Color | Hex Code |
|---------|-------|----------|
| Background | Warm Off-White | `#FFFBF5` |
| Logo Gradient Start | Orange | `#FF6B35` |
| Logo Gradient End | Light Orange | `#FF8C42` |
| Primary Button | Orange | `#FF6B35` |
| Primary Button Hover | Light Orange | `#FF8C42` |
| Heading Text | Dark Blue-Gray | `#2C3E50` |
| Tagline Text | Medium Gray | `#7F8C8D` |
| Secondary Button | White | `#FFFFFF` |
| Secondary Button Text | Orange | `#FF6B35` |
| Button Border | Gray | `#D1D5DB` |

---

## 🎬 Animations

### Logo Pulse Animation
```css
@keyframes pulse {
  0%, 100% { opacity: 1; }
  50% { opacity: 0.8; }
}

Duration: 3s
Timing: cubic-bezier(0.4, 0, 0.6, 1)
Iteration: infinite
```

### Button Hover Effects

**Primary Button**:
- Transform: scale(1.05)
- Background: #FF6B35 → #FF8C42
- Transition: transform, background

**Secondary Button**:
- Background: white → light gray
- Transition: colors

---

## 📱 Responsive Behavior

### Mobile (< 768px)
- Heading: `text-4xl` (2.25rem)
- Logo: 160px × 160px
- Buttons: Full width (max 320px)
- Padding: 1rem

### Desktop (≥ 768px)
- Heading: `text-5xl` (3rem)
- Logo: 160px × 160px
- Buttons: Full width (max 320px)
- Padding: 1rem

---

## 🔄 User Interactions

### Click "I'm New Here"
```
Action: onNavigateToRegister()
Result: Navigate to registration screen
Console: "Navigating to Register screen..."
```

### Click "I've Been Here Before"
```
Action: onNavigateToLogin()
Result: Navigate to login screen
Console: "Navigating to Login screen..."
```

---

## ✨ Visual Effects Summary

1. **Logo**: Gentle pulsing animation
2. **Primary Button**: Scales up on hover + color change
3. **Secondary Button**: Background color change on hover
4. **Overall**: Smooth transitions (200-300ms)
5. **Focus States**: Outline for accessibility

---

## 🎯 Design Principles Applied

✅ **Consistency**: Orange theme throughout
✅ **Hierarchy**: Clear visual hierarchy (logo → heading → tagline → buttons)
✅ **Spacing**: Generous whitespace for breathing room
✅ **Contrast**: High contrast for readability
✅ **Feedback**: Visual feedback on interactions
✅ **Accessibility**: Focus states and proper contrast ratios
✅ **Responsiveness**: Works on all screen sizes
✅ **Performance**: Lightweight SVG logo, CSS animations

---

## 🚀 Live Demo

To see the splash screen in action:

1. Start the frontend: `cd frontend && npm run dev`
2. Open browser: http://localhost:5173
3. Interact with the buttons to see hover effects
4. Observe the gentle logo pulse animation
5. Try on different screen sizes (responsive)

---

**Status**: ✅ **FULLY IMPLEMENTED AND RUNNING**

The splash screen is beautiful, functional, and ready for user interaction!

