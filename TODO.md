# TODO - Landing Page Builder

**Current Phase:** Phase 1 - Foundation
**Last Updated:** 2026-01-26

---

## Completed (6)

- [x] Document philosophy and architecture - Template Builder (2026-01-26)
  - Created PHILOSOPHY.md
  - Created ARCHITECTURE.md
  - Created DECISIONS.md
  - Created REQUIREMENTS.md
  - Created README.md
  - Created TODO.md (this file)

- [x] Define tech stack - Template Builder (2026-01-26)
  - Package Manager: Bun
  - Bundler: Vite
  - Router: TanStack Router
  - Styling: Tailwind CSS
  - Components: Shadcn UI
  - See DECISIONS.md for rationale

- [x] Clarify scope and approach - Template Builder (2026-01-26)
  - Simple landing pages (1-3 pages)
  - Hybrid: Bash assembly + Ralph customization
  - Full features over token minimization
  - SPA framework (React/Vite)

- [x] Design multi-agent architecture - Template Builder (2026-01-26)
  - Architect Agent (translator/planner)
  - Implementer Ralph (atomic executor)
  - Spec Builder Ralph (on-demand spec generator)
  - Template Builder Ralph (us)
  - See ARCHITECTURE.md for details

- [x] P1.1: Initialize BASE Project - Template Builder (2026-01-26)
  - Created base/ directory
  - Initialized package.json with all core dependencies
  - Installed: vite, react, @tanstack/react-router, tailwindcss, typescript
  - Created package.json scripts: dev, build, typecheck, preview
  - Created .gitignore
  - Verified: bun install succeeds, 172 packages installed

- [x] P1.2: Configure Vite + TanStack Router - Template Builder (2026-01-26)
  - Created vite.config.ts with TanStack Router plugin (before React plugin)
  - Created tsconfig.json and tsconfig.node.json with proper config
  - Created src/routes/__root.tsx and src/routes/index.tsx
  - Created src/main.tsx and index.html
  - Verified: routeTree.gen.ts auto-generates on dev server start
  - Verified: typecheck passes, build succeeds
  - Verified: Adding new route triggers auto-regeneration

---

## Pending - Phase 1: Foundation (High Priority)

---

### P1.3: Set Up Tailwind CSS
- [ ] Install tailwindcss
- [ ] Create tailwind.config.js
- [ ] Create postcss.config.js
- [ ] Add Tailwind directives to main CSS
- [ ] Test utility classes work

**Study:** DECISIONS.md D007
**Verify:** `className="bg-blue-500"` applies blue background

---

### P1.4: Create Design Token System
- [ ] Create src/styles/tokens.css
- [ ] Define base tokens:
  - Colors (primary, secondary, accent, neutral)
  - Typography (fonts, sizes)
  - Spacing (density multiplier)
  - Borders (radius)
  - Shadows
- [ ] Integrate with Tailwind via @theme
- [ ] Create dark mode tokens
- [ ] Test token changes affect all components

**Study:** REQUIREMENTS.md FR003, DECISIONS.md D007
**Verify:** Changing `--color-primary` updates all components

---

### P1.5: Set Up Routing Structure
- [ ] Create src/routes/ directory
- [ ] Create __root.tsx (root layout)
- [ ] Create index.tsx (home page)
- [ ] Create dev/ subdirectory
- [ ] Create dev/index.tsx (dev routes list)
- [ ] Test routes work

**Study:** REQUIREMENTS.md FR002, ARCHITECTURE.md (Isolation Route Pattern)
**Verify:** Navigate to /, /dev, routes render

---

### P1.6: Create Development Isolation Routes
- [ ] Create routes/dev/hero.tsx (hero preview)
- [ ] Create routes/dev/features.tsx (features preview)
- [ ] Create routes/dev/button.tsx (button preview)
- [ ] Create routes/dev/card.tsx (card preview)
- [ ] Add navigation between dev routes
- [ ] Test isolation works

**Study:** REQUIREMENTS.md FR002, DECISIONS.md D008
**Verify:** /dev/hero shows only hero, no other content

---

### P1.7: Set Up i18n Structure
- [ ] Create src/lang/ directory
- [ ] Create lang/en.json (English content)
- [ ] Create lang/fr.json (empty, for future)
- [ ] Create lang/es.json (empty, for future)
- [ ] Create content loader (useContent hook)
- [ ] Add example content to en.json
- [ ] Test content loads correctly

**Study:** REQUIREMENTS.md FR004, DECISIONS.md D005, D010
**Verify:** Components display content from lang/en.json

---

### P1.8: Install Shadcn UI
- [ ] Install Shadcn CLI
- [ ] Initialize Shadcn (`bunx shadcn-ui@latest init`)
- [ ] Configure components path (src/components/ui/)
- [ ] Add first components:
  - button
  - card
  - input
- [ ] Test components render
- [ ] Test components use design tokens

