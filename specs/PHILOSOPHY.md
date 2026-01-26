# Landing Page Builder - Philosophy & Guiding Principles

**Version:** 1.0
**Date:** 2026-01-26
**Purpose:** The permanent record of our architectural thinking and decision-making framework. Read this first.

---

## The Core Mental Model

### We're Building Two Systems

**1. Template Builder (us, now)**
- Building the BASE infrastructure
- Can handle complexity
- Has Poyraz for guidance
- Time to think and design properly
- Uses Ralph loop to build templates iteratively

**2. Implementer Ralph (future, with SMB users)**
- Uses what we built
- SMB user says: "I need a services page" or "change the colors" or "add a contact form"
- SMB user is non-technical and will ask incorrectly
- Needs CLEAR patterns to follow
- Can't stand alone figuring things out
- Must work quickly and correctly

**Key Insight:** We sacrifice setup complexity NOW to make life trivial for Implementer Ralph LATER.

---

## The Multi-Agent Architecture

```
SMB USER
   ↓
ARCHITECT AGENT (translator/planner)
   ↓ (spawns/kills)
IMPLEMENTER RALPH #1 → git commit → dies
   ↓
IMPLEMENTER RALPH #2 → git commit → dies
   ↓
IMPLEMENTER RALPH #3 → git commit → dies
   ↓
(repeats until TODO complete)
```

### Architect Agent
- **Sees:** User requests + specs/ folder
- **Never sees:** Code
- **Does:**
  - Translates non-technical requests to technical tasks
  - Pushes back on bad questions
  - Selects specs from library (or triggers Spec Builder Ralph if missing)
  - Removes conflicting specs from folder
  - Gathers content/images from user (or generates via Flux API)
  - Writes customer-specific details to specs
  - Creates TODO with multiple atomic tasks
  - Spawns/kills Implementer Ralphs
  - Tracks completion via git log
  - Can git revert if stuck
  - Checks with user at milestones

### Implementer Ralph (Atomic, Disposable)
- **Lifespan:** ONE task only
- **Sees:** TODO.md (e.g., "6 completed, 3 pending")
- **Process:**
  1. Pick ONE highest priority task
  2. Read specs/README.md
  3. `ls specs/` to discover relevant specs
  4. Read specific specs needed
  5. Implement
  6. Validate (typecheck, build, visual)
  7. If pass → git commit + update TODO
  8. If fail → note failure in TODO
  9. DIE (context destroyed)
- **Forbidden:** Touch specs/ folder
- **Boundary:** Implements what's written OR reports why it's impossible
- **No memory:** Each Ralph is fresh, no context carry-over

### Spec Builder Ralph (Triggered by Architect)
- **When:** Architect can't find matching spec in library
- **Example:** User wants "cyberpunk aesthetic" but no spec exists
- **Process:**
  1. Reads similar specs (brutalist, neon-effects, retro-futurism)
  2. Creates generic spec (NO customer-specific details)
  3. Saves to spec-shop/ (staging area)
  4. Notes to Template Builder: "New spec generated, needs review"
  5. Architect can use immediately if needed
  6. Poyraz reviews later, approves to specs/
- **Critical:** No customer pollution in generated specs

### Template Builder Ralph (us + Poyraz)
- **Job:** Build the BASE infrastructure
- **Process:**
  1. Review spec-shop/ for new specs
  2. Approve/edit specs to specs/
  3. Build BASE templates
  4. Test with mock scenarios
  5. Refine based on Implementer Ralph friction
  6. Maintain spec library

---

## The Golden Rule: Complexity Addition Philosophy

### Add Complexity NOW If:
✅ Hard to retrofit later
✅ Structural (affects many files)
✅ Requires coordination across components

**Examples:**
- **i18n structure** - Adding later requires restructuring 50+ files
- **Routing architecture** - TanStack Router setup enables file-based routing forever
- **Design token system** - CSS variables make theming trivial
- **Content schema** - Clear structure makes content updates obvious

### Defer Complexity Until Needed If:
❌ Easy to add on-demand
❌ Self-contained (one package, one wrapper)
❌ LLM can install and configure correctly

**Examples:**
- **Zustand** - LLM can `bun install zustand` and wrap providers when state needed
- **TanStack Query** - Add when first API call needed
- **Complex forms** - Build when requested by user
- **Analytics** - Add when user asks for tracking

**Decision Test:** "If we need this in 6 months, how hard is it to add?"
- If answer is "surgical edits to 100 files" → add now
- If answer is "`bun install X` and wrap in one place" → defer

---

## Isolation as Core Principle

