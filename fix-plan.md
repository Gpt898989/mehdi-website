# Fix Plan

## Critical Bugs Causing Empty Pages

### Bug 1: About.tsx — useGSAP wrong syntax
- Line 43: `useGSAP(() => {...}, [{ scope: heroRef }])` — second arg is an ARRAY containing object
- Correct: `useGSAP(() => {...}, { scope: heroRef })` — should be plain object
- This causes a runtime TypeError → About page crashes → empty white page

### Bug 2: Layout.tsx — Lenis cleanup removes wrong function
- Added: `gsap.ticker.add((time) => { lenis.raf(time * 1000); })`  // anonymous arrow
- Removed: `gsap.ticker.remove(lenis.raf)`  // tries to remove lenis.raf, not the arrow
- This never cleans up → memory leak + ticker corruption on navigation

## Phone Number Visibility Improvements
- Add sticky call bar at bottom on mobile
- Make phone number more prominent in Navbar on desktop
- Ensure all CTA buttons have visible phone numbers
- Add click-to-call on all phone displays

## Pages to Fix
- About.tsx — replace useGSAP with useEffect + gsap.context
- Layout.tsx — fix Lenis cleanup
- Services.tsx, Contact.tsx — ensure proper ScrollTrigger cleanup on unmount
- Navbar.tsx — add visible phone number
