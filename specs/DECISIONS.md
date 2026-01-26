# Decision Log

**Version:** 1.0
**Date:** 2026-01-26
**Purpose:** Record of what we chose vs alternatives, with rationale

**Format:** Each decision includes: Context, Options Considered, Decision, Rationale, Trade-offs

---

## D001: Tech Stack - Package Manager

**Date:** 2026-01-26
**Status:** ✅ Decided

### Context
Need package manager for BASE project. Affects install speed, lockfile size, LLM context.

### Options Considered

**Option A: npm (default)**
- ✅ Universal, everyone knows it
- ❌ Slow installs (30s-1m)
- ❌ package-lock.json is huge text file (wastes tokens)

**Option B: yarn**
- ✅ Faster than npm
- ❌ Still text lockfile
- ❌ Two package managers confusing for users

**Option C: pnpm**
- ✅ Fastest via hard links
- ❌ Text lockfile
- ❌ Less familiar to users

**Option D: Bun**
- ✅ 20x faster installs (~1-2 seconds)
- ✅ Binary lockfile (`bun.lockb`) = 0 tokens
- ✅ Can also act as bundler (though we use Vite)
- ❌ Newer, less battle-tested

### Decision
**Bun** for package management

### Rationale
1. **Speed matters for UX** - Users see their project start instantly
2. **Binary lockfile saves thousands of tokens** - LLM never reads it
3. **Bun sponsors TanStack** - Good compatibility with our router
4. **Downside is minimal** - Bun as package manager is stable

### Trade-offs
- Accepted: Requires users to install Bun (one-time `curl`)
- Accepted: Newer tool, may have edge case bugs
- Gained: Dramatically better install speed
- Gained: Massive token savings (lockfile invisible)

---

## D002: Tech Stack - Bundler

**Date:** 2026-01-26
**Status:** ✅ Decided

### Context
Need bundler for dev server and production builds. Affects plugin ecosystem, LLM context.

### Options Considered

**Option A: Bun native bundler**
- ✅ Zero config, no `vite.config.ts`
- ✅ Minimal tokens (no config file)
- ❌ No TanStack Router Vite plugin
- ❌ Manual route configuration (error-prone for LLM)

**Option B: Vite**
- ✅ TanStack Router Vite plugin (auto file-based routing)
- ✅ Rich plugin ecosystem
- ❌ Requires `vite.config.ts` (~50 tokens)

**Option C: Webpack**
- ✅ Mature, powerful
- ❌ Complex config
- ❌ Slower than Vite
- ❌ Too much overhead for our needs

### Decision
**Vite** as bundler

### Rationale
1. **TanStack Router plugin is critical** - File-based routing means "create file = route exists"
2. **Plugin ecosystem enables patterns** - Auto-generation saves Implementer Ralph work
3. **Config cost is acceptable** - ~50 tokens for massive routing simplification
4. **Speed is still excellent** - Vite is fast enough for our needs

