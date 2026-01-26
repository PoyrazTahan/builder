# TODO - Landing Page Builder

**Current Phase:** Phase 1 - Foundation
**Last Updated:** 2026-01-26

---

## How This TODO Works (Ralph Loop)

**Each Ralph spawns fresh with no memory.** Pick ONE task you judge most important.

### Process:
1. Read this TODO.md
2. `ls specs/` to see what specs exist
3. Look at Pending tasks in current phase
4. Check `Requires:` field - skip tasks with unmet dependencies
5. Pick ONE unblocked task you judge most foundational/important
6. Read any specs in `Study:` field
7. Implement
8. Run validation in `Verify:` field
9. If pass → git commit + move task to Completed
10. If fail → add to Failed/Blocked with reason
11. Exit (die)

### Decision Framework:
- **No strict order** - you decide what's most important
- **Dependencies are hard blockers** - don't skip them
- **Phase 1 before Phase 2** - foundation before templates
- **Check codebase state** - `ls src/` to see what exists

---

## Completed

- [x] Document philosophy and architecture (2026-01-26)
  - Created PHILOSOPHY.md, ARCHITECTURE.md, DECISIONS.md, REQUIREMENTS.md, README.md

- [x] Define tech stack (2026-01-26)
  - Bun, Vite, TanStack Router, Tailwind CSS, Shadcn UI

- [x] Clarify scope and approach (2026-01-26)
  - Simple landing pages (1-3 pages), hybrid bash + Ralph, SPA framework

- [x] Design multi-agent architecture (2026-01-26)
  - Architect, Implementer Ralph, Spec Builder Ralph, Template Builder Ralph

- [x] Initialize BASE Project (2026-01-26)
  - package.json with all deps, .gitignore, bun install verified

- [x] Configure Vite + TanStack Router (2026-01-26)
  - vite.config.ts, tsconfig files, __root.tsx, index.tsx, main.tsx
  - routeTree.gen.ts auto-generates, typecheck passes, build succeeds

---

## Pending - Phase 1: Foundation

Tasks in this phase have no strict order. Pick based on dependencies and your judgment.

---

### Set Up Tailwind CSS
Configure Tailwind for utility-first styling.

- [ ] Create tailwind.config.js
- [ ] Create postcss.config.js
- [ ] Add Tailwind directives to main CSS
- [ ] Import CSS in main.tsx
- [ ] Test utility classes render

**Requires:** Vite configured ✓
**Study:** specs/DECISIONS.md D007
**Verify:** `className="bg-blue-500"` applies blue background in browser

---

### Create Design Token System
CSS variables for theming (colors, typography, spacing, etc).

- [ ] Create src/styles/tokens.css
- [ ] Define tokens: colors, typography, spacing, borders, shadows
- [ ] Integrate with Tailwind via @theme directive
- [ ] Add dark mode tokens
- [ ] Test token changes propagate

**Requires:** Tailwind CSS configured
**Study:** specs/REQUIREMENTS.md FR003, specs/DECISIONS.md D007
**Verify:** Changing `--color-primary` in tokens.css updates components

---

### Set Up Development Routes
Create /dev routes for isolated component development.

- [ ] Create routes/dev/ directory
- [ ] Create routes/dev/index.tsx (lists all dev routes)
- [ ] Ensure dev routes auto-generate in routeTree

**Requires:** TanStack Router configured ✓
**Study:** specs/PHILOSOPHY.md (Isolation as Core Principle), specs/ARCHITECTURE.md
**Verify:** Navigate to /dev, see list of dev routes

---

### Create i18n Structure
JSON-based content system for future localization.

- [ ] Create src/lang/ directory
- [ ] Create lang/en.json with example content
- [ ] Create lang/fr.json (empty placeholder)
- [ ] Create lang/es.json (empty placeholder)
- [ ] Create useContent hook or content loader
- [ ] Test content loads in component

**Requires:** React configured ✓
**Study:** specs/PHILOSOPHY.md (i18n Analogy), specs/DECISIONS.md D005, D010
**Verify:** Component displays text from lang/en.json

---

### Install Shadcn UI
Copy-paste component library that respects design tokens.

- [ ] Run `bunx shadcn@latest init`
- [ ] Configure components path (src/components/ui/)
- [ ] Add button, card, input components
- [ ] Test components render
- [ ] Test components respect design tokens

