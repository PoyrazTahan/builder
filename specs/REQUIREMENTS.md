# Requirements Document

**Version:** 1.0
**Date:** 2026-01-26
**Purpose:** What we're building and why

**Read PHILOSOPHY.md first** - this document assumes you understand the context.

---

## Executive Summary

We are building a **BASE project structure** that enables Implementer Ralph (future AI agent) to build landing pages for SMB clients quickly and correctly.

**Not building:** The landing pages themselves (that's Implementer Ralph's job)
**Building:** The infrastructure that makes Implementer Ralph's job trivial

---

## User Personas

### Primary: Poyraz (Template Builder)
**Who:** You, the architect building the BASE
**Needs:**
- Clear structure to build templates iteratively
- Documentation of decisions and architecture
- Ability to test and refine the system
- Spec library management
**Success:** BASE is complete, well-documented, ready for Implementer Ralph

### Secondary: Implementer Ralph (Future AI Agent)
**Who:** AI agent that works with SMB clients
**Needs:**
- Clear patterns to follow (file-based routing, design tokens, etc.)
- Minimal context to work effectively
- Isolated development environment
- Validation gates to catch mistakes
**Success:** Can build landing pages without Poyraz's help

### Tertiary: SMB User (End Client)
**Who:** Small business owner wanting a landing page
**Needs:**
- Ability to describe what they want (even poorly)
- Fast iterations
- Visual previews
- Final site that matches their vision
**Success:** Gets professional landing page without technical knowledge

---

## Functional Requirements

### FR001: BASE Project Structure
**Priority:** P0 (Must Have)

The BASE must include:
- ✅ Modern build tooling (Vite + Bun)
- ✅ File-based routing (TanStack Router)
- ✅ Development isolation routes (`/dev/hero`, `/dev/button`, etc.)
- ✅ Design token system (CSS variables in `tokens.css`)
- ✅ i18n-ready content structure (`lang/en.json`, `lang/fr.json`, etc.)
- ✅ Component library (Shadcn UI)
- ✅ Template library structure (Shadcn-style CLI)
- ✅ Clear documentation (PHILOSOPHY.md, ARCHITECTURE.md, etc.)

**Acceptance Criteria:**
- BASE compiles without errors
- Dev server runs successfully
- Can navigate to `/dev` routes
- Editing `tokens.css` affects all components
- Adding `lang/fr.json` enables French content

### FR002: Development Isolation
**Priority:** P0 (Must Have)

Implementer Ralph must be able to work on ONE component/section at a time.

**Implementation:**
```
routes/dev/
├── hero.tsx       # Preview hero section only
├── features.tsx   # Preview features section only
├── button.tsx     # Preview button states only
└── ...
```

**Acceptance Criteria:**
- Navigating to `/dev/hero` shows only hero section
- No other page content visible
- Easy to add new isolation routes
- Works with TanStack Router's file-based routing

### FR003: Design Token System
**Priority:** P0 (Must Have)

All design decisions (colors, fonts, spacing) must be centralized in `tokens.css`.

**Implementation:**
```css
/* tokens.css */
@theme {
  --color-primary: #1a1a2e;
  --color-accent: #c9a962;
  --font-heading: "Playfair Display", serif;
  --font-body: "Inter", sans-serif;
  --spacing-density: 1;
}
```

**Acceptance Criteria:**
- Changing `--color-primary` updates all components
- Implementer Ralph only edits values, not structure
- Dark mode support via `prefers-color-scheme`
- All tokens documented in tokens.css

### FR004: i18n Structure
**Priority:** P0 (Must Have)

Content must be structured for easy internationalization, even if only English at first.

**Implementation:**
```
/lang
├── en.json     # All English content
├── fr.json     # All French content (empty until needed)
└── es.json     # All Spanish content (empty until needed)
```

```json
// lang/en.json
{
  "hero": {
    "headline": "Welcome",
    "subheadline": "...",
    "cta": "Get Started"
  },
  "features": { ... },
  "footer": { ... }
}
```

