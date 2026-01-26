# Specifications - Knowledge Base

**Purpose:** All knowledge about the system and what to build

**For Ralph:** Start here, read in order, then browse product specs

---

## How to Read This

### Step 1: Understand the System (Meta-Specs)

Read these **in order** to understand how the builder works:

1. **[PHILOSOPHY.md](./PHILOSOPHY.md)** ← **START HERE, ALWAYS**
   - Mental models and guiding principles
   - The "why" behind all decisions
   - Decision-making framework
   - **Most important document**

2. **[ARCHITECTURE.md](./ARCHITECTURE.md)**
   - Multi-agent system details
   - How agents interact
   - File structure and data flow
   - Technical implementation

3. **[DECISIONS.md](./DECISIONS.md)**
   - What we chose vs alternatives
   - Rationale for each decision
   - Trade-offs accepted
   - Reference when making new decisions

4. **[REQUIREMENTS.md](./REQUIREMENTS.md)**
   - What we're building
   - Success criteria
   - User stories
   - Acceptance criteria

### Step 2: Find What to Build (Product Specs)

After understanding the system, browse these for what to implement:

**Design Systems** (`design-systems/`)
- Aesthetic approaches and visual styles
- Examples: brutalist-design.md, glassmorphism.md, minimalism.md

**Sections** (`sections/`)
- Page section specifications
- Examples: hero-centered.md, features-grid.md, footer.md

**Components** (`components/`)
- Individual component specifications
- Examples: button.md, card.md, form.md

---

## Spec Types

### Meta-Specs (How the Builder Works)
- **PHILOSOPHY.md** - System principles, mental models
- **ARCHITECTURE.md** - How agents interact, file structure
- **DECISIONS.md** - Why we chose what we chose
- **REQUIREMENTS.md** - What we're building, success criteria

**Read these to understand the SYSTEM itself**

### Product Specs (What Gets Built)
- **design-systems/** - Visual aesthetics (glassmorphism, brutalism, etc.)
- **sections/** - Page sections (hero, features, footer, etc.)
- **components/** - UI components (button, card, form, etc.)

**Read these to understand what to BUILD**

---

## For Implementer Ralph

**Your workflow:**
1. Read `../TODO.md` - see what task to do
2. Come here to `specs/README.md` - you are here
3. If first time: Read PHILOSOPHY.md (understand the system)
4. Task says "Study: specs/design-systems/glassmorphism.md"
5. Read that specific spec
6. Implement based on spec
7. Verify (typecheck, build, visual)
8. Commit if passing
9. Exit

**Key principle:** Specs tell you WHAT to build, not HOW to build it. Use your coding knowledge for HOW.

---

## For Template Builder Ralph

**Your workflow:**
1. Read PHILOSOPHY.md first (if haven't already)
2. Check `../TODO.md` for current phase
3. For Phase 1 (Foundation): Read REQUIREMENTS.md
4. For Phase 2+ (Templates): Write product specs, then implement
5. Review spec-shop/ for generated specs (approve/reject)
6. Maintain this catalog

---

## Directory Structure

```
specs/
├── README.md              # This file (entry point)
│
├── PHILOSOPHY.md          # Meta-spec: System principles
├── ARCHITECTURE.md        # Meta-spec: System architecture
├── DECISIONS.md           # Meta-spec: Decision log
├── REQUIREMENTS.md        # Meta-spec: What we're building
│
├── design-systems/        # Product specs: Visual aesthetics
│   ├── brutalist-design.md
│   ├── glassmorphism.md
│   ├── minimalism.md
│   └── neon-effects.md
│
├── sections/              # Product specs: Page sections
│   ├── hero-centered.md
│   ├── hero-split.md
│   ├── features-grid.md
│   ├── services-layout.md
│   ├── contact-form.md
│   ├── testimonials.md
│   ├── cta-section.md
│   └── footer.md
│
└── components/            # Product specs: UI components
    ├── button.md
    ├── card.md
    ├── form.md
    └── nav.md
```

---

## Product Spec Format

All product specs (design-systems/, sections/, components/) follow this format:

```markdown
# [Spec Name]

**Status:** Draft | Approved | Deprecated
**Category:** Design Systems | Sections | Components
**Tags:** tag1, tag2, tag3

---

## Overview
Brief description of what this is

## Principles
Design principles or behavioral principles

## Visual Characteristics (for design systems)
CSS properties, values, examples

## Layout (for sections)
Structure, content elements, hierarchy

## Props/API (for components)
Interface, configuration options

## Usage Guidelines
When to use, when to avoid, best practices

## Accessibility
WCAG requirements, ARIA patterns

## Implementation Notes
Technical details, gotchas, performance considerations

## Examples
Code examples, screenshots, variations
```

---

## Spec Status Meanings

| Status | Meaning | Can Use? |
|--------|---------|----------|
| **Draft** | Work in progress, may change | No |
| **Approved** | Ready to use, stable | Yes |
| **Deprecated** | Being replaced, use alternative | No |

Only use **Approved** specs for implementation.

---

## Finding the Right Spec

**If you need:**
- Visual aesthetic → `design-systems/`
- Page section → `sections/`
- UI component → `components/`

**If spec doesn't exist:**
- Implementer Ralph: Note in TODO.md, ask Architect
- Architect: Trigger Spec Builder Ralph
- Template Builder: Write new spec, mark as Draft

---

## Catalog

### Meta-Specs (4)
- ✅ PHILOSOPHY.md
- ✅ ARCHITECTURE.md
- ✅ DECISIONS.md
- ✅ REQUIREMENTS.md

### Design Systems (0)
(To be created in Phase 3)

### Sections (0)
(To be created in Phase 2)

### Components (0)
(To be created in Phase 2)

---

**Last updated:** 2026-01-26
**Next review:** After Phase 1 complete (validate structure works)