### The Problem Without Isolation
- Implementer Ralph modifies hero section
- Accidentally breaks footer
- User can't give clear feedback: "hero is good but footer is broken"
- Ralph has too much context, makes mistakes

### The Solution: Development Routes

```
routes/
├── index.tsx              # Production: full assembled page
├── about.tsx
├── services.tsx
└── dev/                   # Isolation/preview
    ├── hero.tsx          # Work on hero only
    ├── features.tsx      # Work on features only
    ├── button.tsx        # Work on button only
    └── card.tsx          # Work on card only
```

**Workflow:**
1. Architect: "Build hero section"
2. Implementer Ralph: Works at `/dev/hero` route
3. User previews: `http://localhost:5173/dev/hero`
4. Sees ONLY hero section, no distractions
5. When approved: Integrate to main pages
6. Commit is atomic: one section, one task

**Benefit:** Clear context boundaries, focused iteration, clean feedback loop.

### When to Isolate

**Default:** Build sections inline (assume good defaults)
- Example: "Add modern reveal animation" → implemented as default, no isolation needed

**Isolate when:**
- User says: "I don't like the buttons" → isolate buttons at `/dev/button`
- User says: "The hero has a bug" → isolate hero at `/dev/hero`
- Iterating on animations/hover states → isolate component

**Principle:** Don't isolate preemptively. Isolate when something needs focused attention.

---

## Spec Library Philosophy

### Specs Are Pre-Baked, Not Generated

**Architect's job:** SELECT and COMBINE specs, not generate them.

```
specs/
├── README.md                    # Entry point (Implementer Ralph starts here)
├── design-systems/
│   ├── brutalist-design.md
│   ├── glassmorphism.md
│   ├── minimalism.md
│   └── neon-effects.md
├── sections/
│   ├── hero-centered.md
│   ├── hero-split.md
│   ├── features-grid.md
│   ├── services-layout.md
│   └── contact-form.md
└── components/
    ├── button.md
    ├── card.md
    └── form.md
```

**Example Flow:**
1. User: "I want glassmorphism services page"
2. Architect finds:
   - specs/design-systems/glassmorphism.md
   - specs/sections/services-layout.md
3. Architect combines these in TODO tasks
4. Implementer Ralph reads both, implements

### Spec Detail Level: Principle + Exact When Specified

**Default:** Principle-based (Option B from earlier discussion)

```markdown
# Hero Centered Section

## Purpose
Full-height hero with centered content and background treatment.

## Layout
- Vertically and horizontally centered content
- Full viewport height on desktop

## Content Elements
- Headline (large, bold)
- Subheadline (supporting text)
- CTA button (primary action)
```

**When customer has strong opinion:** Architect adds exact details

```markdown
## Customer Specifications (Acme Gaming)

### Content
- Headline: "Welcome to Acme Gaming" (exact text)
- CTA: "Join Now" → links to /signup

### Colors
- Background base: #FF006E (exact)
- Secondary: #8338EC (exact)

### Background Effect
- Neon clouds (see specs/design-systems/neon-effects.md)
- Fuzzy blur: 40px
```

**Principle:** Fuzzy when flexible, exact when customer cares.

### Specs Must Be Customer-Agnostic (Base Version)

**Base spec in library:** Generic, reusable
**Architect-edited spec:** Customer-specific details added

**Why?** Prevents pollution. Base specs stay clean, grow the library, help future clients.

---

## The Ralph Loop Dynamics

### How Ralphs Don't Talk (By Design)

**Each Ralph sees:**
- Current state of git repo
- TODO.md with X completed, Y pending
- specs/ folder
- Code

**Each Ralph DOESN'T see:**
- Other Ralph's thoughts/attempts
- Previous failures (unless noted in TODO)
- Conversation history

**Example:**
- Ralph #5 completes "Add neon background" (commit: abc123)
- Ralph #5 dies
- Ralph #6 spawns fresh
- Ralph #6 sees: TODO shows 5 completed, 3 pending
- Ralph #6 picks next task
- Ralph #6 has NO memory of Ralph #5's decisions

**Why this works:**
- Fresh context = peak intelligence
- No context rot
- Git history is source of truth
- TODO tracks state
- Specs describe intent

### What Prevents Chaos?

**1. Clear specs** - Implementer Ralph reads WHAT to build, no ambiguity
**2. TODO structure** - One task at a time, clear priority
**3. Validation gates** - Typecheck, build, visual check before commit
**4. Architect oversight** - Watches git log, reverts if needed
**5. Atomic commits** - Each commit is one complete task

---

## Technical Stack Decisions

### Final Stack