**Acceptance Criteria:**
- Adding new language = new JSON file only
- No code changes required for new language
- Content loader supports language switching
- All content in one file per language

### FR005: Template Library
**Priority:** P1 (Should Have)

Pre-built section templates that Implementer Ralph can use.

**Initial Templates:**
- Hero Centered
- Hero Split (image left/right)
- Features Grid (3-column, 4-column)
- CTA Section (simple, with form)
- Footer (simple, multi-column)
- Contact Form
- Testimonials

**Template Structure:**
```tsx
// templates/sections/HeroSplit.tsx
interface HeroSplitProps {
  layout: '50-50' | '60-40' | '40-60'
  imagePosition: 'left' | 'right'
  content: typeof content.hero
}

export function HeroSplit({ layout, imagePosition, content }: HeroSplitProps) {
  // Implementation
}
```

**Acceptance Criteria:**
- Each template is a standalone component
- Templates use design tokens (not hardcoded colors)
- Templates accept content from `lang/*.json`
- Templates are responsive (mobile, tablet, desktop)
- Templates are accessible (WCAG AA minimum)

### FR006: Spec Library
**Priority:** P1 (Should Have)

Pre-written specifications for common requests.

**Categories:**
1. **Design Systems**
   - Brutalist design
   - Glassmorphism
   - Minimalism
   - Neon effects

2. **Sections**
   - Hero variants
   - Features grid
   - Services layout
   - Contact form
   - Footer

3. **Components**
   - Button
   - Card
   - Form fields
   - Navigation

**Spec Format:**
```markdown
# [Spec Name]

**Status:** Approved
**Category:** Design Systems | Sections | Components
**Tags:** tag1, tag2, tag3

## Overview
Brief description

## Principles
Design principles

## Visual Characteristics
CSS properties, values

## Usage Guidelines
When to use, when to avoid

## Accessibility
WCAG requirements

## Implementation Notes
Technical details

## Examples
Code examples, screenshots
```

**Acceptance Criteria:**
- specs/README.md lists all specs
- Each spec follows template
- Specs are generic (no customer details)
- Implementer Ralph can find relevant specs easily

### FR007: Validation Gates
**Priority:** P0 (Must Have)

Implementer Ralph must validate work before committing.

**Gates:**
1. Type checking (`bun run typecheck`)
2. Build success (`bun run build`)
3. Visual verification (`/dev/[component]`)

**Acceptance Criteria:**
- All gates must pass before commit allowed
- Type errors caught before runtime
- Build failures prevent broken production
- Visual route provides clear preview

### FR008: Git Workflow
**Priority:** P0 (Must Have)

Clear git workflow for Implementer Ralph.

**Pattern:**
- One task = one commit
- Atomic commits (complete work only)
- Descriptive commit messages

**Example:**
```
abc123 - Add glassmorphism to services cards
def456 - Create services page layout
ghi789 - Implement neon background effect
```

**Acceptance Criteria:**
- Each commit represents complete task
- Commit messages are descriptive
- Git history is clean and linear
- Implementer Ralph updates TODO.md on commit

---

## Non-Functional Requirements

### NFR001: Performance
**Priority:** P1 (Should Have)

- Dev server starts in < 2 seconds
- Hot reload in < 500ms
- Production build in < 30 seconds

### NFR002: Bundle Size
**Priority:** P2 (Nice to Have)

- Initial JS bundle < 200KB (gzipped)
- CSS < 50KB (gzipped)
- Lazy load routes for multi-page sites

**Note:** Not critical for landing pages, but keep reasonable.

### NFR003: Browser Support
**Priority:** P1 (Should Have)

- Modern browsers (last 2 versions)
- Chrome, Firefox, Safari, Edge
- No IE11 support required

### NFR004: Accessibility
**Priority:** P0 (Must Have)

- WCAG 2.1 Level AA compliance
- Keyboard navigation
- Screen reader compatible
- Color contrast ratios met

