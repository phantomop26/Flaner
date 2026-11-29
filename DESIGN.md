# Flaner Design System

**Subject:** Art discovery and investment platform for NYC galleries and emerging collectors.

**Audience:** Art enthusiasts aged 25-55, from casual visitors to serious collectors and investors.

**Primary Job:** Help users discover galleries, understand the art market, and make informed decisions about viewing and collecting art.

---

## Design Philosophy

Flaner should feel like visiting a real gallery: uncluttered, information-rich, and focused on the work. The interface gets out of the way to let the content breathe.

**Key Principles:**
- Serious, not trendy. The art world is conservative. No gradients, no animated distractions.
- Content-first. Gallery names, locations, and information are what matter. UI is secondary.
- Professional typography. Clear hierarchy through scale and weight, not color.
- Real information. Every field serves a purpose for discovery and decision-making.
- Minimal visual decoration. Let white space work. No unnecessary shadows or borders.

---

## Color Palette

**Base Palette** (all functional, no decorative use)

| Token | Hex | Use |
|-------|-----|-----|
| White | #FFFFFF | Backgrounds |
| Neutral-50 | #FAFAFA | Light backgrounds, hover states |
| Neutral-100 | #F3F3F3 | Subtle backgrounds |
| Neutral-200 | #E8E8E8 | Borders, dividers |
| Neutral-400 | #9CA3AF | Secondary text |
| Neutral-600 | #4B5563 | Body text |
| Neutral-900 | #0F0F0F | Headlines, primary text |
| Accent | #000000 | Focus states, links, CTAs |

**No gradients. No decorative colors. No multi-color accents.**

The black accent is for interaction and emphasis only: focus states on links, active navigation, button states.

---

## Typography

**Typeface:** Inter (sans-serif) for all text

- Purpose: Clean, modern, highly readable, designed for screens
- Used at: 14px, 16px, 18px, 20px, 24px, 32px
- No serif variant. No display typeface. One family throughout.

**Type Scale**

| Level | Size | Weight | Line-Height | Use |
|-------|------|--------|-------------|-----|
| Headline 1 | 32px | 500 | 1.2 | Page titles |
| Headline 2 | 24px | 500 | 1.3 | Section titles |
| Headline 3 | 20px | 500 | 1.4 | Subsection titles, gallery names |
| Body Large | 18px | 400 | 1.6 | Introductory content |
| Body | 16px | 400 | 1.6 | Main content, gallery descriptions |
| Body Small | 14px | 400 | 1.6 | Secondary information, metadata |
| Label | 12px | 500 | 1.5 | Tags, badges, helper text |

**Rules:**
- Max line-width: 70 characters for body text
- Never accent a single word with color or italics in a headline
- Never use ALL CAPS for labels or eyebrows
- Weights: 400 (regular) and 500 (medium) only
- No bold, no light, no extra-bold

---

## Layout & Spacing

**Spacing Scale** (all based on 4px grid)

| Token | Value | Use |
|-------|-------|-----|
| xs | 4px | Tight spacing within components |
| sm | 8px | Small gaps |
| md | 16px | Standard spacing |
| lg | 24px | Section spacing |
| xl | 32px | Large content blocks |
| 2xl | 48px | Between major sections |
| 3xl | 64px | Hero spacing |

**Alignment:**
- Left-aligned for lists and galleries
- Centered headers only when it's the entire page experience
- 1240px max content width (accounting for padding)
- Generous margins on mobile (16px), 32px on tablet, 48px on desktop

**No rounded corners.** Use sharp corners or no corners at all.

**Borders:**
- Use only where necessary for structure (between sections)
- Color: Neutral-200
- Weight: 1px only
- Never use shadows

---

## Components

### Gallery Item (List)

```
Gallery Name                                                    ★ 4.8
Chelsea, Manhattan · Est. 1996

Specific description of what this gallery does and focuses on.
Can be 2-3 sentences. Real information only.

International Contemporary • Photography           → Explore
```

**Structure:**
- Gallery name in Headline 3, left-aligned
- Metadata (location, established year) in Body Small, Neutral-400
- Description in Body, full width, max 70 characters
- Tags in Label weight, plain text boxes with thin borders
- Action link (→ Explore) fades in on hover

**No cards. No background colors. No decorative elements.**

### Navigation

```
Flaner

Galleries  Artists  About  Sign In
```

- Left logo, right navigation
- No background
- Active state: underline with black
- Hover: color change to Neutral-600

### Search

```
Search galleries, neighborhoods, styles...
_________________________________
```

- Simple input field
- Placeholder text in Neutral-400
- Border on focus only (black)
- No icon, no button wrapper

### Filters

Sidebar list:
```
Art Style
 ☐ Contemporary
 ☐ Photography
 ☐ Installation

Location
 ☐ Chelsea
 ☐ Lower East Side
 ☐ Williamsburg
```

- Checkboxes (plain HTML)
- Expandable sections with no decoration
- No background cards
- Results filter in real-time

### Empty State

```
No galleries found.

Try different search terms or adjust your filters.
```

- Centered, using Body
- One line explanation, one line suggestion
- No icon, no decoration

### Error State

```
Something went wrong.

We couldn't load the galleries. Please refresh the page.
```

- Centered text
- Brief explanation of what failed
- Actionable next step

---

## Interactions

**Motion:**
- Page transitions: fade-in, 200ms
- Hover effects on interactive elements: subtle color change only
- Focus states: 2px black outline
- No slide animations, no bounces, no springs

**States:**
- Hover: Text color to Neutral-700, background to Neutral-50 (list items only)
- Active/Focus: Black outline or underline
- Disabled: Neutral-400 text, no interaction
- Loading: Skeleton loading with Neutral-100 blocks

**Responsive:**
- Mobile: 16px padding, single column
- Tablet: 32px padding, sidebar appears
- Desktop: 48px padding, full layout

---

## What This Design Is Not

❌ No gradients anywhere
❌ No rounded corners (except system defaults)
❌ No drop shadows or layer effects
❌ No decorative icons or emojis
❌ No animated backgrounds
❌ No "featured" badges or accent colors
❌ No multi-color status indicators
❌ No hero images or photography
❌ No marketing copy or hype
❌ No generic SaaS template feel

---

## What This Design Is

✅ Typography-first (clean, readable, hierarchical)
✅ Content-focused (real information displayed clearly)
✅ Grid-based (consistent spacing and alignment)
✅ Quiet and professional (let content speak)
✅ Functional (every element serves a purpose)
✅ Accessible (clear focus states, good contrast)
✅ Responsive (works on all screen sizes)
✅ Human-designed (intentional, not templated)

---

## Implementation Checklist

- [ ] Remove all gradient backgrounds
- [ ] Remove all box shadows
- [ ] Replace all cards with clean list items
- [ ] Update all borders to Neutral-200, 1px
- [ ] Update all type to Inter with correct scale
- [ ] Replace all color accents with black/neutral
- [ ] Remove all emojis and decorative icons
- [ ] Remove all rounded corners
- [ ] Add proper focus states (black outline)
- [ ] Add loading skeletons
- [ ] Add empty states
- [ ] Add error states
- [ ] Test mobile, tablet, desktop
- [ ] Review for unnecessary decoration

---

*This design system ensures every decision is intentional, every element serves the user, and the interface feels like a professionally designed application, not an AI-generated template.*
