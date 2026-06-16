---
name: Canine Compassion
colors:
  surface: '#fbf9f5'
  surface-dim: '#dbdad6'
  surface-bright: '#fbf9f5'
  surface-container-lowest: '#ffffff'
  surface-container-low: '#f5f3ef'
  surface-container: '#efeeea'
  surface-container-high: '#eae8e4'
  surface-container-highest: '#e4e2de'
  on-surface: '#1b1c1a'
  on-surface-variant: '#504441'
  inverse-surface: '#30312e'
  inverse-on-surface: '#f2f0ed'
  outline: '#827470'
  outline-variant: '#d4c3be'
  surface-tint: '#77574d'
  primary: '#442a22'
  on-primary: '#ffffff'
  primary-container: '#5d4037'
  on-primary-container: '#d4ada1'
  inverse-primary: '#e7bdb1'
  secondary: '#496800'
  on-secondary: '#ffffff'
  secondary-container: '#c8f17a'
  on-secondary-container: '#4e6e00'
  tertiary: '#352f2c'
  on-tertiary: '#ffffff'
  tertiary-container: '#4c4542'
  on-tertiary-container: '#bdb3af'
  error: '#ba1a1a'
  on-error: '#ffffff'
  error-container: '#ffdad6'
  on-error-container: '#93000a'
  primary-fixed: '#ffdbd0'
  primary-fixed-dim: '#e7bdb1'
  on-primary-fixed: '#2c160e'
  on-primary-fixed-variant: '#5d4037'
  secondary-fixed: '#c8f17a'
  secondary-fixed-dim: '#add461'
  on-secondary-fixed: '#131f00'
  on-secondary-fixed-variant: '#364e00'
  tertiary-fixed: '#ece0dc'
  tertiary-fixed-dim: '#cfc4c0'
  on-tertiary-fixed: '#201a18'
  on-tertiary-fixed-variant: '#4c4542'
  background: '#fbf9f5'
  on-background: '#1b1c1a'
  surface-variant: '#e4e2de'
typography:
  headline-xl:
    fontFamily: Source Serif 4
    fontSize: 48px
    fontWeight: '700'
    lineHeight: 56px
    letterSpacing: -0.02em
  headline-lg:
    fontFamily: Source Serif 4
    fontSize: 32px
    fontWeight: '600'
    lineHeight: 40px
  headline-lg-mobile:
    fontFamily: Source Serif 4
    fontSize: 28px
    fontWeight: '600'
    lineHeight: 36px
  body-md:
    fontFamily: Plus Jakarta Sans
    fontSize: 16px
    fontWeight: '400'
    lineHeight: 24px
  body-lg:
    fontFamily: Plus Jakarta Sans
    fontSize: 18px
    fontWeight: '400'
    lineHeight: 28px
  label-sm:
    fontFamily: Plus Jakarta Sans
    fontSize: 14px
    fontWeight: '600'
    lineHeight: 20px
    letterSpacing: 0.05em
  button:
    fontFamily: Plus Jakarta Sans
    fontSize: 16px
    fontWeight: '700'
    lineHeight: 16px
rounded:
  sm: 0.25rem
  DEFAULT: 0.5rem
  md: 0.75rem
  lg: 1rem
  xl: 1.5rem
  full: 9999px
spacing:
  unit: 8px
  container-max: 1280px
  gutter: 24px
  margin-mobile: 16px
  margin-desktop: 48px
---

## Brand & Style
The design system is built on a foundation of empathy, trust, and professional warmth. It targets prospective pet owners, animal welfare advocates, and donors. The visual language balances the authority of an established institution with the approachability of a local community center.

The style is a refined mix of **Modern Corporate** and **Tactile Minimalism**. It utilizes heavy whitespace to allow high-quality photography of dogs to breathe, ensuring the emotional connection remains the focal point. Subtle skeuomorphic hints, such as soft-press buttons and organic textures, evoke a sense of touch and domestic comfort. The overall experience should feel like a guided, supportive journey toward a life-changing friendship.

## Colors
The palette is derived from natural earth tones to ground the brand in stability and life.
- **Primary (Bark Brown):** Used for primary typography and navigation to establish authority and warmth.
- **Secondary (Meadow Green):** Reserved for growth-oriented actions, success states, and key "Adopt" Call-to-Actions.
- **Tertiary (Soft Sand):** Used for secondary backgrounds and subtle UI separators to avoid the clinical feel of pure gray.
- **Neutral (Cream Bone):** The base surface color, providing a softer, more inviting alternative to stark white.

## Typography
This design system employs a sophisticated pairing of **Source Serif 4** for headlines and **Plus Jakarta Sans** for interface elements and body copy. 

Headlines use the serif face to convey a sense of tradition, storytelling, and reliability. Body text uses the rounded, contemporary sans-serif to ensure maximum legibility and a friendly, optimistic tone. All serif headings should utilize a slightly tighter letter-spacing to maintain a modern editorial feel. All interactive labels are set in the sans-serif face for functional clarity.

## Layout & Spacing
The layout follows a **Fluid Grid** system based on an 8px rhythmic scale.
- **Desktop:** A 12-column grid with 24px gutters. Large 48px outer margins provide a spacious, premium feel.
- **Tablet:** 8-column grid with 20px gutters.
- **Mobile:** 4-column grid with 16px gutters and margins.

Spacing between major sections should be generous (80px - 120px) to maintain the "calm and professional" brand personality. Use a "safe area" philosophy for dog profile cards, ensuring padding is never less than 24px to keep information clear and accessible.

## Elevation & Depth
Visual hierarchy is established through **Ambient Shadows** and **Tonal Layering**. 
Surfaces do not use harsh borders. Instead, depth is created using multi-layered, low-opacity shadows (Blur: 20px, Spread: -5px, Color: Bark Brown at 8% opacity). 

When a user interacts with a card (e.g., a dog's profile), the shadow should subtly expand and soften, simulating the element lifting off the page. Backgrounds use "Soft Sand" for container areas to distinguish them from the "Cream Bone" main page surface without creating high-contrast jarring lines.

## Shapes
The shape language is organic and approachable. This design system uses **Rounded** corners (0.5rem base) for all standard components like input fields and small cards. 

Large-scale containers and featured imagery use `rounded-xl` (1.5rem) to reinforce the friendly, non-threatening nature of the brand. Buttons should always feel "touchable"—avoid sharp points at all costs to maintain the empathetic aesthetic.

## Components
- **Buttons:** Primary buttons use a solid "Meadow Green" fill with white text and a subtle 2px bottom "press-shadow" for tactile feedback. Secondary buttons use a "Bark Brown" outline.
- **Dog Profile Cards:** Feature a high-aspect-ratio image at the top with `rounded-xl` top corners. The content area below uses a 24px inner padding with a "body-lg" title and "label-sm" chips for traits (e.g., "Good with kids").
- **Chips/Tags:** Use a soft "Tertiary" background with "Primary" text. These are pill-shaped to stand out from the rectangular card structure.
- **Input Fields:** Use the "Soft Sand" background with a 1px border that shifts to "Secondary Green" on focus. Label text is always "Bark Brown" for accessibility.
- **Progress Steppers:** Essential for the adoption application form; use soft-rounded icons and a connecting "Meadow Green" line to visualize the journey forward.
- **Inspirational Banners:** Full-width sections with background images at 20% opacity over "Neutral", featuring a centered "Headline-xl" to share success stories.