### Trade-offs
- Accepted: `vite.config.ts` file adds context
- Accepted: Not using Bun's native bundler
- Gained: File-based routing (can't mess up)
- Gained: Type-safe routes (compiler catches errors)

---

## D003: Tech Stack - Router

**Date:** 2026-01-26
**Status:** ✅ Decided

### Context
Landing pages are 1-3 pages typically. Do we even need a router? If yes, which one?

### Options Considered

**Option A: No router (single page)**
- ✅ Simplest possible
- ✅ Zero dependencies
- ❌ Can't add About/Services pages later without major refactor
- ❌ No clear pattern for multi-page sites

**Option B: Hash routing**
- ✅ Very simple
- ✅ No server config needed
- ❌ Ugly URLs (`/#/about`)
- ❌ No clear file structure

**Option C: React Router v6/v7**
- ✅ Mature, well-known
- ✅ Good docs
- ❌ Manual route configuration (easy to mess up)
- ❌ Moving toward full-stack (Remix) - too complex

**Option D: Wouter**
- ✅ Tiny (1KB)
- ✅ Simple API
- ❌ No structure - routes defined inline
- ❌ Confusing for LLM as site grows

**Option E: TanStack Router**
- ✅ File-based routing (create file = route exists)
- ✅ Type-safe (TypeScript catches bad links)
- ✅ Vite plugin auto-generates route tree
- ❌ Requires Vite plugin
- ❌ More setup than Wouter

### Decision
**TanStack Router** with file-based routing

### Rationale (Critical Insight)
**It's not about features for landing pages. It's about PATTERN CLARITY.**

**Without file-based routing:**
1. Implementer Ralph creates `services.tsx`
2. Ralph must manually add to route config
3. Ralph must update navigation
4. **Risk:** Forgets step 2, routing breaks

**With TanStack Router:**
1. Implementer Ralph creates `routes/services.tsx`
2. Auto-detected, typed, navigation knows about it
3. **Can't mess it up**

**SMB user:** "Add an About page"
**Implementer Ralph:** Creates one file. Done.

### Trade-offs
- Accepted: Vite dependency (already using Vite)
- Accepted: More complex than hash routing
- Gained: Impossible to forget route configuration
- Gained: Type safety (compiler catches typos in links)
- Gained: Clear pattern (one file = one route)

**Philosophy alignment:** Add complexity if hard to retrofit. Routing structure affects whole app.

---

## D004: State Management

**Date:** 2026-01-26
**Status:** ✅ Decided (Deferred)

### Context
Landing pages mostly static. Do we need global state management?

### Options Considered

**Option A: Include Zustand from start**
- ✅ Clear pattern ready when needed
- ✅ Simple hooks API
- ❌ May never be needed
- ❌ Adds dependency upfront

**Option B: Include Context API setup**
- ✅ Built into React
- ✅ No extra dependency
- ❌ Requires Provider setup
- ❌ More boilerplate than Zustand

**Option C: Defer until needed**
- ✅ Don't pay for what we don't use
- ✅ Easy to add later (`bun install zustand`)
- ❌ No pattern established

### Decision
**Defer until needed** (Option C)

### Rationale
**Fails the "hard to retrofit" test:**
- Adding Zustand later:
  ```bash
  bun install zustand
  ```
  ```tsx
  // stores/cart.ts
  import create from 'zustand'
  export const useCartStore = create(...)
  ```
- LLM knows this pattern
- One file per store
- Doesn't affect file structure

**Contrast with routing:**
- Routing structure affects file organization
- State library doesn't

**First use case will determine need:**
- Shopping cart? Add Zustand
- Form state? Maybe just useState
- UI state (modals)? Maybe just useState

### Trade-offs
- Accepted: No pattern established upfront
- Accepted: May add later
- Gained: Leaner BASE
- Gained: Only add when proven needed

**Note:** If we find ourselves needing state in first 2-3 templates, reconsider and add to BASE.

---

## D005: i18n Structure

**Date:** 2026-01-26
**Status:** ✅ Decided (Add Now)

### Context
Most first clients are English-only. Do we need i18n structure from day 1?

### Options Considered

**Option A: Hardcoded strings, add i18n later**
- ✅ Simple to start
- ❌ Adding i18n later = edit 50+ components to extract strings
- ❌ "Later" never happens

**Option B: i18n structure from day 1**
- ✅ Adding language = new JSON file only
- ✅ Clear content location
- ❌ Slight overhead for English-only sites

**Option C: Conditional (only if user wants i18n)**
- ✅ Flexibility
- ❌ Two different BASE structures confusing

### Decision
**i18n structure from day 1** (Option B)

```
/lang
├── en.json     (always)
├── fr.json     (empty until needed)
└── es.json     (empty until needed)
```

### Rationale
**Passes the "hard to retrofit" test:**

**Without structure:**
```tsx
// 50+ components like this:
<h1>Welcome to Acme</h1>
<p>We are the best</p>
```
Adding French later = find all hardcoded strings, extract to JSON, refactor components.

**With structure:**
```tsx
// All components:
import { useContent } from '@/lang'
const t = useContent('en')
<h1>{t.hero.headline}</h1>
```
Adding French later = fill `fr.json`, done.

**Additional benefit:** All content in one place
- Easy to find and update
- Clear for Implementer Ralph
- Content separate from structure

### Trade-offs
- Accepted: Slight overhead for English-only sites
- Accepted: Extra indirection (`t.hero.headline` vs direct string)
- Gained: Trivial to add languages
- Gained: Content centralized
- Gained: Clear pattern for Implementer Ralph

**Philosophy alignment:** Structure enables trivial extensions (the i18n analogy from PHILOSOPHY.md).

---

## D006: Component Library

**Date:** 2026-01-26
**Status:** ✅ Decided

### Context
Need base components (buttons, cards, inputs). Build from scratch or use library?

### Options Considered

**Option A: Build from scratch**
- ✅ Full control
- ✅ Minimal dependencies
- ❌ Time-consuming
- ❌ Accessibility is hard
- ❌ Reinventing wheel

**Option B: Material UI (MUI)**
- ✅ Comprehensive
- ✅ Well-documented
- ❌ Opinionated styles
- ❌ Black box (compiled, LLM can't read internals)
- ❌ Hard to customize deeply

**Option C: Headless UI**
- ✅ Unstyled, full control
- ✅ Accessible by default
- ❌ Still a black box dependency
- ❌ LLM can't modify internal logic

**Option D: Shadcn UI**
- ✅ Copy-paste (code lives in your project)
- ✅ LLM can read and modify
- ✅ Built on Radix UI (accessible)
- ✅ Tailwind-first (matches our styling)
- ❌ Requires Tailwind

### Decision
**Shadcn UI** (Option D)

### Rationale
**The "copy-paste" architecture is key:**

**Black-box library:**
```tsx
import { Button } from '@mui/material'
// LLM can't see or modify internal logic
```

**Shadcn:**
```tsx
// components/ui/button.tsx lives in YOUR project
// LLM can read it, modify it, understand it
```

**Benefits for Implementer Ralph:**
1. Can read component code if confused
2. Can customize deeply if needed
3. Not locked into library decisions

**Accessibility:**
- Built on Radix UI (ARIA compliant)
- We don't have to solve a11y from scratch

**Styling:**
- Tailwind-first (matches our stack)
- Easy to theme via design tokens

### Trade-offs
- Accepted: Requires Tailwind (already using it)
- Accepted: More files in project (vs npm package)
- Gained: Full code ownership
- Gained: LLM can modify internals
- Gained: Not locked into library

---

## D007: Styling Approach

**Date:** 2026-01-26
**Status:** ✅ Decided

### Context
How should we handle CSS? Separate files, CSS-in-JS, utility-first?

### Options Considered

**Option A: Separate CSS files**
- ✅ Traditional
- ✅ Clear separation
- ❌ Doubling file count (component.tsx + component.css)
- ❌ LLM must read both files
- ❌ Harder to co-locate

**Option B: CSS-in-JS (styled-components)**
- ✅ Co-located
- ✅ Dynamic styles
- ❌ Runtime overhead
- ❌ More verbose
- ❌ LLM has to generate CSS syntax

**Option C: CSS Modules**
- ✅ Scoped styles
- ❌ Still separate files
- ❌ Harder to theme

**Option D: Tailwind CSS**
- ✅ Utility-first (inline)
- ✅ No separate CSS files
- ✅ Design tokens via CSS variables
- ✅ LLM-familiar
- ❌ Can be verbose in JSX

### Decision
**Tailwind CSS** with design tokens

### Rationale
1. **File count matters** - One file (component.tsx) vs two (component.tsx + component.css)
2. **LLM familiarity** - LLM knows Tailwind well
3. **Design tokens** - CSS variables in `tokens.css` make theming trivial
4. **Co-location** - Styles and structure in same place

**Example:**
```tsx
// tokens.css
@theme {
  --color-primary: #1a1a2e;
  --color-accent: #c9a962;
}

// Component
<button className="bg-primary text-white hover:bg-accent">
  Click me
</button>
```

Change colors once in `tokens.css`, everything updates.

### Trade-offs
- Accepted: Class names can be verbose
- Accepted: Another dependency
- Gained: Halve file count
- Gained: Theming is trivial
- Gained: LLM doesn't generate CSS syntax

---

## D008: Development Isolation

**Date:** 2026-01-26
**Status:** ✅ Decided

### Context
How does Implementer Ralph work on one section without breaking others?

### Options Considered

**Option A: No isolation (work on main page)**
- ✅ Simplest
- ❌ Easy to break unrelated sections
- ❌ Hard to give focused feedback
- ❌ Too much context

**Option B: Feature flags in main page**
```tsx
const DEV_MODE = {
  showHero: true,
  showFeatures: false
}
```
- ✅ One route
- ❌ Clutters main page
- ❌ Easy to forget to toggle
- ❌ Doesn't scale

**Option C: Storybook**
- ✅ Professional component playground
- ✅ Excellent isolation
- ❌ Heavy dependency
- ❌ Complex setup
- ❌ Overkill for our needs

**Option D: Development routes**
```
routes/dev/hero.tsx
routes/dev/features.tsx
routes/dev/button.tsx
```
- ✅ Clean URLs (`/dev/hero`)
- ✅ TanStack Router makes it trivial
- ✅ No extra dependencies
- ✅ Easy to add more

### Decision
**Development routes** (Option D)

### Rationale
**TanStack Router makes this free:**
1. Create `routes/dev/hero.tsx`
2. Auto-detected as route
3. Navigate to `/dev/hero`
4. See only hero section

**Benefits:**
- Clear context boundary
- Focused feedback from user
- Implementer Ralph has minimal context
- Atomic work = atomic commits

**When to use:**
- Default: Build inline (good defaults)
- Isolate when user says "I don't like X" or "X has a bug"
- Iterate on specific interactions/animations

### Trade-offs
- Accepted: Extra routes to maintain
- Gained: Clear isolation
- Gained: Better feedback loop
- Gained: Cleaner commits

**Philosophy alignment:** Isolation as core principle (from PHILOSOPHY.md).

---

## D009: Template Library Structure

**Date:** 2026-01-26
**Status:** ✅ Decided

### Context
Where do templates live? How does Implementer Ralph use them?

### Options Considered

**Option A: Templates in separate npm package**
```
@acme/landing-templates
```
- ✅ Versioned
- ✅ Shareable across projects
- ❌ Complex publishing workflow
- ❌ Hard to customize for one client
- ❌ Overkill for now

**Option B: Templates in BASE project**
```
base/templates/sections/HeroSplit.tsx
```
- ✅ Simple
- ✅ Easy to customize
- ✅ Shadcn-style CLI pattern
- ❌ Not versioned separately

**Option C: No templates, generate each time**
- ✅ Flexibility
- ❌ Defeats purpose (token efficiency)
- ❌ Quality inconsistent

### Decision
**Templates in BASE project** (Option B) with Shadcn-style CLI

### Rationale
**Shadcn pattern:**
```bash
# User runs:
./scripts/add-section.sh hero-split

# Script does:
cp templates/sections/HeroSplit.tsx src/components/sections/
```

**Benefits:**
1. Simple file copy
2. Code now owned by project (can customize)
3. Easy for Implementer Ralph to understand
4. No package management overhead

**Future:** If library grows large, can always extract to package later.

### Trade-offs
- Accepted: Not separately versioned
- Accepted: Updates require manual copy
- Gained: Simplicity
- Gained: Easy customization

---

## D010: Content Structure

**Date:** 2026-01-26
**Status:** ✅ Decided

### Context
Where does site content (text, images) live? How is it structured?

### Options Considered

**Option A: Hardcoded in components**
```tsx
<h1>Welcome to Acme</h1>
```
- ✅ Simple
- ❌ Mixed concerns (structure + content)
- ❌ Hard to update content
- ❌ i18n nightmare

**Option B: Props passed from parent**
```tsx
<Hero headline="Welcome" />
```
- ✅ Separation
- ❌ Prop drilling
- ❌ Content scattered

**Option C: One content file per language**
```
/lang
├── en.json    // All content here
├── fr.json
└── es.json
```
- ✅ Content centralized
- ✅ i18n-ready
- ✅ Easy to find and update
- ❌ Large JSON file

**Option D: Content files per section**
```
/lang/en
├── hero.json
├── features.json
└── ...
```
- ✅ Organized
- ❌ More files
- ❌ Harder to traverse

### Decision
**One file per language** (Option C)

```json
// lang/en.json
{
  "hero": {
    "headline": "Welcome to Acme Gaming",
    "subheadline": "Where legends are born",
    "cta": "Join Now"
  },
  "features": {
    "title": "Our Services",
    "items": [...]
  }
}
```

### Rationale
1. **All content in one place** - Easy to find
2. **Clear for Implementer Ralph** - One file to update
3. **i18n-ready** - Add `fr.json`, done
4. **Type-safe** - TypeScript knows structure

**JSON file size:**
- Landing page ~500-1000 lines of content
- Acceptable size for one file

### Trade-offs
- Accepted: Large JSON file
- Gained: Content centralized
- Gained: Easy to traverse quickly
- Gained: Clear pattern

**Philosophy alignment:** i18n structure now (hard to retrofit later).

---

## Summary Table

| Decision | Choice | Key Rationale |
|----------|--------|---------------|
| **D001: Package Manager** | Bun | Speed + binary lockfile (token savings) |
| **D002: Bundler** | Vite | TanStack Router plugin (file-based routing) |
| **D003: Router** | TanStack Router | Pattern clarity (create file = route exists) |
| **D004: State** | Defer | Easy to add later, not structural |
| **D005: i18n** | Add now | Hard to retrofit, enables trivial extensions |
| **D006: Components** | Shadcn UI | Copy-paste (LLM can read/modify code) |
| **D007: Styling** | Tailwind | No separate CSS files, design tokens |
| **D008: Isolation** | Dev routes | Clean context, focused feedback |
| **D009: Templates** | In BASE | Simple, Shadcn-style CLI pattern |
| **D010: Content** | One JSON per lang | Centralized, i18n-ready, easy to traverse |

---

## Decision Principles (Extracted)

From these decisions, we can extract principles:

1. **Add complexity if hard to retrofit** (i18n, routing)
2. **Defer if easy to add later** (state management)
3. **Prefer patterns over features** (TanStack Router for clarity, not complexity)
4. **Optimize for Implementer Ralph's clarity** (file-based routing, centralized content)
5. **LLM should own the code** (Shadcn vs MUI)
6. **Structure enables extensions** (i18n structure, design tokens)
7. **Minimize file count** (Tailwind vs separate CSS)
8. **Isolation is architecture** (dev routes, not optimization)

---

**Last updated:** 2026-01-26
**Next review:** After first template (validate decisions held up)