### NFR005: Mobile Responsiveness
**Priority:** P0 (Must Have)

- Works on 320px (mobile)
- Works on 768px (tablet)
- Works on 1280px+ (desktop)

### NFR006: Documentation Quality
**Priority:** P0 (Must Have)

- All architecture decisions documented
- Code comments where non-obvious
- README with quick start
- Philosophy and principles captured

---

## Out of Scope

### Explicitly NOT Building

❌ **Architect Agent** - Future work, not part of BASE
❌ **Spec Builder Ralph** - Future work, not part of BASE
❌ **Backend/API** - Landing pages are static/client-side
❌ **CMS Integration** - Not needed for MVP
❌ **E-commerce** - Complex, defer to later
❌ **Blog/Content Management** - Not landing page core
❌ **User Authentication** - Landing pages are public
❌ **Database** - No backend, no persistence needed
❌ **SEO Optimization** - Can add later
❌ **Analytics Integration** - Can add later

### Deferred to Later

⏸️ **Zustand** - Add when first state need arises
⏸️ **TanStack Query** - Add when first API call needed
⏸️ **Form Validation** - Add when complex forms needed
⏸️ **Image Optimization** - Add when performance matters
⏸️ **Screenshot Testing** - Add after manual testing works

---

## Success Criteria

### Phase 1: Foundation (Template Builder Ralph - Now)

✅ **Complete when:**
1. BASE project exists and compiles
2. Vite + Bun + TanStack Router configured
3. `/dev` routes work
4. Design token system functional
5. i18n structure in place
6. Shadcn UI installed
7. Template library structure exists
8. Documentation complete (PHILOSOPHY.md, ARCHITECTURE.md, DECISIONS.md, this file)

✅ **Validated by:**
- `bun install` succeeds
- `bun run dev` starts server
- Navigate to `/dev/hero` (even if empty)
- Edit `tokens.css`, see changes
- Add content to `lang/en.json`, see in components

### Phase 2: First Templates (Iterative)

✅ **Complete when:**
1. Hero Centered template built
2. Features Grid template built
3. Footer template built
4. Each template has spec
5. Each template tested in isolation route
6. Templates use design tokens
7. Templates are responsive

✅ **Validated by:**
- Dogfooded Implementer Ralph workflow (used our own system to build)
- Templates work at `/dev/hero`, `/dev/features`, `/dev/footer`
- Changing tokens affects all templates
- Mobile/tablet/desktop tested

### Phase 3: Spec Library Growth (Continuous)

✅ **Complete when:**
1. 5-10 design system specs written
2. 5-10 section specs written
3. 3-5 component specs written
4. specs/README.md complete catalog
5. All specs follow template format

✅ **Validated by:**
- Can find spec for common requests
- Specs are clear and actionable
- Implementer Ralph (if existed) could use them

---

## User Stories

### US001: Add New Page
**As** Implementer Ralph
**I want** to add a new page easily
**So that** I can respond to SMB user request "I need an About page"

**Acceptance:**
- Create `routes/about.tsx`
- Auto-detected by TanStack Router
- Type-safe in navigation
- No manual config needed

### US002: Change Colors
**As** Implementer Ralph
**I want** to change site colors in one place
**So that** SMB user request "make it blue" is simple

**Acceptance:**
- Edit `tokens.css` values only
- All components update automatically
- No need to touch component files

### US003: Add Language
**As** Implementer Ralph
**I want** to add French translation
**So that** SMB user request "we need French version" is easy

**Acceptance:**
- Create `lang/fr.json`
- Translate content
- Add language selector
- No code changes required

### US004: Work on Section in Isolation
**As** Implementer Ralph
**I want** to work on hero section only
**So that** I don't accidentally break footer

**Acceptance:**
- Navigate to `/dev/hero`
- See only hero section
- Make changes
- Preview immediately
- Commit when satisfied