| Component | Choice | Why |
|-----------|--------|-----|
| **Package Manager** | Bun | 20x faster installs, binary lockfile (invisible to LLM, saves tokens) |
| **Bundler** | Vite | Plugin ecosystem for TanStack Router auto-generation |
| **Framework** | React + TypeScript | Industry standard, LLM-familiar, type safety catches mistakes |
| **Routing** | TanStack Router | File-based routing (add page = create file), type-safe links |
| **Styling** | Tailwind CSS | Utility-first, inline styles, design tokens via CSS variables |
| **Components** | Shadcn UI | Copy-paste (LLM can read/modify code), not black-box library |
| **State** | (Deferred) | Add Zustand when first global state need arises |
| **Data Fetching** | (Deferred) | Add TanStack Query when first API call needed |

### Why TanStack Router (Even for Simple Sites)

**Objection:** "Landing pages are 1-3 pages, don't need complex routing"

**Counter:** It's not about complexity, it's about PATTERN CLARITY.

**Without file-based routing:**
```tsx
// Implementer Ralph must:
// 1. Create services.tsx
// 2. Import in routes config manually
// 3. Add route path manually
// 4. Update nav links manually
// Risk: Forgot step 2, broken routing
```

**With TanStack Router:**
```tsx
// Implementer Ralph:
// 1. Create routes/services.tsx
// Auto-detected, type-safe, navigation knows about it
```

**SMB user says:** "Add an About page"
**Implementer Ralph:** Creates one file. Done. Can't mess it up.

**The pattern is the value.** Not the features.

### Why Defer Zustand

**Objection:** "Won't Implementer Ralph need state management?"

**Counter:** Maybe, maybe not. Easy to add later.

**When needed:**
```bash
bun install zustand
```

```tsx
// stores/cart.ts
import create from 'zustand'

export const useCartStore = create((set) => ({
  items: [],
  addItem: (item) => set((state) => ({
    items: [...state.items, item]
  }))
}))
```

**LLM knows this pattern.** No need to bake in before we know if it's needed.

**Contrast with routing:** Routing structure affects file organization. State library doesn't.

### Why i18n Structure NOW

**Even if first client is English-only:**

```
/lang
├── en.json
├── fr.json  (empty for now)
└── es.json  (empty for now)
```

```tsx
// Content loader
import en from '@/lang/en.json'
import fr from '@/lang/fr.json'

const languages = { en, fr, es }

export function useContent(lang = 'en') {
  return languages[lang]
}
```

**Adding French later:** Just fill `fr.json`, no code changes.

**Without this structure:** Adding French = edit 50 components to extract hardcoded strings.

**Decision:** Structure now, populate later.

---

## File Structure Architecture

```
/builder
├── PHILOSOPHY.md              # This file (read first)
├── ARCHITECTURE.md            # Multi-agent system details
├── DECISIONS.md               # Decision log (what we chose vs alternatives)
├── REQUIREMENTS.md            # What we're building and why
│
├── specs/                     # Approved spec library (Implementer Ralph reads)
│   ├── README.md              # Entry point
│   ├── design-systems/
│   ├── sections/
│   └── components/
│
├── spec-shop/                 # Generated specs awaiting Poyraz review
│
├── TODO.md                    # Current project tasks + notes
├── prompt.md                  # Next Ralph's instructions
│
└── base/                      # The BASE project (what Implementer Ralph copies)
    ├── src/
    │   ├── routes/
    │   │   ├── index.tsx      # Production pages
    │   │   └── dev/           # Isolation preview routes
    │   ├── components/
    │   │   ├── ui/            # Base components (Shadcn)
    │   │   └── sections/      # Built templates
    │   ├── styles/
    │   │   └── tokens.css     # Design tokens (CSS variables)
    │   └── lang/              # i18n content
    │       ├── en.json
    │       ├── fr.json
    │       └── es.json
    │
    ├── templates/             # Template library (Shadcn-style CLI)
    │   ├── sections/
    │   └── components/
    │
    └── scripts/
        └── add-section.sh     # Copy template to project
```

---

## Key Insights & Realizations

### 1. The i18n Analogy (Most Important)

**Simple approach:**
- if-else for 2 languages
- Adding 3rd language = 100 surgical edits across codebase

**Structured approach:**
- JSON translations from day 1
- Adding 3rd language = new file + dropdown entry

**Applies to everything:**
- Routing: File-based structure = adding page is one file
- Design tokens: CSS variables = changing theme is editing one file
- Content: JSON structure = translations are easy

**Principle:** Structure enables trivial extensions. Lack of structure creates friction.

### 2. Two Types of Complexity

