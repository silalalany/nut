# UI/UX & Theme Guidelines (Corporate Navy + iOS Aesthetic)

This document defines the core design system for this Next.js project. You MUST follow these rules to achieve a blend of a professional corporate dashboard and a modern iOS design language.

## 1. Overall Vibe & Aesthetic
- **Style:** Professional and clean, heavily inspired by modern iOS (Apple) design principles.
- **Key Characteristics:** Heavily rounded corners (`rounded-2xl`, `rounded-3xl`), soft diffused shadows (`shadow-sm`), glassmorphism (backdrop blur), and breathable spacing.
- **Theme:** Primarily Light mode (clean and bright).

## 2. Color Palette (Tailwind CSS)
- **Primary Brand Color (Corporate Navy):** Use `blue-900` (`#1e3a8a`) for main sidebars and primary headers.
- **Backgrounds:** 
  - Main App Background: `bg-slate-50`.
  - Cards/Containers: `bg-white`.ฉั
- **Text:** 
  - Primary text: `text-slate-900`.
  - Secondary/Muted: `text-slate-500`.
  - On Dark Backgrounds (e.g., Primary Buttons): `text-white`.
- **Accents:** Use `green-700` with `bg-green-100/80` for positive/success indicators (like KPI growths) and `blue-500` for system highlights or secondary buttons.

## 3. Component Styling & HeroUI Props
- **Buttons (HeroUI `<Button>` & Native `<button>`):** 
  - **Primary Action Buttons:** Use `radius="full"` for HeroUI (pill-shaped). Add `text-white` to ensure contrast against colored backgrounds like `bg-blue-800` or `bg-blue-500`.
  - **Secondary/Filter Buttons:** Native buttons use `bg-slate-50 border border-slate-200 hover:bg-slate-100 rounded-xl` or `rounded-2xl` with `shadow-sm`.
- **Cards & Containers:** 
  - MUST use large rounded corners: `rounded-3xl` for main widgets (KPIs, Charts) and `rounded-2xl` for smaller elements.
  - Disable default borders where possible. Use soft shadows: `shadow-sm`.
- **Sidebar Menu Items:**
  - Active State: `bg-white/20 backdrop-blur-md rounded-2xl text-white`.
  - Inactive/Hover State: `hover:bg-white/10 rounded-2xl text-blue-100`.
- **Glassmorphism (Frosted Glass):** 
  - For sticky navbars, modals, or dropdowns, use `bg-white/70 backdrop-blur-xl backdrop-saturate-150`. Include a subtle border like `border-b border-slate-200/50`.

## 4. Animations (Framer Motion)
To achieve the "iOS feel", avoid linear or stiff animations. Use Spring physics.
- **Tap Effect (Buttons, Menu Items, Controls):** Always wrap with `<motion.div whileTap={{ scale: 0.96 }}>` or use `<motion.button whileTap={{ scale: 0.96 }}>` to give a squishy, responsive feel when clicked.
- **Hover & Transitions (Cards):** Use `whileHover={{ y: -2 }}` along with spring transitions like `transition={{ type: "spring", stiffness: 400, damping: 30 }}` for smooth, bouncy movements on data cards and widgets.

## 5. Layout & Spacing
- Use generous padding (e.g., `p-6` or `p-8` for cards) to let the content breathe.
- The sidebar should be a solid corporate navy (`bg-blue-900 text-white`) with clearly rounded menu items.