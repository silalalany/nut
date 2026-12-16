# Framer Motion Guidelines for Next.js App Router

When writing code that includes `framer-motion` in this Next.js project, you MUST strictly follow these rules based on the official motion.dev documentation:

## 1. The "use client" Directive is Mandatory
Framer Motion relies on React hooks (e.g., `useState`, `useRef`) and browser APIs. Any file that imports `motion` or Framer Motion hooks (like `useScroll`, `useAnimate`) MUST have the `"use client";` directive at the very top of the file.

## 2. Component Isolation (Client vs Server)
To preserve the performance benefits of Next.js Server Components, DO NOT add `"use client";` to entire page files (`page.tsx` or `layout.tsx`) just to animate one element. 
Instead, extract the animated element into a separate Client Component (e.g., `MotionWrapper.tsx`) and import it into your Server Component.

## 3. Styling alongside Tailwind CSS and HeroUI
- Use Tailwind CSS (`className`) for all static styling, layouts, sizing, and colors.
- Use Framer Motion (`initial`, `animate`, `whileHover`, `whileTap`, `transition`) ONLY for movements, scales, and opacity changes.
- HeroUI components (like `<Card>` or `<Button>`) can be safely wrapped directly inside a `<motion.div>`.

## 4. Import Syntax
Always use the standard import structure:
`import { motion } from "framer-motion";`

## Example Implementation:
```tsx
"use client";

import { motion } from "framer-motion";
import { Button } from "@heroui/react";

export const AnimatedButtonWrapper = () => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4, ease: "easeOut" }}
      whileHover={{ scale: 1.05 }}
      whileTap={{ scale: 0.95 }}
    >
      <Button color="primary" variant="shadow">
        Interactive Button
      </Button>
    </motion.div>
  );
};