**Bad complexity:** Stuff Implementer Ralph has to understand/navigate
**Good complexity:** Stuff we bake in that makes Ralph's job simple

**Example:**
- TanStack Router setup config = good complexity (we do once)
- Manual route configuration = bad complexity (Ralph does every time)

### 3. Isolation Isn't Premature

**Old thinking:** "Don't add isolation until needed"
**New thinking:** Isolation is core architecture, not optimization

Why?
- Implementer Ralph gets cleaner context
- User gives better feedback
- Visual verification is easier
- Commits are atomic

Cost?
- `/dev` folder with preview routes

Worth it? Absolutely.

### 4. Specs Replace Documentation

**Traditional docs:** "Here's how to add a page..."
**Spec approach:** "Here's the EXACT page you're adding..."

Implementer Ralph doesn't need to know HOW to add a page (router handles it).
Implementer Ralph needs to know WHAT goes in the page (spec describes it).

### 5. Fresh Context Is The Superpower

**Without Ralph loop:**
- Context grows to 100k tokens
- Quality degrades
- Agent forgets instructions
- Makes mistakes it wouldn't make fresh

**With Ralph loop:**
- Each iteration: fresh 0 tokens
- Peak intelligence every time
- No context rot
- Consistent quality

**Trade-off:** Need clear state management (TODO, specs, git)
**Worth it:** Absolutely

---

## What We're Building (Phased)

### Phase 1: Foundation (Template Builder Ralph - Now)
1. ✅ Document philosophy (this file)
2. ✅ Document architecture
3. ✅ Document decisions
4. Set up BASE project:
   - Vite + Bun + TanStack Router
   - `/dev` route structure
   - Design token system (CSS variables)
   - i18n structure (`lang/` folder)
   - Template library structure (Shadcn-style)
   - TODO.md format
   - specs/README.md

### Phase 2: First Templates (Iterative)
- Write initial specs
- Build templates using Implementer Ralph workflow (dogfood our system)
- Identify friction points
- Refine

### Phase 3: Spec Library Growth (Continuous)
- Common design systems
- Core sections
- Essential components
- Based on real needs, not speculation

### Phase 4: Architect Agent (Future, Separate)
- Not our concern now
- Template Builder builds BASE
- Architect uses BASE later

---

## Guiding Lights (Decision Framework)

When making any decision, ask:

**1. Does this make Implementer Ralph's job easier or harder?**
- Easier → probably good
- Harder → probably bad

**2. Is this hard to add later?**
- Yes → add now
- No → defer

**3. Does this create a clear pattern?**
- Yes → good
- No → reconsider

**4. Would an LLM understand this intuitively?**
- Yes → good
- No → simplify or document

**5. Does this sacrifice structure for simplicity?**
- If yes → probably wrong trade-off
- Structure enables extensions

**6. Can we test this assumption?**
- Build it, use it, learn
- Dogfood our own system
- Refine based on friction

---

## What Success Looks Like

### For Template Builder (us)
- BASE project exists and is well-structured
- Spec library covers common patterns
- Documentation is clear and comprehensive
- We've dogfooded the system and refined it

### For Implementer Ralph (future)
- Gets customer request
- Reads specs
- Implements in isolated route
- Validates
- Commits
- Done
- No confusion, no guessing, no friction

### For SMB User (future)
- Describes what they want (even poorly)
- Architect translates to specs
- Implementer Ralph builds it
- User sees preview, gives feedback
- Iterations are fast and correct
- Final site matches their vision

---

## Anti-Patterns to Avoid

❌ **Over-engineering NOW** - Adding features we might need someday
✅ **Proper engineering NOW** - Adding structure that's hard to retrofit

❌ **Premature optimization** - Obsessing over bundle size before it matters
✅ **Proper optimization** - Binary lockfile to save tokens

❌ **Flexibility at all costs** - Supporting every possible use case
✅ **Opinionated structure** - Clear patterns, exceptions when needed

❌ **Documentation as afterthought** - "We'll document later"
✅ **Documentation as architecture** - This file exists first

❌ **Assuming LLM will figure it out** - Vague patterns, unclear structure
✅ **Making it obvious** - File-based routing, clear homes for everything

---

## This Document's Role

**This is the permanent record.**

When Template Builder Ralph (or future us) has questions:
1. Read this first
2. Understand the philosophy
3. Make decisions aligned with these principles
4. Update this document if we learn something new

**This document is living.** Update it when we gain new insights.

**This document is the guiding light.** Everything else derives from here.

---

**Last updated:** 2026-01-26
**Next review:** After building first template (validate assumptions)
