# Landing Page Builder - Template Builder Ralph

**Purpose:** Build the BASE infrastructure for landing page generation via AI agents

**Status:** Phase 1 - Foundation (In Progress)

---

## Quick Start

### For Template Builder Ralph (Current)

**Read these files in order:**

1. **[PHILOSOPHY.md](./specs/PHILOSOPHY.md)** ← START HERE
   - Mental models and guiding principles
   - The "why" behind all decisions
   - Decision-making framework
   - **Read this first, always**

2. **[ARCHITECTURE.md](./specs/ARCHITECTURE.md)**
   - Multi-agent system details
   - How the agents interact
   - File structure and data flow
   - Technical implementation

3. **[DECISIONS.md](./specs/DECISIONS.md)**
   - What we chose vs alternatives
   - Rationale for each decision
   - Trade-offs accepted
   - **Reference when making new decisions**

4. **[REQUIREMENTS.md](./specs/REQUIREMENTS.md)**
   - What we're building
   - Success criteria
   - User stories
   - Acceptance criteria

5. **[TODO.md](./TODO.md)**
   - Current tasks
   - What's completed
   - What's pending
   - **Update after each task**

### For Future Implementer Ralph

1. Read [PHILOSOPHY.md](./specs/PHILOSOPHY.md) - understand the system
2. Read [TODO.md](./TODO.md) - see what's done, what's pending
3. Read `specs/README.md` - entry point for all specifications
4. Pick ONE task from TODO.md
5. Read relevant specs
6. Implement
7. Validate (typecheck, build, visual)
8. Commit if passing
9. Exit

---

## What We're Building

**Not building:** Landing pages themselves
**Building:** The infrastructure that makes building landing pages trivial

### The System

```
Template Builder Ralph (us, now)
  ↓
BASE Project (foundation + templates + specs)
  ↓
Implementer Ralph (future, with SMB users)
  ↓
Landing Pages (output)
```

### Key Components

1. **BASE Project**
   - Vite + Bun + TanStack Router
   - Development isolation routes
   - Design token system
   - i18n-ready structure
   - Component library (Shadcn UI)
   - Template library

2. **Spec Library**
   - Design systems (brutalist, glassmorphism, etc.)
   - Sections (hero, features, footer, etc.)
   - Components (button, card, form, etc.)
   - Generic, reusable specifications

3. **Documentation**
   - PHILOSOPHY.md (guiding light)
   - ARCHITECTURE.md (system details)
   - DECISIONS.md (rationale)
   - REQUIREMENTS.md (what to build)

---

## Current Phase: Foundation

**Goal:** Build BASE project structure

**Tasks:**

- [x] Document philosophy and architecture
- [ ] Set up Vite + Bun + TanStack Router
- [ ] Create development isolation routes
- [ ] Implement design token system
- [ ] Set up i18n structure
- [ ] Install Shadcn UI
- [ ] Create template library structure
- [ ] Write initial specs

**See [TODO.md](./TODO.md) for detailed task list**

---

## Directory Structure

```
/builder
├── README.md                  # This file (navigation)ƒ
├── PHILOSOPHY.md              # Guiding principles (READ FIRST)
├── ARCHITECTURE.md            # System details
├── TODO.md                    # Current tasks + notes
├── prompt.md                  # Ralph loop orchestration
│
├── specs/                     # All knowledge (meta + product specs)
│   ├── README.md              # Spec catalog (entry point)
│   ├── design-systems/
│   ├── sections/
│   └── components/
│
├── spec-shop/                 # Generated specs (awaiting review)
│
└── base/                      # The BASE project
    ├── src/
    │   ├── routes/            # TanStack Router (file-based)
    │   │   ├── index.tsx
    │   │   └── dev/           # Isolation routes
    │   ├── components/
    │   │   ├── ui/            # Shadcn UI
    │   │   └── sections/      # Templates
    │   ├── styles/
    │   │   └── tokens.css     # Design tokens
    │   └── lang/              # i18n content
    │       ├── en.json
    │       └── ...
    ├── templates/             # Template library
    └── scripts/
        └── add-section.sh     # Copy templates
```

---

## Key Principles

From [PHILOSOPHY.md](./specs/PHILOSOPHY.md):

1. **Add complexity if hard to retrofit** (i18n, routing structure)
2. **Defer if easy to add later** (state management, data fetching)
3. **Isolation is core architecture** (dev routes, not optimization)
4. **Fresh context is the superpower** (Ralph loop destroys context each iteration)
5. **Structure enables trivial extensions** (the i18n analogy)
6. **Optimize for Implementer Ralph's clarity** (patterns over features)

---

## Tech Stack

| Component       | Choice             | Why                          |
| --------------- | ------------------ | ---------------------------- |
| Package Manager | Bun                | 20x faster, binary lockfile  |
| Bundler         | Vite               | TanStack Router plugin       |
| Framework       | React + TypeScript | LLM-familiar, type safety    |
| Routing         | TanStack Router    | File-based, type-safe        |
| Styling         | Tailwind CSS       | Utility-first, design tokens |
| Components      | Shadcn UI          | Copy-paste, LLM can modify   |
| State           | (Deferred)         | Add when needed              |
| Data Fetching   | (Deferred)         | Add when needed              |

**See [DECISIONS.md](./specs/DECISIONS.md) for rationale**

---

## Workflow

### Template Builder Ralph (Current)

```bash
# 1. Read TODO.md, pick task
# 2. Read relevant specs
# 3. Implement
# 4. Test
# 5. Commit
# 6. Update TODO.md
# 7. Repeat
```

### Implementer Ralph (Future)

```bash
# External bash loop:
while true; do
  cat prompt.md | claude-code
  # Ralph spawns, does ONE task, commits, exits
done
```

---

## Commands

### Development

```bash
# Install dependencies
bun install

# Start dev server
bun run dev

# Type check
bun run typecheck

# Build for production
bun run build
```

### Templates

```bash
# Add section template
./scripts/add-section.sh hero-split

# Add component template
./scripts/add-component.sh button
```

---

## Documentation Map

### Essential Reading

- **PHILOSOPHY.md** - Read first, always
- **TODO.md** - Current work
- **specs/README.md** - Find specifications

### Reference

- **ARCHITECTURE.md** - How the system works
- **DECISIONS.md** - Why we chose what we chose
- **REQUIREMENTS.md** - What we're building

### Guides (To be created)

- **base/README.md** - How to use BASE project
- **specs/GUIDE.md** - How to write specs
- **CONTRIBUTING.md** - How to contribute

---

## Success Criteria

### Phase 1 Complete When:

✅ BASE project exists and compiles
✅ Vite + Bun + TanStack Router configured
✅ `/dev` routes work (even if empty)
✅ Design token system functional
✅ i18n structure in place
✅ Shadcn UI installed
✅ Template library structure exists
✅ Documentation complete

**Validate:**

```bash
bun install  # Succeeds
bun run dev  # Server starts
# Navigate to http://localhost:5173/dev/hero
# Edit tokens.css, see changes
```

---

## Contact

**Poyraz** - Template Builder, Architecture

---

## Version History

**v1.0** (2026-01-26)

- Initial documentation
- Philosophy and architecture defined
- Tech stack decided
- Requirements captured
- Phase 1: Foundation started

---

## License

[To be determined]