### US005: Use Pre-built Template
**As** Implementer Ralph
**I want** to use a hero template
**So that** I don't build from scratch

**Acceptance:**
- Run `./scripts/add-section.sh hero-split`
- Template copied to project
- Customize content
- Customize props (layout, imagePosition)
- Works immediately

---

## Technical Constraints

### TC001: LLM Context Limits
**Constraint:** Implementer Ralph has limited context window
**Impact:** Must minimize files to read
**Mitigation:**
- File-based routing (don't read route config)
- Design tokens (don't read all components for colors)
- i18n structure (content in one file)
- Specs guide what to read

### TC002: No Backend
**Constraint:** Landing pages are client-side only
**Impact:** No server-side logic, no database
**Mitigation:**
- Contact forms → email service integration (later)
- No user accounts
- Static hosting (Vercel, Netlify)

### TC003: Fresh Context Every Iteration
**Constraint:** Each Implementer Ralph has no memory of previous
**Impact:** Must communicate via files
**Mitigation:**
- TODO.md tracks state (includes notes section for learnings)
- Git log shows history (descriptive commit messages)
- Specs describe intent (updated when we learn something)

### TC004: Non-Technical Users
**Constraint:** SMB users don't know technical terms
**Impact:** Architect Agent must translate
**Mitigation:**
- Not our concern (we're building BASE)
- Architect handles translation
- Specs use technical terms (for Ralph)

---

## Dependencies

### Required Tools
- Bun (package manager)
- Git (version control)
- Modern browser (testing)

### npm Packages
- vite
- @vitejs/plugin-react
- react
- react-dom
- @tanstack/react-router
- @tanstack/router-vite-plugin
- tailwindcss
- typescript

### Development Tools
- TypeScript compiler
- ESLint (optional)
- Prettier (optional)

---

## Risks & Mitigations

| Risk | Impact | Probability | Mitigation |
|------|--------|-------------|------------|
| TanStack Router too complex for LLM | High | Low | Well-documented, file-based is simple pattern |
| Templates don't cover user needs | Medium | Medium | Build spec library iteratively, based on real needs |
| Implementer Ralph breaks things | High | Medium | Validation gates (typecheck, build, visual) |
| BASE structure confusing | High | Low | Comprehensive documentation, clear patterns |
| Specs are unclear | Medium | Medium | Dogfood our system, refine based on friction |
| i18n structure overkill | Low | Low | Minimal overhead, pays off when needed |

---

## Timeline (Phased)

### Phase 1: Foundation (1-2 weeks)
- Set up BASE project
- Configure tooling
- Create directory structure
- Write documentation
- Test basic functionality

### Phase 2: First Templates (2-3 weeks)
- Build Hero Centered
- Build Features Grid
- Build Footer
- Write specs for each
- Test in isolation routes
- Refine based on friction

### Phase 3: Spec Library (Ongoing)
- Add design system specs
- Add section specs
- Add component specs
- Organize catalog
- Review spec-shop submissions

**Note:** Timelines are estimates, not commitments. Iterate based on learning.

---

## Appendix: Glossary

**BASE:** The starter project that Implementer Ralph copies for each client

**Implementer Ralph:** Future AI agent that builds landing pages for SMB clients

**Architect Agent:** Future AI agent that translates user requests to specs and TODO tasks

**Spec Builder Ralph:** Future AI agent that generates new specs when library doesn't cover need

**Template Builder Ralph:** Us (Poyraz + current AI), building the BASE infrastructure

**Design Tokens:** CSS variables that centralize design decisions

**Isolation Route:** `/dev` routes for working on one component at a time

**Spec:** Specification document describing WHAT to build

**TODO.md:** Task tracking file with completed/pending tasks

**Fresh Context:** Each Implementer Ralph starts with zero context (no memory of previous)

**Atomic Task:** One complete task, one commit, one Ralph lifespan

---

**Last updated:** 2026-01-26
**Next review:** After Phase 1 complete (validate requirements were correct)