**Study:** DECISIONS.md D006
**Verify:** Shadcn components work, follow design tokens

---

### P1.9: Create Template Library Structure
- [ ] Create templates/ directory
- [ ] Create templates/sections/
- [ ] Create templates/components/
- [ ] Create scripts/ directory
- [ ] Create scripts/add-section.sh (copy section template)
- [ ] Create scripts/add-component.sh (copy component template)
- [ ] Make scripts executable
- [ ] Test script copies template correctly

**Study:** DECISIONS.md D009
**Verify:** `./scripts/add-section.sh test` copies template

---

### P1.10: Create Spec Structure
- [ ] Create specs/ directory
- [ ] Create specs/README.md (catalog)
- [ ] Create specs/design-systems/
- [ ] Create specs/sections/
- [ ] Create specs/components/
- [ ] Create spec-shop/ directory (for generated specs)
- [ ] Document spec format in specs/README.md

**Study:** REQUIREMENTS.md FR006, ARCHITECTURE.md (Spec Structure Template)
**Verify:** Directory structure matches architecture

---

## Pending - Phase 2: First Templates (Medium Priority)

### P2.1: Build Hero Centered Template
- [ ] Write specs/sections/hero-centered.md
- [ ] Create HeroCentered.tsx in templates/sections/
- [ ] Implement component:
  - Use design tokens
  - Accept content prop
  - Responsive (mobile, tablet, desktop)
  - Accessible (WCAG AA)
- [ ] Add to dev/hero.tsx for preview
- [ ] Test variations
- [ ] Commit when complete

**Study:** specs/sections/hero-centered.md (to be written)
**Verify:** /dev/hero shows HeroCentered, uses tokens, responsive

---

### P2.2: Build Features Grid Template
- [ ] Write specs/sections/features-grid.md
- [ ] Create FeaturesGrid.tsx
- [ ] Implement:
  - 3-column and 4-column variants
  - Icons (Lucide React)
  - Responsive grid
  - Card variants (elevated, bordered, minimal)
- [ ] Add to dev/features.tsx
- [ ] Test variations
- [ ] Commit when complete

**Study:** specs/sections/features-grid.md (to be written)
**Verify:** /dev/features shows grid, columns work, responsive

---

### P2.3: Build Footer Template
- [ ] Write specs/sections/footer.md
- [ ] Create Footer.tsx
- [ ] Implement:
  - Simple variant (copyright only)
  - Multi-column variant (links, social)
  - Newsletter variant (signup form)
- [ ] Add to dev/footer.tsx
- [ ] Test variations
- [ ] Commit when complete

**Study:** specs/sections/footer.md (to be written)
**Verify:** /dev/footer shows footer, variants work

---

## Pending - Phase 3: Spec Library (Low Priority)

### P3.1: Write Design System Specs
- [ ] brutalist-design.md
- [ ] glassmorphism.md
- [ ] minimalism.md
- [ ] neon-effects.md

**Study:** ARCHITECTURE.md (Spec Structure Template)
**Verify:** Specs follow format, are generic

---

### P3.2: Write Section Specs
- [ ] hero-centered.md (covered in P2.1)
- [ ] hero-split.md
- [ ] services-layout.md
- [ ] contact-form.md
- [ ] testimonials.md
- [ ] cta-section.md

**Verify:** All sections have specs

---

### P3.3: Write Component Specs
- [ ] button.md
- [ ] card.md
- [ ] form.md
- [ ] nav.md

**Verify:** All components have specs

---

## Failed/Blocked

(Empty - good!)

---

## Notes

### From Phase 1 Planning
- User confirmed: Simple landing pages (1-3 pages max)
- User confirmed: Hybrid approach (bash assembly + Ralph customization)
- User confirmed: Full features over token minimization
- User confirmed: SPA framework (React/Vite)

### Decision to Document
- When to isolate: Not preemptively, only when user says "I don't like X" or "X has a bug"
- Preview granularity: One route with all states (e.g., /dev/button shows all button states)
- First template: Will be decided by Template Builder Ralph (likely Hero Centered)
- Spec approval: Manual by Poyraz

### Open Questions
- How to propagate BASE updates to existing client projects? (Future)
- Should we version the BASE? (Future)
- Automated screenshot testing? (Future, after manual works)

---

## Ralph Loop Instructions

**For next Template Builder Ralph:**

1. Read TODO.md (this file)
2. Pick ONE task from "Pending - Phase 1" (highest priority)
3. Read "Study" specs mentioned in task
4. Implement
5. Run validation (as specified in "Verify")
6. If pass:
   - Git commit with descriptive message
   - Update this TODO.md (move to Completed)
7. If fail:
   - Add to Failed/Blocked with reason
8. Exit

**Current highest priority:** P1.3 (Set Up Tailwind CSS)

---

**Last updated:** 2026-01-26 by Template Builder Ralph
**Next task:** P1.3 - Set Up Tailwind CSS
