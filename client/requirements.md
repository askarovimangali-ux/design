## Packages
framer-motion | For premium, smooth reveal animations and page transitions
lucide-react | Already installed, but explicitly noting for high-quality iconography
clsx | Utility for constructing className strings conditionally
tailwind-merge | Utility to merge tailwind classes without style conflicts

## Notes
Tailwind Config - extend fontFamily:
fontFamily: {
  sans: ["var(--font-sans)"],
  display: ["var(--font-display)"],
}

The layout is designed to be strictly mobile-first. On desktop, it renders as a floating, elevated app interface in the center of the screen to mimic a mobile app or sleek vertical infographic.