**Requires:** Tailwind CSS configured, Design Token System
**Study:** specs/DECISIONS.md D006
**Verify:** Button renders, uses design token colors

---

### Create Template Library Structure
Shadcn-style template system for sections and components.

- [ ] Create templates/ directory
- [ ] Create templates/sections/
- [ ] Create templates/components/
- [ ] Create scripts/add-section.sh
- [ ] Create scripts/add-component.sh
- [ ] Make scripts executable
- [ ] Test script copies template to src/

**Requires:** Shadcn UI installed
**Study:** specs/DECISIONS.md D009
**Verify:** `./scripts/add-section.sh hero` copies template

---

### Create Spec Structure
Directory structure for spec library.

- [ ] Create specs/ directory (in builder/, not base/)
- [ ] Create specs/README.md (entry point, catalog)
- [ ] Create specs/design-systems/
- [ ] Create specs/sections/
- [ ] Create specs/components/
- [ ] Create spec-shop/ directory (staging for generated specs)
- [ ] Document spec format in README.md

**Requires:** None (can be done anytime)
**Study:** specs/ARCHITECTURE.md (Spec Library Philosophy)
**Verify:** `ls specs/` shows expected structure

---

## Pending - Phase 2: First Templates

Build actual templates using the foundation. **Do not start until Phase 1 is complete.**

---

### Build Hero Centered Template
Full-height hero with centered content.

- [ ] Write specs/sections/hero-centered.md
- [ ] Create HeroCentered.tsx in templates/sections/
- [ ] Use design tokens, accept content prop
- [ ] Make responsive (mobile, tablet, desktop)
- [ ] Add to routes/dev/hero.tsx for preview
- [ ] Test variations

**Requires:** Phase 1 complete (Tailwind, Tokens, Shadcn, Templates structure)
**Study:** specs/sections/hero-centered.md (write first)
**Verify:** /dev/hero shows hero, responsive, uses tokens

---

### Build Features Grid Template
Grid layout for feature highlights.

- [ ] Write specs/sections/features-grid.md
- [ ] Create FeaturesGrid.tsx
- [ ] 3-column and 4-column variants
- [ ] Icons via Lucide React
- [ ] Card variants (elevated, bordered, minimal)
- [ ] Add to routes/dev/features.tsx

**Requires:** Phase 1 complete
**Study:** specs/sections/features-grid.md (write first)
**Verify:** /dev/features shows grid, responsive

---

### Build Footer Template
Site footer with variants.

- [ ] Write specs/sections/footer.md
- [ ] Create Footer.tsx
- [ ] Simple, multi-column, newsletter variants
- [ ] Add to routes/dev/footer.tsx

**Requires:** Phase 1 complete
**Study:** specs/sections/footer.md (write first)
**Verify:** /dev/footer shows footer variants

---

## Pending - Phase 3: Spec Library

Grow the spec library. **Do after Phase 2 proves the system works.**

---

### Write Design System Specs
Generic design system specifications.

- [ ] brutalist-design.md
- [ ] glassmorphism.md
- [ ] minimalism.md
- [ ] neon-effects.md

**Requires:** Spec structure exists
**Study:** specs/ARCHITECTURE.md (Spec Structure Template)
**Verify:** Specs are generic (no customer details), follow format

---

### Write Section Specs
Specs for common landing page sections.

- [ ] hero-split.md
- [ ] services-layout.md
- [ ] contact-form.md
- [ ] testimonials.md
- [ ] cta-section.md

**Requires:** Spec structure exists
**Verify:** Specs follow format

---

### Write Component Specs
Specs for reusable components.

- [ ] button.md
- [ ] card.md
- [ ] form.md
- [ ] nav.md

**Requires:** Spec structure exists
**Verify:** Specs follow format

---

## Failed/Blocked

(Empty - good!)

---

## Notes

### From Planning
- Simple landing pages (1-3 pages max)
- Hybrid approach (bash assembly + Ralph customization)
- Full features over token minimization
- SPA framework (React/Vite)

### Decisions Made
- Isolate only when user says "I don't like X" or "X has a bug"
- One dev route shows all states of a component
- Spec approval is manual by Poyraz

### Open Questions
- How to propagate BASE updates to existing client projects?
- Should we version the BASE?
- Automated screenshot testing?

---

**Last updated:** 2026-01-26
